import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  ConversionCategory,
  ConversionSettings,
  FileItem,
  HistoryItem,
  UserProfile,
} from '../types/converter';
import { detectMagicBytes } from '../lib/magicBytes';
import { getDefaultTargetForCategory, SUPPORTED_FORMATS } from '../lib/formatSpecs';
import type { DiskWritableFileHandle } from '../experiments/webcodecsLabEngine';
import { addHistoryRecord, getAllHistoryRecords, clearAllHistoryRecords, deleteHistoryRecord } from '../lib/db';
import { getTranslation } from '../lib/i18n';

function isAbortError(err: any): boolean {
  return Boolean(
    err &&
      (err.name === 'AbortError' ||
        err.message === 'ABORTED_BY_USER' ||
        err.message === 'Операция отменена пользователем')
  );
}

const DISK_STREAMING_THRESHOLD_BYTES = 300 * 1024 * 1024; // 300 MB

function isWebCodecsDiskStreamEligible(item: FileItem): boolean {
  if (typeof window === 'undefined' || typeof (window as any).showSaveFilePicker !== 'function') {
    return false;
  }
  if (item.category !== 'video') return false;
  const tgt = (item.targetFormat || '').toUpperCase();
  if (tgt !== 'WEBM' && tgt !== 'MKV' && tgt !== 'MOV' && tgt !== 'MP4') return false;
  if (item.size < DISK_STREAMING_THRESHOLD_BYTES) return false;

  const nameLower = (item.name || '').toLowerCase();
  const fmtUpper = (item.detectedFormat || '').toUpperCase();
  const isIsoBmff =
    nameLower.endsWith('.mp4') ||
    nameLower.endsWith('.mov') ||
    nameLower.endsWith('.m4v') ||
    fmtUpper === 'MP4' ||
    fmtUpper === 'MOV';

  if (tgt === 'WEBM' || tgt === 'MKV') {
    if (!isIsoBmff) return false;
  } else {
    const isMovMp4StreamSource =
      isIsoBmff ||
      nameLower.endsWith('.webm') ||
      nameLower.endsWith('.mkv') ||
      nameLower.endsWith('.ts') ||
      nameLower.endsWith('.m2ts') ||
      fmtUpper === 'WEBM' ||
      fmtUpper === 'MKV' ||
      fmtUpper === 'MPEG_TS';
    if (!isMovMp4StreamSource) return false;
  }

  return (
    'VideoDecoder' in window &&
    'VideoEncoder' in window &&
    'AudioDecoder' in window &&
    'AudioEncoder' in window
  );
}

const activeAbortControllers = new Map<string, AbortController>();
const activeBatchRuns = new Map<symbol, { ids: Set<string> }>();
const savedDiskFileHandles = new Map<string, DiskWritableFileHandle>();

interface ConverterState {
  // Queue & Selection
  queue: FileItem[];
  activeSector: ConversionCategory;
  globalTargetFormat: string;
  presetTargetFormat: string | null;
  selectedIds: string[];
  lastBatchDurationMs: number | null;
  
  // Sorting & Search
  searchQuery: string;
  sortBy: 'name' | 'size' | 'status' | 'format' | 'createdAt';
  sortOrder: 'asc' | 'desc';
  
  // Toast Notification
  toastMessage: string | null;
  toastType: 'info' | 'success' | 'warning';
  
  // History & User
  historyRecords: HistoryItem[];
  user: UserProfile | null;
  
  // Modals & Triggers
  isAuthModalOpen: boolean;
  isHistoryOpen: boolean;
  isSettingsOpen: boolean;
  isShareOpen: boolean;
  isPreviewOpen: boolean;
  isGuideOpen: boolean;
  isWebCodecsLabOpen: boolean;
  shareFileItem: FileItem | null;
  previewFileItem: FileItem | null;
  
  // App Stats
  totalConvertedCount: number;
  totalBytesProcessed: number;
  
  // Global Settings
  defaultQuality: number;
  defaultAudioBitrate: '64k' | '128k' | '192k' | '256k' | '320k';
  ffmpegAcceleration: boolean;
  theme: string;
  language: string;

  // Actions
  setTheme: (theme: string) => void;
  setLanguage: (language: string) => void;
  setDefaultAudioBitrate: (bitrate: '64k' | '128k' | '192k' | '256k' | '320k') => void;
  setActiveSector: (category: ConversionCategory) => void;
  setSearchQuery: (query: string) => void;
  setSortBy: (sortBy: 'name' | 'size' | 'status' | 'format' | 'createdAt') => void;
  setSortOrder: (order: 'asc' | 'desc') => void;
  showToast: (message: string, type?: 'info' | 'success' | 'warning') => void;
  clearToast: () => void;
  
  addFiles: (files: File[]) => Promise<void>;
  removeFile: (id: string) => void;
  removeSelected: (sector?: ConversionCategory) => void;
  clearQueue: () => void;
  clearCompleted: () => void;
  
  setTargetFormat: (id: string, format: string) => void;
  setGlobalTargetFormat: (format: string) => void;
  setPresetTargetFormat: (format: string | null) => void;
  updateSettings: (id: string, settings: Partial<ConversionSettings>) => void;
  
  toggleSelectItem: (id: string) => void;
  selectAllItems: (select: boolean, sector?: ConversionCategory) => void;
  clearSelection: (sector?: ConversionCategory) => void;
  applyFormatToSelected: (format: string, sector?: ConversionCategory) => void;
  
  startConversion: (id?: string, forceSelectedOnly?: boolean, sector?: ConversionCategory) => Promise<void>;
  cancelConversion: (id?: string, sector?: ConversionCategory, selectedOnly?: boolean) => void;
  reconvertItem: (id: string, newTargetFormat: string) => Promise<void>;
  
  downloadItem: (id: string) => void;
  openSavedDiskLocation: (id: string) => Promise<void>;
  downloadSelected: (sector?: ConversionCategory) => Promise<void>;
  downloadAllZip: () => Promise<void>;
  
  openShareModal: (item: FileItem) => void;
  openPreviewModal: (item: FileItem) => void;
  
  setAuthModalOpen: (open: boolean) => void;
  setHistoryOpen: (open: boolean) => void;
  setSettingsOpen: (open: boolean) => void;
  setShareOpen: (open: boolean) => void;
  setPreviewOpen: (open: boolean) => void;
  setGuideOpen: (open: boolean) => void;
  setWebCodecsLabOpen: (open: boolean) => void;
  
  loginWithOAuth: (provider: 'google' | 'yandex') => void;
  logout: () => void;
  
  loadHistoryFromDB: () => Promise<void>;
  clearHistoryDB: () => Promise<void>;
  deleteHistoryItemDB: (id: string) => Promise<void>;
}

export const useConverterStore = create<ConverterState>()(
  persist(
    (set, get) => ({
      queue: [],
  activeSector: 'all',
  globalTargetFormat: 'PNG',
  presetTargetFormat: null,
  selectedIds: [],
  lastBatchDurationMs: null,
  
  searchQuery: '',
  sortBy: 'createdAt',
  sortOrder: 'desc',
  
  toastMessage: null,
  toastType: 'info',
  
  historyRecords: [],
  user: null,
  
  isAuthModalOpen: false,
  isHistoryOpen: false,
  isSettingsOpen: false,
  isShareOpen: false,
  isPreviewOpen: false,
  isGuideOpen: false,
  isWebCodecsLabOpen: false,
  shareFileItem: null,
  previewFileItem: null,
  
  totalConvertedCount: 0,
  totalBytesProcessed: 0,
  defaultQuality: 1.0,
  defaultAudioBitrate: '256k',
  ffmpegAcceleration: true,
  theme: 'studio-light',
  language: 'ru',

  setTheme: (theme) => set({ theme }),
  setLanguage: (language) => set({ language }),
  setDefaultAudioBitrate: (defaultAudioBitrate) => set({ defaultAudioBitrate }),
  setActiveSector: (category) => set({ activeSector: category }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setSortBy: (sortBy) => set({ sortBy }),
  setSortOrder: (sortOrder) => set({ sortOrder }),
  
  showToast: (message, type = 'info') => set({ toastMessage: message, toastType: type }),
  clearToast: () => set({ toastMessage: null }),

  setPresetTargetFormat: (presetTargetFormat) => set({ presetTargetFormat }),

  addFiles: async (files: File[]) => {
    const newItems: FileItem[] = [];
    const currentSector = get().activeSector;
    const preset = get().presetTargetFormat;
    const nonMatchingCategoriesCount: Record<string, number> = {};

    for (const file of files) {
      const magicResult = await detectMagicBytes(file);
      const defaultTarget = preset || getDefaultTargetForCategory(magicResult.category, magicResult.format);
      
      const item: FileItem = {
        id: 'file_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6),
        file,
        name: file.name,
        size: file.size,
        detectedFormat: magicResult.format,
        detectedMime: magicResult.mime,
        category: magicResult.category,
        magicBytesHex: magicResult.hex,
        targetFormat: defaultTarget,
        status: 'idle',
        progress: 0,
        settings: {
          imageQuality: get().defaultQuality,
          preserveAspectRatio: true,
          audioBitrate: get().defaultAudioBitrate || '256k',
          videoResolution: 'original',
          multiPageExportMode: 'single_merged',
        },
        createdAt: Date.now(),
      };
      newItems.push(item);

      // Sector Protection check
      if (currentSector !== 'all' && magicResult.category !== currentSector) {
        nonMatchingCategoriesCount[magicResult.category] =
          (nonMatchingCategoriesCount[magicResult.category] || 0) + 1;
      }
    }

    set((state) => ({
      queue: [...state.queue, ...newItems],
    }));

    // Toast notification for routed non-matching files
    const nonMatchingTotal = Object.values(nonMatchingCategoriesCount).reduce((a, b) => a + b, 0);
    if (nonMatchingTotal > 0) {
      const categoryNames = Object.keys(nonMatchingCategoriesCount)
        .map((cat) => cat.charAt(0).toUpperCase() + cat.slice(1))
        .join(', ');

      const notification =
        nonMatchingTotal === 1
          ? `1 file routed to ${categoryNames} sector`
          : `${nonMatchingTotal} files routed to ${categoryNames} sector${
              Object.keys(nonMatchingCategoriesCount).length > 1 ? 's' : ''
            }`;

      get().showToast(notification, 'info');
    }
  },

  removeFile: (id) => {
    const controller = activeAbortControllers.get(id);
    if (controller) {
      controller.abort();
      activeAbortControllers.delete(id);
    }
    savedDiskFileHandles.delete(id);
    activeBatchRuns.forEach((run) => run.ids.delete(id));
    set((state) => ({
      queue: state.queue.filter((f) => f.id !== id),
      selectedIds: state.selectedIds.filter((sid) => sid !== id),
    }));
  },

  removeSelected: (sector) => {
    const { queue, selectedIds } = get();
    if (selectedIds.length === 0) return;
    const itemsToRemove = queue.filter(
      (f) => selectedIds.includes(f.id) && (!sector || sector === 'all' || f.category === sector)
    );
    if (itemsToRemove.length === 0) return;
    const removeIds = new Set(itemsToRemove.map((i) => i.id));
    removeIds.forEach((id) => {
      const controller = activeAbortControllers.get(id);
      if (controller) {
        controller.abort();
        activeAbortControllers.delete(id);
      }
      savedDiskFileHandles.delete(id);
      activeBatchRuns.forEach((run) => run.ids.delete(id));
    });
    set((state) => ({
      queue: state.queue.filter((f) => !removeIds.has(f.id)),
      selectedIds: state.selectedIds.filter((id) => !removeIds.has(id)),
    }));
    get().showToast(`Удалено файлов: ${itemsToRemove.length}`, 'info');
  },

  clearQueue: () => {
    activeAbortControllers.forEach((controller) => controller.abort());
    activeAbortControllers.clear();
    savedDiskFileHandles.clear();
    activeBatchRuns.forEach((run) => run.ids.clear());
    set({ queue: [], selectedIds: [], lastBatchDurationMs: null });
  },

  clearCompleted: () =>
    set((state) => {
      state.queue.forEach((f) => {
        if (f.status === 'completed') {
          savedDiskFileHandles.delete(f.id);
        }
      });
      return {
        queue: state.queue.filter((f) => f.status !== 'completed'),
      };
    }),

  setTargetFormat: (id, format) => {
    set((state) => ({
      queue: state.queue.map((item) =>
        item.id === id
          ? {
              ...item,
              targetFormat: format,
              status: item.status === 'error' ? 'idle' : item.status,
              error: item.status === 'error' ? undefined : item.error,
            }
          : item
      ),
    }));
  },

  setGlobalTargetFormat: (format) => {
    const { queue, selectedIds } = get();
    if (selectedIds.length > 0) {
      get().applyFormatToSelected(format);
    } else {
      const targetFmtObj = SUPPORTED_FORMATS.find(
        (f) => f.id.toUpperCase() === format.toUpperCase()
      );
      const formatCategory = targetFmtObj ? targetFmtObj.category : null;

      const targetItems = queue.filter(
        (q) => q.status !== 'converting' && (!formatCategory || q.category === formatCategory)
      );
      const targetSet = new Set(targetItems.map((i) => i.id));
      set((state) => ({
        globalTargetFormat: format,
        queue: state.queue.map((item) =>
          targetSet.has(item.id)
            ? { ...item, targetFormat: format }
            : item
        ),
      }));
      get().showToast(`Установлен формат ${format} для подходящих файлов (${targetItems.length})`, 'info');
    }
  },

  applyFormatToSelected: (format, sector) => {
    const { queue, selectedIds } = get();
    const targetFmtObj = SUPPORTED_FORMATS.find(
      (f) => f.id.toUpperCase() === format.toUpperCase()
    );
    const formatCategory = targetFmtObj ? targetFmtObj.category : null;

    const targetItems = queue.filter(
      (q) =>
        selectedIds.includes(q.id) &&
        q.status !== 'converting' &&
        (!sector || sector === 'all' || q.category === sector) &&
        (!formatCategory || q.category === formatCategory)
    );

    if (targetItems.length === 0) {
      if (formatCategory) {
        const catLabels: Record<string, string> = {
          image: 'Изображения',
          audio: 'Аудио',
          video: 'Видео',
          document: 'Документы',
        };
        get().showToast(`Формат ${format} подходит только для файлов категории ${catLabels[formatCategory] || formatCategory}`, 'warning');
      }
      return;
    }

    const targetSet = new Set(targetItems.map((i) => i.id));
    set((state) => ({
      globalTargetFormat: format,
      queue: state.queue.map((item) =>
        targetSet.has(item.id)
          ? { ...item, targetFormat: format }
          : item
      ),
    }));

    const catLabels: Record<string, string> = {
      image: 'Изображения',
      audio: 'Аудио',
      video: 'Видео',
      document: 'Документы',
    };
    const catText = formatCategory ? (catLabels[formatCategory] || formatCategory) : 'совместимых';
    get().showToast(`Применен формат ${format} для ${targetItems.length} файлов (${catText})`, 'success');
  },

  updateSettings: (id, newSettings) => {
    set((state) => ({
      queue: state.queue.map((item) =>
        item.id === id
          ? { ...item, settings: { ...item.settings, ...newSettings } }
          : item
      ),
    }));
  },

  toggleSelectItem: (id) => {
    set((state) => {
      const exists = state.selectedIds.includes(id);
      return {
        selectedIds: exists
          ? state.selectedIds.filter((sid) => sid !== id)
          : [...state.selectedIds, id],
      };
    });
  },

  selectAllItems: (select, sector) => {
    set((state) => {
      const sectorItems = (!sector || sector === 'all')
        ? state.queue
        : state.queue.filter((q) => q.category === sector);
      const sectorIds = sectorItems.map((q) => q.id);

      if (select) {
        const combined = new Set([...state.selectedIds, ...sectorIds]);
        return { selectedIds: Array.from(combined) };
      } else {
        const removeSet = new Set(sectorIds);
        return { selectedIds: state.selectedIds.filter((id) => !removeSet.has(id)) };
      }
    });
  },

  clearSelection: (sector) => {
    if (!sector || sector === 'all') {
      set({ selectedIds: [] });
    } else {
      set((state) => ({
        selectedIds: state.selectedIds.filter((id) => {
          const item = state.queue.find((q) => q.id === id);
          return item ? item.category !== sector : false;
        }),
      }));
    }
  },

  startConversion: async (targetId?: string, forceSelectedOnly?: boolean, sector?: ConversionCategory) => {
    const { queue, selectedIds } = get();
    let itemsToConvert: FileItem[] = [];

    if (targetId) {
      itemsToConvert = queue.filter((item) => item.id === targetId);
    } else if (forceSelectedOnly || selectedIds.length > 0) {
      itemsToConvert = queue.filter(
        (item) =>
          selectedIds.includes(item.id) &&
          (!sector || sector === 'all' || item.category === sector) &&
          (item.status === 'idle' || item.status === 'error')
      );
    } else {
      itemsToConvert = queue.filter(
        (item) =>
          (!sector || sector === 'all' || item.category === sector) &&
          (item.status === 'idle' || item.status === 'error')
      );
    }

    if (itemsToConvert.length === 0) {
      if (selectedIds.length > 0 && !targetId) {
        get().showToast('No pending/idle files in selection to convert', 'warning');
      }
      return;
    }

    // Request disk handle(s) synchronously inside the user gesture for >= 300 MB WebCodecs WebM/MKV/MOV/MP4 conversions
    const diskHandles = new Map<string, DiskWritableFileHandle>();
    const eligibleDiskItems = itemsToConvert.filter(isWebCodecsDiskStreamEligible);

    if (eligibleDiskItems.length === 1) {
      const target = eligibleDiskItems[0];
      const ext = target.targetFormat.toLowerCase();
      const baseName = target.name.substring(0, target.name.lastIndexOf('.')) || target.name;
      const savePickerMeta: Record<string, { description: string; mime: string }> = {
        mkv: { description: 'Matroska Video (.mkv)', mime: 'video/x-matroska' },
        webm: { description: 'WebM Video (.webm)', mime: 'video/webm' },
        mov: { description: 'Apple QuickTime Movie (.mov)', mime: 'video/quicktime' },
        mp4: { description: 'MPEG-4 Video (.mp4)', mime: 'video/mp4' },
      };
      const meta = savePickerMeta[ext] || { description: `Video (.${ext})`, mime: 'video/mp4' };
      try {
        const handle: DiskWritableFileHandle = await (window as any).showSaveFilePicker({
          suggestedName: `${baseName}.${ext}`,
          types: [
            {
              description: meta.description,
              accept: {
                [meta.mime]: [`.${ext}`],
              },
            },
          ],
        });
        diskHandles.set(target.id, handle);
      } catch (pickerErr: any) {
        if (pickerErr?.name === 'AbortError') {
          return;
        }
        console.warn('[DiskStream] showSaveFilePicker fallback to RAM:', pickerErr);
      }
    } else if (eligibleDiskItems.length > 1 && typeof (window as any).showDirectoryPicker === 'function') {
      try {
        const dirHandle = await (window as any).showDirectoryPicker({ mode: 'readwrite' });
        const usedFileNames = new Set<string>();

        for (const target of eligibleDiskItems) {
          const ext = target.targetFormat.toLowerCase();
          const baseName = target.name.substring(0, target.name.lastIndexOf('.')) || target.name;
          let candidateName = `${baseName}.${ext}`;
          let suffix = 1;

          while (suffix <= 9999) {
            const candidateKey = candidateName.toLowerCase();
            if (usedFileNames.has(candidateKey)) {
              candidateName = `${baseName} (${suffix}).${ext}`;
              suffix++;
              continue;
            }

            let alreadyExists = false;
            try {
              await dirHandle.getFileHandle(candidateName, { create: false });
              alreadyExists = true;
            } catch (checkErr: any) {
              if (checkErr?.name !== 'NotFoundError') {
                throw checkErr;
              }
            }

            if (alreadyExists) {
              usedFileNames.add(candidateKey);
              candidateName = `${baseName} (${suffix}).${ext}`;
              suffix++;
              continue;
            }

            break;
          }

          usedFileNames.add(candidateName.toLowerCase());
          const fileHandle: DiskWritableFileHandle = await dirHandle.getFileHandle(candidateName, {
            create: true,
          });
          diskHandles.set(target.id, fileHandle);
        }
      } catch (pickerErr: any) {
        if (pickerErr?.name === 'AbortError') {
          return;
        }
        console.warn('[DiskStream] showDirectoryPicker fallback to RAM:', pickerErr);
      }
    }

    const runKey = Symbol('batch');
    activeBatchRuns.set(runKey, {
      ids: new Set(itemsToConvert.map((i) => i.id)),
    });
    const batchStartTime = Date.now();
    let completedCountInRun = 0;
    set({ lastBatchDurationMs: null });

    try {
      for (const item of itemsToConvert) {
        const batchRun = activeBatchRuns.get(runKey);
        if (!batchRun || !batchRun.ids.has(item.id)) {
          continue;
        }

        const latestItem = get().queue.find((q) => q.id === item.id);
        if (!latestItem || latestItem.status === 'converting' || latestItem.status === 'completed') {
          continue;
        }

        const startTime = Date.now();
        const controller = new AbortController();
        activeAbortControllers.set(item.id, controller);
        const diskHandle = diskHandles.get(item.id);
        savedDiskFileHandles.delete(item.id);

        // Update item status to converting
        set((state) => ({
          queue: state.queue.map((q) =>
            q.id === item.id
              ? {
                  ...q,
                  status: 'converting',
                  progress: 5,
                  statusText: 'Starting...',
                  etaSeconds: null,
                  conversionDurationMs: undefined,
                  savedToDisk: Boolean(diskHandle),
                  error: undefined,
                }
              : q
          ),
        }));

        try {
          const { convertFileClientSide } = await import('../lib/converterEngine');
          const { blob, fileName, savedToDisk, outputSizeBytes } = await convertFileClientSide(
            latestItem,
            (percent, text, explicitEta) => {
              if (controller.signal.aborted) return;
              let computedEta: number | null = explicitEta ?? null;
              if (explicitEta === undefined && percent >= 8 && percent < 99) {
                const elapsedSec = (Date.now() - startTime) / 1000;
                if (elapsedSec >= 2) {
                  const estimatedTotal = (elapsedSec * 100) / percent;
                  computedEta = Math.max(1, Math.round(estimatedTotal - elapsedSec));
                }
              }
              set((state) => ({
                queue: state.queue.map((q) =>
                  q.id === item.id && q.status === 'converting'
                    ? { ...q, progress: percent, statusText: text, etaSeconds: computedEta }
                    : q
                ),
              }));
            },
            controller.signal,
            diskHandle
          );

          if (controller.signal.aborted) {
            set((state) => ({
              queue: state.queue.map((q) =>
                q.id === item.id
                  ? {
                      ...q,
                      status: 'idle',
                      progress: 0,
                      statusText: undefined,
                      etaSeconds: null,
                      savedToDisk: undefined,
                      error: undefined,
                    }
                  : q
              ),
            }));
            continue;
          }

          if (!get().queue.some((q) => q.id === item.id)) {
            continue;
          }

          const durationMs = Date.now() - startTime;
          const finalConvertedSize = outputSizeBytes ?? blob.size;
          const isSavedToDisk = Boolean(savedToDisk);

          if (isSavedToDisk && diskHandle) {
            savedDiskFileHandles.set(item.id, diskHandle);
          }
          completedCountInRun++;

          // Add history log in IndexedDB
          const historyRecord = {
            fileName: latestItem.name,
            originalFormat: latestItem.detectedFormat,
            targetFormat: latestItem.targetFormat,
            originalSize: latestItem.size,
            convertedSize: finalConvertedSize,
            category: latestItem.category,
            durationMs,
            timestamp: Date.now(),
            status: 'success' as const,
          };

          await addHistoryRecord(historyRecord);

          // Update state
          set((state) => ({
            totalConvertedCount: state.totalConvertedCount + 1,
            totalBytesProcessed: state.totalBytesProcessed + latestItem.size,
            queue: state.queue.map((q) =>
              q.id === item.id
                ? {
                    ...q,
                    status: 'completed',
                    progress: 100,
                    statusText: 'Converted',
                    etaSeconds: null,
                    savedToDisk: isSavedToDisk,
                    convertedBlob: isSavedToDisk ? undefined : blob,
                    convertedName: fileName,
                    convertedSize: finalConvertedSize,
                    convertedAt: Date.now(),
                    conversionDurationMs: durationMs,
                  }
                : q
            ),
          }));

          await get().loadHistoryFromDB();
        } catch (err: any) {
          if (controller.signal.aborted || isAbortError(err)) {
            set((state) => ({
              queue: state.queue.map((q) =>
                q.id === item.id
                  ? {
                      ...q,
                      status: 'idle',
                      progress: 0,
                      statusText: undefined,
                      etaSeconds: null,
                      savedToDisk: undefined,
                      error: undefined,
                    }
                  : q
              ),
            }));
          } else {
            console.error('Conversion error:', err);
            set((state) => ({
              queue: state.queue.map((q) =>
                q.id === item.id
                  ? {
                      ...q,
                      status: 'error',
                      progress: 0,
                      statusText: 'Error',
                      etaSeconds: null,
                      savedToDisk: undefined,
                      error: err?.message || 'Conversion failed',
                    }
                  : q
              ),
            }));
          }
        } finally {
          if (activeAbortControllers.get(item.id) === controller) {
            activeAbortControllers.delete(item.id);
          }
        }
      }
    } finally {
      activeBatchRuns.delete(runKey);
      if (completedCountInRun > 0) {
        set({ lastBatchDurationMs: Date.now() - batchStartTime });
      }
    }
  },

  cancelConversion: (id, sector, selectedOnly) => {
    const { queue, selectedIds, language } = get();
    const t = getTranslation(language || 'ru');

    if (id) {
      const controller = activeAbortControllers.get(id);
      if (controller) {
        controller.abort();
        activeAbortControllers.delete(id);
      }
      activeBatchRuns.forEach((run) => run.ids.delete(id));

      const targetExists = queue.some((q) => q.id === id && q.status === 'converting');
      set((state) => ({
        queue: state.queue.map((q) =>
          q.id === id && q.status === 'converting'
            ? {
                ...q,
                status: 'idle',
                progress: 0,
                statusText: undefined,
                etaSeconds: null,
                savedToDisk: undefined,
                error: undefined,
              }
            : q
        ),
      }));

      if (targetExists) {
        get().showToast(t.conversionCancelledToast(1), 'info');
      }
      return;
    }

    const matchingItems = queue.filter(
      (q) =>
        (!sector || sector === 'all' || q.category === sector) &&
        (!selectedOnly || selectedIds.includes(q.id))
    );
    const matchingIdSet = new Set(matchingItems.map((i) => i.id));
    const convertingTargets = matchingItems.filter((q) => q.status === 'converting');

    activeBatchRuns.forEach((run) => {
      matchingIdSet.forEach((mid) => run.ids.delete(mid));
    });

    const cancelledIds = new Set<string>();
    convertingTargets.forEach((item) => {
      cancelledIds.add(item.id);
      const controller = activeAbortControllers.get(item.id);
      if (controller) {
        controller.abort();
        activeAbortControllers.delete(item.id);
      }
    });

    if (cancelledIds.size > 0) {
      set((state) => ({
        queue: state.queue.map((q) =>
          cancelledIds.has(q.id)
            ? {
                ...q,
                status: 'idle',
                progress: 0,
                statusText: undefined,
                etaSeconds: null,
                savedToDisk: undefined,
                error: undefined,
              }
            : q
        ),
      }));
      get().showToast(t.conversionCancelledToast(cancelledIds.size), 'info');
    }
  },

  reconvertItem: async (id, newTargetFormat) => {
    savedDiskFileHandles.delete(id);
    set((state) => ({
      queue: state.queue.map((item) =>
        item.id === id
          ? {
              ...item,
              targetFormat: newTargetFormat,
              status: 'idle',
              progress: 0,
              statusText: undefined,
              etaSeconds: null,
              savedToDisk: undefined,
              convertedBlob: undefined,
              convertedName: undefined,
              convertedSize: undefined,
              conversionDurationMs: undefined,
              error: undefined,
            }
          : item
      ),
    }));

    await get().startConversion(id);
  },

  downloadItem: (id) => {
    const item = get().queue.find((f) => f.id === id);
    if (!item || !item.convertedBlob || !item.convertedName) return;

    const url = URL.createObjectURL(item.convertedBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = item.convertedName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  openSavedDiskLocation: async (id) => {
    const item = get().queue.find((q) => q.id === id);
    const handle = savedDiskFileHandles.get(id);
    const t = getTranslation(get().language || 'ru');

    if (!handle) {
      get().showToast(
        item?.convertedName
          ? `${t.queueOpenFolderFallbackToast} (${item.convertedName})`
          : t.queueOpenFolderFallbackToast,
        'info'
      );
      return;
    }

    if (typeof (window as any).showOpenFilePicker === 'function') {
      try {
        await (window as any).showOpenFilePicker({
          startIn: handle,
          multiple: false,
        });
        return;
      } catch (err: any) {
        if (err?.name === 'AbortError') {
          return;
        }
        console.warn('[DiskStream] showOpenFilePicker(startIn) failed:', err);
      }
    }

    if (typeof (window as any).showDirectoryPicker === 'function') {
      try {
        await (window as any).showDirectoryPicker({ startIn: handle });
        return;
      } catch (err: any) {
        if (err?.name === 'AbortError') {
          return;
        }
        console.warn('[DiskStream] showDirectoryPicker(startIn) failed:', err);
      }
    }

    get().showToast(
      item?.convertedName
        ? `${t.queueOpenFolderFallbackToast} (${item.convertedName})`
        : t.queueOpenFolderFallbackToast,
      'info'
    );
  },

  downloadSelected: async (sector) => {
    const { queue, selectedIds } = get();
    const selectedItems = queue.filter(
      (q) => selectedIds.includes(q.id) && (!sector || sector === 'all' || q.category === sector) && q.convertedBlob
    );

    if (selectedItems.length === 0) return;

    if (selectedItems.length === 1) {
      get().downloadItem(selectedItems[0].id);
      return;
    }

    const { default: JSZip } = await import('jszip');
    const zip = new JSZip();
    selectedItems.forEach((item) => {
      if (item.convertedBlob && item.convertedName) {
        zip.file(item.convertedName, item.convertedBlob);
      }
    });

    const zipBlob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(zipBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `converted_files_${Date.now()}.zip`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  downloadAllZip: async () => {
    const { queue } = get();
    const completed = queue.filter((q) => q.status === 'completed' && q.convertedBlob);

    if (completed.length === 0) return;

    const { default: JSZip } = await import('jszip');
    const zip = new JSZip();
    completed.forEach((item) => {
      if (item.convertedBlob && item.convertedName) {
        zip.file(item.convertedName, item.convertedBlob);
      }
    });

    const zipBlob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(zipBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `allconvert_converted_all_${Date.now()}.zip`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  openShareModal: (item) => set({ isShareOpen: true, shareFileItem: item }),
  openPreviewModal: (item) => set({ isPreviewOpen: true, previewFileItem: item }),

  setAuthModalOpen: (open) => set({ isAuthModalOpen: open }),
  setHistoryOpen: (open) => set({ isHistoryOpen: open }),
  setSettingsOpen: (open) => set({ isSettingsOpen: open }),
  setShareOpen: (open) => set({ isShareOpen: open, shareFileItem: open ? get().shareFileItem : null }),
  setPreviewOpen: (open) => set({ isPreviewOpen: open, previewFileItem: open ? get().previewFileItem : null }),
  setGuideOpen: (open) => set({ isGuideOpen: open }),
  setWebCodecsLabOpen: (open) => set({ isWebCodecsLabOpen: open }),

  loginWithOAuth: (provider) => {
    const fakeProfile: UserProfile = {
      id: 'user_' + provider + '_' + Math.random().toString(36).substring(2, 7),
      email: provider === 'google' ? 'developer.google@gmail.com' : 'developer.yandex@yandex.ru',
      name: provider === 'google' ? 'Google Developer' : 'Yandex User',
      provider,
      createdAt: Date.now(),
    };
    set({ user: fakeProfile, isAuthModalOpen: false });
  },

  logout: () => set({ user: null }),

  loadHistoryFromDB: async () => {
    const records = await getAllHistoryRecords();
    set({ historyRecords: records });
  },

  clearHistoryDB: async () => {
    await clearAllHistoryRecords();
    set({ historyRecords: [] });
  },

  deleteHistoryItemDB: async (id) => {
    await deleteHistoryRecord(id);
    await get().loadHistoryFromDB();
  },
    }),
    {
      name: 'allconvert-settings-storage-v2',
      partialize: (state) => ({
        theme: state.theme,
        language: state.language,
        defaultQuality: state.defaultQuality,
        defaultAudioBitrate: state.defaultAudioBitrate,
        ffmpegAcceleration: state.ffmpegAcceleration,
      }),
    }
  )
);
