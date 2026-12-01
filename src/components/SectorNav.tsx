import React from 'react';
import { useConverterStore } from '../store/useConverterStore';
import { ConversionCategory } from '../types/converter';
import { getTranslation, formatDirectionLabel, getLocalizedPath } from '../lib/i18n';
import { SUPPORTED_FORMATS, TARGET_FORMATS_BY_CATEGORY } from '../lib/formatSpecs';
import {
  Globe,
  Music,
  Video,
  Image as ImageIcon,
  FileText,
  Zap,
  ArrowRight
} from 'lucide-react';

interface SectorTab {
  id: ConversionCategory;
  label: string;
  icon: React.ElementType;
  color: string;
  badge: string;
}

interface PopularRoute {
  slug: string;
  from: string;
  to: string;
  suffix?: 'audio' | 'favicon';
}

export const SectorNav: React.FC = () => {
  const { activeSector, setActiveSector, queue, language } = useConverterStore();
  const t = getTranslation(language);

  const sectorTabs: SectorTab[] = [
    { id: 'all', label: t.sectorAll, icon: Globe, color: 'text-blue-400', badge: t.badgeAllInOne },
    { id: 'audio', label: t.sectorAudio, icon: Music, color: 'text-purple-400', badge: 'MP3 / WAV / OGG' },
    { id: 'video', label: t.sectorVideo, icon: Video, color: 'text-rose-400', badge: 'MP4 / WEBM / GIF' },
    { id: 'image', label: t.sectorImage, icon: ImageIcon, color: 'text-emerald-400', badge: 'PNG / WEBP / JPG' },
    { id: 'document', label: t.sectorDoc, icon: FileText, color: 'text-amber-400', badge: 'PDF / TXT / DOCX' },
  ];

  const getCategoryCount = (category: ConversionCategory) => {
    if (category === 'all') return queue.length;
    return queue.filter((item) => item.category === category).length;
  };

  // Map of popular conversion routes grouped by activeSector category
  const popularRoutesByCategory: Record<ConversionCategory, PopularRoute[]> = {
    all: [
      { slug: 'heic-to-jpg', from: 'HEIC', to: 'JPG' },
      { slug: 'png-to-jpg', from: 'PNG', to: 'JPG' },
      { slug: 'jpg-to-pdf', from: 'JPG', to: 'PDF' },
      { slug: 'mp4-to-mov', from: 'MP4', to: 'MOV' },
      { slug: 'mov-to-mp4', from: 'MOV', to: 'MP4' },
      { slug: 'mp4-to-gif', from: 'MP4', to: 'GIF' },
      { slug: 'mp4-to-mp3', from: 'MP4', to: 'MP3' },
      { slug: 'wav-to-mp3', from: 'WAV', to: 'MP3' },
      { slug: 'mp3-to-wav', from: 'MP3', to: 'WAV' },
      { slug: 'pdf-to-word', from: 'PDF', to: 'Word (DOCX)' },
      { slug: 'docx-to-pdf', from: 'DOCX', to: 'PDF' },
      { slug: 'xlsx-to-csv', from: 'XLSX', to: 'CSV' },
    ],
    image: [
      { slug: 'heic-to-jpg', from: 'HEIC', to: 'JPG' },
      { slug: 'png-to-jpg', from: 'PNG', to: 'JPG' },
      { slug: 'jpg-to-png', from: 'JPG', to: 'PNG' },
      { slug: 'webp-to-jpg', from: 'WEBP', to: 'JPG' },
      { slug: 'avif-to-jpg', from: 'AVIF', to: 'JPG' },
      { slug: 'webp-to-png', from: 'WEBP', to: 'PNG' },
      { slug: 'jpg-to-webp', from: 'JPG', to: 'WEBP' },
      { slug: 'png-to-pdf', from: 'PNG', to: 'PDF' },
      { slug: 'jpg-to-pdf', from: 'JPG', to: 'PDF' },
      { slug: 'png-to-ico', from: 'PNG', to: 'ICO', suffix: 'favicon' },
    ],
    audio: [
      { slug: 'wav-to-mp3', from: 'WAV', to: 'MP3' },
      { slug: 'mp3-to-wav', from: 'MP3', to: 'WAV' },
      { slug: 'flac-to-mp3', from: 'FLAC', to: 'MP3' },
      { slug: 'flac-to-wav', from: 'FLAC', to: 'WAV' },
      { slug: 'wav-to-flac', from: 'WAV', to: 'FLAC' },
      { slug: 'm4a-to-mp3', from: 'M4A', to: 'MP3' },
      { slug: 'ogg-to-mp3', from: 'OGG', to: 'MP3' },
      { slug: 'mp3-to-ogg', from: 'MP3', to: 'OGG' },
    ],
    video: [
      { slug: 'mov-to-mp4', from: 'MOV', to: 'MP4' },
      { slug: 'mp4-to-mov', from: 'MP4', to: 'MOV' },
      { slug: 'mp4-to-webm', from: 'MP4', to: 'WEBM' },
      { slug: 'mp4-to-mkv', from: 'MP4', to: 'MKV' },
      { slug: 'mkv-to-mp4', from: 'MKV', to: 'MP4' },
      { slug: 'avi-to-mp4', from: 'AVI', to: 'MP4' },
      { slug: 'mp4-to-gif', from: 'MP4', to: 'GIF' },
      { slug: 'mp4-to-mp3', from: 'MP4', to: 'MP3' },
    ],
    document: [
      { slug: 'pdf-to-word', from: 'PDF', to: 'Word (DOCX)' },
      { slug: 'docx-to-pdf', from: 'DOCX', to: 'PDF' },
      { slug: 'pdf-to-jpg', from: 'PDF', to: 'JPG' },
      { slug: 'pdf-to-png', from: 'PDF', to: 'PNG' },
      { slug: 'xlsx-to-pdf', from: 'XLSX', to: 'PDF' },
      { slug: 'xlsx-to-csv', from: 'XLSX', to: 'CSV' },
      { slug: 'json-to-csv', from: 'JSON', to: 'CSV' },
      { slug: 'pdf-to-txt', from: 'PDF', to: 'TXT' },
    ],
    archive: [],
    '3d': [],
  };

  const currentDirections = popularRoutesByCategory[activeSector] || popularRoutesByCategory.all;

  const formatDisplayId = (id: string) => (id === 'GIF_VID' ? 'GIF' : id);

  const activeSourceFormats =
    activeSector === 'all'
      ? ['PNG', 'JPG', 'WEBP', 'HEIC', 'AVIF', 'SVG', 'MP4', 'MOV', 'MKV', 'WEBM', 'MP3', 'WAV', 'FLAC', 'PDF', 'DOCX', 'XLSX']
      : SUPPORTED_FORMATS.filter((f) => f.category === activeSector && f.id !== 'GIF_VID').map((f) => f.id);

  const activeExtraTargets =
    activeSector === 'all'
      ? []
      : (TARGET_FORMATS_BY_CATEGORY[activeSector] || [])
          .map(formatDisplayId)
          .filter((tgt) => !activeSourceFormats.includes(tgt));

  const navigateInternal = (e: React.MouseEvent<HTMLAnchorElement>, basePath: string) => {
    e.preventDefault();
    const localizedPath = getLocalizedPath(basePath, language);
    window.history.pushState({}, '', localizedPath);
    window.dispatchEvent(new Event('popstate'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 mt-2 sm:mt-5 space-y-2.5 sm:space-y-4">
      {/* Expanded Full-Width Segmented Category Panel */}
      <div className="bg-white dark:bg-slate-900 p-1 sm:p-1.5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs relative isolate">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-1 sm:gap-1.5 w-full">
          {sectorTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSector === tab.id;
            const count = getCategoryCount(tab.id);

            return (
              <button
                key={tab.id}
                onClick={() => setActiveSector(tab.id)}
                className={`h-9 sm:h-10 px-2 sm:px-3 rounded-xl flex items-center justify-center space-x-1.5 sm:space-x-2 text-xs sm:text-sm transition-all cursor-pointer active:scale-95 text-center ${
                  isActive
                    ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-800/80 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60 font-semibold border border-transparent'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${tab.color} shrink-0`} />
                <span className="truncate">{tab.label}</span>
                {count > 0 && (
                  <span
                    className={`ml-1 px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] font-bold font-mono ${
                      isActive
                        ? 'bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-700/60'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Popular Conversion Directions Buttons */}
      <div className="flex flex-col gap-2 py-0.5 sm:py-1">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <div className="flex items-center text-slate-800 dark:text-slate-200 font-bold text-xs sm:text-sm min-w-0">
            <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600 dark:text-blue-400 mr-1.5 shrink-0" />
            <span className="truncate">
              {t.popularDirectionsTitle}
            </span>
          </div>
          <a
            href={getLocalizedPath('/formats', language)}
            onClick={(e) => navigateInternal(e, '/formats')}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors cursor-pointer shrink-0 group whitespace-nowrap"
          >
            <span>{t.formatsCatalogLink}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>
        <div className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 sm:gap-2 overflow-x-auto sm:overflow-visible pb-1 sm:pb-0 scrollbar-none sm:min-h-[80px]">
          {currentDirections.map((item) => (
            <a
              key={item.slug}
              href={getLocalizedPath(`/convert/${item.slug}`, language)}
              onClick={(e) => navigateInternal(e, `/convert/${item.slug}`)}
              className="h-8 sm:h-9 px-3 sm:px-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-blue-300 hover:text-blue-600 dark:hover:border-blue-500/60 dark:hover:text-blue-400 text-slate-700 dark:text-slate-200 transition-all font-medium text-xs sm:text-sm shadow-xs cursor-pointer active:scale-95 flex items-center justify-center shrink-0 whitespace-nowrap"
            >
              {formatDirectionLabel(item.from, item.to, item.suffix, language)}
            </a>
          ))}
        </div>
        {activeSourceFormats.length > 0 && (
          <div className="hidden sm:flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400 pt-0.5">
            <span className="font-semibold text-slate-600 dark:text-slate-300">
              {t.supportedFormatsLabel}
            </span>
            <span className="font-mono tracking-tight">
              {activeSourceFormats.join(' · ')}
              {activeExtraTargets.length > 0 ? ` → ${activeExtraTargets.join(' · ')}` : ''}
            </span>
            {activeSector === 'all' && (
              <a
                href={getLocalizedPath('/formats', language)}
                onClick={(e) => navigateInternal(e, '/formats')}
                className="font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
              >
                {t.allFormatsCta}
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

