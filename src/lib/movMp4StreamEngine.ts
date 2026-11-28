import {
  ALL_FORMATS,
  BlobSource,
  BufferTarget,
  Conversion,
  ConversionCanceledError,
  Input,
  MovOutputFormat,
  Mp4OutputFormat,
  Output,
  Quality,
  StreamTarget,
  canEncodeAudio,
  canEncodeVideo,
  getFirstEncodableAudioCodec,
  type AudioCodec,
  type StreamTargetChunk,
  type VideoCodec,
} from 'mediabunny';
import type { ConversionSettings } from '../types/converter';
import type { DiskWritableFileHandle } from '../experiments/webcodecsLabEngine';

export interface MovMp4ProgressCallback {
  (percent: number, statusText: string, etaSeconds?: number | null): void;
}

export interface MovMp4StreamParams {
  file: File;
  targetFormat: 'MOV' | 'MP4';
  settings: ConversionSettings;
  baseName: string;
  onProgress: MovMp4ProgressCallback;
  signal?: AbortSignal;
  diskFileHandle?: DiskWritableFileHandle;
}

export interface MovMp4StreamResult {
  blob: Blob;
  fileName: string;
  savedToDisk?: boolean;
  outputSizeBytes?: number;
}

function createAbortError(message = 'Операция отменена пользователем'): Error {
  const err = new Error(message);
  err.name = 'AbortError';
  return err;
}

function parseRequestedAudioBitrate(rawBitrate?: string): number {
  if (!rawBitrate) return 256_000;
  const match = rawBitrate.trim().match(/^(\d+)\s*k?$/i);
  if (!match) return 256_000;
  const kbps = Number(match[1]);
  if (!Number.isFinite(kbps) || kbps <= 0) return 256_000;
  return kbps * 1000;
}

function snapAacBitrate(requestedBps: number): number {
  const validRates = [96_000, 128_000, 160_000, 192_000];
  return validRates.reduce((prev, curr) =>
    Math.abs(curr - requestedBps) < Math.abs(prev - requestedBps) ? curr : prev
  );
}

async function selectVideoTranscodeConfig(
  width: number,
  height: number,
  targetBitrateBps: number,
  frameRate: number
): Promise<{
  codec: VideoCodec;
  quality: Quality;
  hardwareAcceleration: 'prefer-hardware' | 'no-preference';
} | null> {
  const safeTargetBitrate = Math.max(30_000_000, Math.round(targetBitrateBps));
  const candidates: Array<{
    codec: VideoCodec;
    quality: Quality;
    hardwareAcceleration: 'prefer-hardware' | 'no-preference';
  }> = [
    {
      codec: 'avc',
      quality: new Quality({ bitrate: safeTargetBitrate, bitrateMode: 'variable' }),
      hardwareAcceleration: 'prefer-hardware',
    },
    {
      codec: 'avc',
      quality: new Quality({ bitrate: safeTargetBitrate, bitrateMode: 'variable' }),
      hardwareAcceleration: 'no-preference',
    },
    {
      codec: 'hevc',
      quality: new Quality({ bitrate: safeTargetBitrate, bitrateMode: 'variable' }),
      hardwareAcceleration: 'prefer-hardware',
    },
    {
      codec: 'hevc',
      quality: new Quality({ bitrate: safeTargetBitrate, bitrateMode: 'variable' }),
      hardwareAcceleration: 'no-preference',
    },
    {
      codec: 'avc',
      quality: new Quality({ bitrate: Math.min(safeTargetBitrate, 50_000_000), bitrateMode: 'variable' }),
      hardwareAcceleration: 'prefer-hardware',
    },
    {
      codec: 'avc',
      quality: new Quality({ bitrate: Math.min(safeTargetBitrate, 50_000_000), bitrateMode: 'variable' }),
      hardwareAcceleration: 'no-preference',
    },
    {
      codec: 'avc',
      quality: new Quality({ bitrate: Math.min(safeTargetBitrate, 30_000_000), bitrateMode: 'variable' }),
      hardwareAcceleration: 'no-preference',
    },
    {
      codec: 'hevc',
      quality: new Quality({ bitrate: Math.min(safeTargetBitrate, 30_000_000), bitrateMode: 'variable' }),
      hardwareAcceleration: 'no-preference',
    },
  ];

  for (const candidate of candidates) {
    try {
      const supported = await canEncodeVideo(candidate.codec, {
        width,
        height,
        frameRate,
        quality: candidate.quality,
        hardwareAcceleration: candidate.hardwareAcceleration,
      });
      if (supported) {
        return candidate;
      }
    } catch {
      // Try next encoder configuration
    }
  }

  return null;
}

async function selectAudioTranscodeConfig(
  origChannels: number,
  origSampleRate: number,
  requestedBitrateBps: number,
  supportedContainerAudioCodecs: AudioCodec[]
): Promise<{
  codec: AudioCodec;
  quality?: Quality;
  numberOfChannels?: number;
  sampleRate?: number;
} | null> {
  if (supportedContainerAudioCodecs.includes('aac')) {
    const aacBitrate = snapAacBitrate(requestedBitrateBps);
    const aacQuality = new Quality({ bitrate: aacBitrate, bitrateMode: 'variable' });

    if (
      await canEncodeAudio('aac', {
        numberOfChannels: origChannels,
        sampleRate: origSampleRate,
        quality: aacQuality,
      })
    ) {
      return { codec: 'aac', quality: aacQuality };
    }

    if (
      (origChannels !== 2 || origSampleRate !== 48_000) &&
      (await canEncodeAudio('aac', {
        numberOfChannels: 2,
        sampleRate: 48_000,
        quality: aacQuality,
      }))
    ) {
      return {
        codec: 'aac',
        quality: aacQuality,
        numberOfChannels: 2,
        sampleRate: 48_000,
      };
    }
  }

  const fallbackQuality = new Quality({ bitrate: requestedBitrateBps, bitrateMode: 'variable' });
  const preferredOrder: AudioCodec[] = ['opus', 'flac', 'mp3', 'pcm-s16'].filter((c): c is AudioCodec =>
    supportedContainerAudioCodecs.includes(c as AudioCodec)
  );

  const encodable = await getFirstEncodableAudioCodec(preferredOrder, {
    numberOfChannels: origChannels,
    sampleRate: origSampleRate,
    quality: fallbackQuality,
  });

  if (encodable) {
    return {
      codec: encodable,
      quality: encodable === 'flac' || encodable === 'pcm-s16' ? undefined : fallbackQuality,
    };
  }

  const encodableResampled = await getFirstEncodableAudioCodec(preferredOrder, {
    numberOfChannels: 2,
    sampleRate: 48_000,
    quality: fallbackQuality,
  });

  if (encodableResampled) {
    return {
      codec: encodableResampled,
      quality: encodableResampled === 'flac' || encodableResampled === 'pcm-s16' ? undefined : fallbackQuality,
      numberOfChannels: 2,
      sampleRate: 48_000,
    };
  }

  return null;
}

export async function runMovMp4StreamConversion(
  params: MovMp4StreamParams
): Promise<MovMp4StreamResult> {
  const { file, targetFormat, settings, baseName, onProgress, signal, diskFileHandle } = params;

  if (signal?.aborted) {
    throw createAbortError();
  }

  if (
    typeof window === 'undefined' ||
    typeof (window as any).VideoDecoder === 'undefined' ||
    typeof (window as any).VideoEncoder === 'undefined'
  ) {
    throw new Error('WEBCODECS_FALLBACK_TO_FFMPEG');
  }

  const outExt = targetFormat === 'MOV' ? 'mov' : 'mp4';
  const mimeType = targetFormat === 'MOV' ? 'video/quicktime' : 'video/mp4';
  const formatLabel = targetFormat === 'MOV' ? 'Apple MOV' : 'MP4';

  onProgress(5, `Анализ потоков для WebCodecs (${formatLabel})...`, null);

  const input = new Input({
    formats: ALL_FORMATS,
    source: new BlobSource(file),
  });

  let conversion: Conversion | null = null;
  let abortedOrFailed = false;
  let diskStreamClosedOrAborted = false;
  let diskWritable: Awaited<ReturnType<DiskWritableFileHandle['createWritable']>> | null = null;

  const abortListener = () => {
    abortedOrFailed = true;
    if (conversion) {
      void conversion.cancel().catch(() => {});
    }
  };
  signal?.addEventListener('abort', abortListener, { once: true });

  try {
    const canRead = await input.canRead();
    if (!canRead) {
      throw new Error('WEBCODECS_FALLBACK_TO_FFMPEG');
    }

    if (signal?.aborted) {
      throw createAbortError();
    }

    const videoTrack = await input.getPrimaryVideoTrack();
    if (!videoTrack) {
      throw new Error('WEBCODECS_FALLBACK_TO_FFMPEG');
    }

    const canDecodeVideo = await videoTrack.canDecode();
    if (!canDecodeVideo) {
      throw new Error('WEBCODECS_FALLBACK_TO_FFMPEG');
    }

    const audioTrack = await input.getPrimaryAudioTrack();
    if (audioTrack) {
      const canDecodeAudio = await audioTrack.canDecode();
      if (!canDecodeAudio) {
        throw new Error('WEBCODECS_FALLBACK_TO_FFMPEG');
      }
    }

    const displayWidth = await videoTrack.getDisplayWidth();
    const displayHeight = await videoTrack.getDisplayHeight();
    if (!displayWidth || !displayHeight) {
      throw new Error('WEBCODECS_FALLBACK_TO_FFMPEG');
    }

    const needsEvenResize = displayWidth % 2 === 1 || displayHeight % 2 === 1;
    const encodeWidth = displayWidth + (displayWidth % 2);
    const encodeHeight = displayHeight + (displayHeight % 2);

    const durationSec =
      (await videoTrack.getDurationFromMetadata()) ??
      (await videoTrack.computeDurationOrNull()) ??
      (await input.computeDuration()) ??
      0;

    let detectedFps = 30;
    try {
      const fpsMetrics = await videoTrack.computeFrameRateMetrics({ targetPacketCount: 128 });
      const rawFps = fpsMetrics.bestGuessFrameRate || fpsMetrics.averageFrameRate;
      if (Number.isFinite(rawFps) && rawFps > 0) {
        detectedFps = Number(rawFps.toFixed(6));
      }
    } catch {
      // Keep default 30 FPS fallback if timestamps cannot be probed
    }

    const trackAvgBitrate = await videoTrack.getAverageBitrate();
    const fileBitrate = durationSec > 0 ? Math.round((file.size * 8) / durationSec) : 30_000_000;
    const targetVideoBitrate = Math.round(Math.max(trackAvgBitrate ?? 0, fileBitrate, 30_000_000));

    const selectedVideo = await selectVideoTranscodeConfig(
      encodeWidth,
      encodeHeight,
      targetVideoBitrate,
      detectedFps
    );
    if (!selectedVideo) {
      throw new Error('WEBCODECS_FALLBACK_TO_FFMPEG');
    }

    const outputFormat = targetFormat === 'MOV' ? new MovOutputFormat() : new Mp4OutputFormat();

    let selectedAudio: Awaited<ReturnType<typeof selectAudioTranscodeConfig>> = null;
    if (audioTrack) {
      const origChannels = await audioTrack.getNumberOfChannels();
      const origSampleRate = await audioTrack.getSampleRate();
      const requestedAudioBps = parseRequestedAudioBitrate(settings.audioBitrate);
      selectedAudio = await selectAudioTranscodeConfig(
        origChannels,
        origSampleRate,
        requestedAudioBps,
        outputFormat.getSupportedAudioCodecs()
      );
      if (!selectedAudio) {
        throw new Error('WEBCODECS_FALLBACK_TO_FFMPEG');
      }
    }

    if (signal?.aborted) {
      throw createAbortError();
    }

    let maxWrittenBytes = 0;
    let bufferTarget: BufferTarget | null = null;
    let streamTarget: StreamTarget | null = null;

    if (diskFileHandle) {
      diskWritable = await diskFileHandle.createWritable();
      const activeWritable = diskWritable;
      const wrappedWritable = new WritableStream<StreamTargetChunk>({
        write: async (chunk) => {
          if (abortedOrFailed) return;
          await activeWritable.write(chunk);
        },
        close: async () => {
          if (diskStreamClosedOrAborted) return;
          diskStreamClosedOrAborted = true;
          if (abortedOrFailed) {
            try {
              await activeWritable.abort();
            } catch {
              // ignore abort error
            }
          } else {
            await activeWritable.close();
          }
        },
        abort: async (reason) => {
          abortedOrFailed = true;
          if (diskStreamClosedOrAborted) return;
          diskStreamClosedOrAborted = true;
          try {
            await activeWritable.abort(reason);
          } catch {
            // ignore abort error
          }
        },
      });

      streamTarget = new StreamTarget(wrappedWritable, {
        chunked: true,
        chunkSize: 16 * 1024 * 1024,
      });
      streamTarget.on('write', ({ end }) => {
        if (end > maxWrittenBytes) {
          maxWrittenBytes = end;
        }
      });
    } else {
      bufferTarget = new BufferTarget();
    }

    const output = new Output({
      format: outputFormat,
      target: streamTarget ?? bufferTarget!,
    });

    // Strict full-transcode configuration (no packet copy) preserving original dimensions, FPS, and quality
    conversion = await Conversion.init({
      input,
      output,
      tracks: 'all',
      copy: false,
      showWarnings: false,
      video: {
        codec: selectedVideo.codec,
        quality: selectedVideo.quality,
        hardwareAcceleration: selectedVideo.hardwareAcceleration,
        frameRate: detectedFps,
        forceTranscode: true,
        keyFrameInterval: 2,
        ...(needsEvenResize ? { width: encodeWidth, height: encodeHeight, fit: 'fill' as const } : {}),
      },
      audio:
        audioTrack && selectedAudio
          ? {
              codec: selectedAudio.codec,
              ...(selectedAudio.quality ? { quality: selectedAudio.quality } : {}),
              ...(selectedAudio.numberOfChannels ? { numberOfChannels: selectedAudio.numberOfChannels } : {}),
              ...(selectedAudio.sampleRate ? { sampleRate: selectedAudio.sampleRate } : {}),
              forceTranscode: true,
            }
          : { discard: true },
    });

    if (!conversion.isValid) {
      throw new Error('WEBCODECS_FALLBACK_TO_FFMPEG');
    }

    const startedAt = performance.now();
    let lastEmitAt = 0;

    conversion.onProgress = (progress, processedTime) => {
      if (abortedOrFailed || signal?.aborted) return;
      const now = performance.now();
      if (progress > 0 && progress < 1 && now - lastEmitAt < 180) return;
      lastEmitAt = now;

      const pct = Math.min(98, Math.max(6, Math.round(6 + progress * 92)));
      const elapsedSec = (now - startedAt) / 1000;
      let eta: number | null = null;
      if (elapsedSec >= 2 && progress >= 0.02 && progress < 0.99) {
        eta = Math.max(1, Math.round(elapsedSec / progress - elapsedSec));
      }

      const speedSuffix =
        elapsedSec > 0.5 && processedTime > 0 ? ` (${(processedTime / elapsedSec).toFixed(1)}x)` : '';
      const modeLabel =
        selectedVideo.hardwareAcceleration === 'prefer-hardware'
          ? 'Аппаратное кодирование GPU'
          : 'Кодирование WebCodecs';

      onProgress(pct, `${modeLabel} → ${targetFormat}: ${pct}%${speedSuffix}`, eta);
    };

    onProgress(
      6,
      selectedVideo.hardwareAcceleration === 'prefer-hardware'
        ? `Запуск аппаратного перекодирования GPU (${formatLabel})...`
        : `Запуск перекодирования WebCodecs (${formatLabel})...`,
      null
    );

    await conversion.execute();

    if (abortedOrFailed || signal?.aborted) {
      throw createAbortError();
    }

    onProgress(100, `Конвертация в ${targetFormat} завершена!`, null);

    if (diskFileHandle) {
      return {
        blob: new Blob([], { type: mimeType }),
        fileName: diskFileHandle.name || `${baseName}.${outExt}`,
        savedToDisk: true,
        outputSizeBytes: maxWrittenBytes,
      };
    }

    const outBuffer = bufferTarget?.buffer;
    if (!outBuffer || outBuffer.byteLength === 0) {
      throw new Error(`Сформированный файл ${targetFormat} пуст.`);
    }

    const blob = new Blob([outBuffer], { type: mimeType });
    return {
      blob,
      fileName: `${baseName}.${outExt}`,
      savedToDisk: false,
      outputSizeBytes: blob.size,
    };
  } catch (err: any) {
    abortedOrFailed = true;

    if (conversion && conversion.state !== 'done' && conversion.state !== 'canceled') {
      try {
        await conversion.cancel();
      } catch {
        // ignore cancel cleanup errors
      }
    }

    if (diskWritable && !diskStreamClosedOrAborted) {
      diskStreamClosedOrAborted = true;
      try {
        await diskWritable.abort();
      } catch {
        // ignore abort error
      }
    }

    if (signal?.aborted || err instanceof ConversionCanceledError || err?.name === 'AbortError') {
      throw createAbortError();
    }

    if (err?.message === 'WEBCODECS_FALLBACK_TO_FFMPEG') {
      throw err;
    }

    console.warn(`[MovMp4StreamEngine] Ошибка WebCodecs конвейера для ${targetFormat}:`, err);
    throw new Error('WEBCODECS_FALLBACK_TO_FFMPEG');
  } finally {
    signal?.removeEventListener('abort', abortListener);
    try {
      input.dispose();
    } catch {
      // ignore dispose error
    }
  }
}
