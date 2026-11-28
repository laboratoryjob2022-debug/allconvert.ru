import {
  ALL_FORMATS,
  AudioSampleSink,
  AudioSampleSource,
  BlobSource,
  BufferTarget,
  ConversionCanceledError,
  Input,
  MovOutputFormat,
  Mp4OutputFormat,
  NullTarget,
  Output,
  Quality,
  StreamTarget,
  VideoSampleSink,
  VideoSampleSource,
  canEncodeAudio,
  canEncodeVideo,
  getFirstEncodableAudioCodec,
  type AudioCodec,
  type InputAudioTrack,
  type InputVideoTrack,
  type StreamTargetChunk,
  type VideoCodec,
  type VideoEncodingConfig,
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

interface AvcLevelSpec {
  levelHex: string;
  maxMacroblocks: number;
  maxMacroblocksPerSec: number;
  maxBitrate: number;
}

// ITU-T H.264 Table A-1 levels ordered ascending
const AVC_LEVEL_SPECS: AvcLevelSpec[] = [
  { levelHex: '1e', maxMacroblocks: 1620, maxMacroblocksPerSec: 40500, maxBitrate: 10_000_000 }, // 3.0
  { levelHex: '1f', maxMacroblocks: 3600, maxMacroblocksPerSec: 108000, maxBitrate: 14_000_000 }, // 3.1
  { levelHex: '20', maxMacroblocks: 5120, maxMacroblocksPerSec: 216000, maxBitrate: 20_000_000 }, // 3.2
  { levelHex: '28', maxMacroblocks: 8192, maxMacroblocksPerSec: 245760, maxBitrate: 20_000_000 }, // 4.0
  { levelHex: '29', maxMacroblocks: 8192, maxMacroblocksPerSec: 245760, maxBitrate: 50_000_000 }, // 4.1
  { levelHex: '2a', maxMacroblocks: 8704, maxMacroblocksPerSec: 522240, maxBitrate: 50_000_000 }, // 4.2
  { levelHex: '32', maxMacroblocks: 22080, maxMacroblocksPerSec: 589824, maxBitrate: 135_000_000 }, // 5.0
  { levelHex: '33', maxMacroblocks: 36864, maxMacroblocksPerSec: 983040, maxBitrate: 240_000_000 }, // 5.1
  { levelHex: '34', maxMacroblocks: 36864, maxMacroblocksPerSec: 2073600, maxBitrate: 240_000_000 }, // 5.2
  { levelHex: '3c', maxMacroblocks: 139264, maxMacroblocksPerSec: 4177920, maxBitrate: 240_000_000 }, // 6.0
  { levelHex: '3d', maxMacroblocks: 139264, maxMacroblocksPerSec: 8355840, maxBitrate: 480_000_000 }, // 6.1
  { levelHex: '3e', maxMacroblocks: 139264, maxMacroblocksPerSec: 16711680, maxBitrate: 800_000_000 }, // 6.2
];

interface HevcLevelSpec {
  tier: 'L' | 'H';
  levelNum: number;
  maxPictureSize: number;
  maxSamplesPerSec: number;
  maxBitrate: number;
}

// ITU-T H.265 Annex A levels covering Low and High tiers
const HEVC_LEVEL_SPECS: HevcLevelSpec[] = [
  { tier: 'L', levelNum: 93, maxPictureSize: 983040, maxSamplesPerSec: 33423360, maxBitrate: 10_000_000 }, // 3.1
  { tier: 'H', levelNum: 120, maxPictureSize: 2228224, maxSamplesPerSec: 66846720, maxBitrate: 30_000_000 }, // 4.0 H
  { tier: 'H', levelNum: 123, maxPictureSize: 2228224, maxSamplesPerSec: 133693440, maxBitrate: 50_000_000 }, // 4.1 H
  { tier: 'H', levelNum: 150, maxPictureSize: 8912896, maxSamplesPerSec: 267386880, maxBitrate: 100_000_000 }, // 5.0 H
  { tier: 'H', levelNum: 153, maxPictureSize: 8912896, maxSamplesPerSec: 534773760, maxBitrate: 160_000_000 }, // 5.1 H
  { tier: 'H', levelNum: 156, maxPictureSize: 8912896, maxSamplesPerSec: 1069547520, maxBitrate: 240_000_000 }, // 5.2 H
  { tier: 'H', levelNum: 180, maxPictureSize: 35651584, maxSamplesPerSec: 1069547520, maxBitrate: 240_000_000 }, // 6.0 H
  { tier: 'H', levelNum: 183, maxPictureSize: 35651584, maxSamplesPerSec: 2139095040, maxBitrate: 480_000_000 }, // 6.1 H
  { tier: 'H', levelNum: 186, maxPictureSize: 35651584, maxSamplesPerSec: 4278190080, maxBitrate: 800_000_000 }, // 6.2 H
];

function createAbortError(message = 'Операция отменена пользователем'): Error {
  const err = new Error(message);
  err.name = 'AbortError';
  return err;
}

function isWebKitBrowser(): boolean {
  if (typeof navigator === 'undefined') return false;
  return /AppleWebKit/i.test(navigator.userAgent) && !/Chrome|Chromium|Edg/i.test(navigator.userAgent);
}

function sanitizeIso639Dash2LanguageCode(code: string | null | undefined): string | undefined {
  if (typeof code === 'string' && /^[a-z]{3}$/.test(code)) {
    return code;
  }
  return undefined;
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

function getAvcCodecStringCandidates(
  width: number,
  height: number,
  bitrateBps: number,
  frameRate: number
): string[] {
  const totalMacroblocks = Math.ceil(width / 16) * Math.ceil(height / 16);
  const macroblocksPerSec = Math.ceil(totalMacroblocks * Math.max(frameRate, 1));

  const minLevelIndex = AVC_LEVEL_SPECS.findIndex(
    (spec) =>
      spec.maxMacroblocks >= totalMacroblocks &&
      spec.maxMacroblocksPerSec >= macroblocksPerSec &&
      spec.maxBitrate >= bitrateBps
  );

  const startIndex = minLevelIndex >= 0 ? minLevelIndex : AVC_LEVEL_SPECS.length - 1;
  const minLevelHex = AVC_LEVEL_SPECS[startIndex].levelHex;

  // Ordered candidate levels: exact matching minimum level first, then higher safety levels if a GPU driver prefers them
  const levelHexes: string[] = [minLevelHex];
  for (const extraIdx of [8, 9, 10, 11]) {
    if (extraIdx > startIndex) {
      levelHexes.push(AVC_LEVEL_SPECS[extraIdx].levelHex);
    }
  }

  const profilePrefixes = isWebKitBrowser()
    ? ['4240', '6400', '4d00'] // Safari prefers Constrained Baseline first, then High/Main
    : ['6400', '4d00', '4240']; // Chromium/Firefox prefer High Profile first, then Main/Baseline

  const result: string[] = [];
  for (const profile of profilePrefixes) {
    for (const levelHex of levelHexes) {
      result.push(`avc1.${profile}${levelHex}`);
    }
  }
  return result;
}

function getHevcCodecStringCandidates(
  width: number,
  height: number,
  bitrateBps: number,
  frameRate: number
): Array<string | undefined> {
  const pictureSize = width * height;
  const samplesPerSec = Math.ceil(pictureSize * Math.max(frameRate, 1));
  const minIdx = HEVC_LEVEL_SPECS.findIndex(
    (spec) =>
      spec.maxPictureSize >= pictureSize &&
      spec.maxSamplesPerSec >= samplesPerSec &&
      spec.maxBitrate >= bitrateBps
  );
  const startIndex = minIdx >= 0 ? minIdx : HEVC_LEVEL_SPECS.length - 1;
  const candidates: Array<string | undefined> = [];
  const primary = HEVC_LEVEL_SPECS[startIndex];
  candidates.push(`hvc1.1.6.${primary.tier}${primary.levelNum}.B0`);
  if (startIndex < HEVC_LEVEL_SPECS.length - 1) {
    const top = HEVC_LEVEL_SPECS[HEVC_LEVEL_SPECS.length - 1];
    candidates.push(`hvc1.1.6.${top.tier}${top.levelNum}.B0`);
  }
  candidates.push(undefined);
  return candidates;
}

interface SelectedVideoConfig {
  codec: VideoCodec;
  fullCodecString?: string;
  quality: Quality;
  configuredBitrate: number;
  bitrateMode: 'variable' | 'constant';
  hardwareAcceleration: 'prefer-hardware' | 'no-preference';
  encoderFramerate?: number;
}

async function trySelectConfigForParams(
  width: number,
  height: number,
  configuredBitrate: number,
  bitrateMode: 'variable' | 'constant',
  encoderFramerate: number | undefined,
  effectiveFpsForLevel: number,
  preferredHardwareOnly = false
): Promise<SelectedVideoConfig | null> {
  const safeBitrate = Math.max(1_000_000, Math.round(configuredBitrate));
  const quality = new Quality({ bitrate: safeBitrate, bitrateMode });

  const avcCodecs = getAvcCodecStringCandidates(width, height, safeBitrate, effectiveFpsForLevel);
  const hevcCodecs = getHevcCodecStringCandidates(width, height, safeBitrate, effectiveFpsForLevel);

  const candidates: Array<{
    codec: VideoCodec;
    fullCodecString?: string;
    hardwareAcceleration: 'prefer-hardware' | 'no-preference';
  }> = [];

  for (const fullCodecString of avcCodecs) {
    candidates.push({ codec: 'avc', fullCodecString, hardwareAcceleration: 'prefer-hardware' });
  }
  if (!preferredHardwareOnly) {
    for (const fullCodecString of avcCodecs) {
      candidates.push({ codec: 'avc', fullCodecString, hardwareAcceleration: 'no-preference' });
    }
  }
  for (const fullCodecString of hevcCodecs) {
    candidates.push({ codec: 'hevc', fullCodecString, hardwareAcceleration: 'prefer-hardware' });
  }
  if (!preferredHardwareOnly) {
    for (const fullCodecString of hevcCodecs) {
      candidates.push({ codec: 'hevc', fullCodecString, hardwareAcceleration: 'no-preference' });
    }
  }

  for (const candidate of candidates) {
    try {
      const supported = await canEncodeVideo(candidate.codec, {
        width,
        height,
        ...(encoderFramerate !== undefined ? { frameRate: encoderFramerate } : {}),
        quality,
        hardwareAcceleration: candidate.hardwareAcceleration,
        ...(candidate.fullCodecString ? { fullCodecString: candidate.fullCodecString } : {}),
      });
      if (supported) {
        return {
          codec: candidate.codec,
          fullCodecString: candidate.fullCodecString,
          quality,
          configuredBitrate: safeBitrate,
          bitrateMode,
          hardwareAcceleration: candidate.hardwareAcceleration,
          encoderFramerate,
        };
      }
    } catch {
      // Try next candidate
    }
  }

  return null;
}

async function selectVideoTranscodeConfig(
  width: number,
  height: number,
  targetBitrateBps: number,
  detectedFps: number
): Promise<SelectedVideoConfig | null> {
  const safeTargetBitrate = Math.max(30_000_000, Math.round(targetBitrateBps));

  // Deduplicated target bitrate tiers preserving high quality while handling strict encoder caps
  const bitrateTiers = Array.from(
    new Set([
      safeTargetBitrate,
      Math.min(safeTargetBitrate, 80_000_000),
      Math.min(safeTargetBitrate, 50_000_000),
      Math.min(safeTargetBitrate, 30_000_000),
      Math.min(safeTargetBitrate, 15_000_000),
    ])
  );

  // Ordered framerate steps: exact source FPS -> intermediate GPU-supported FPS (60/30) -> omitted (assumed 30 FPS)
  // Whenever encoderFramerate < detectedFps, bitrate is scaled proportionally so bits-per-frame stays exact!
  const framerateSteps: Array<{
    encoderFramerate: number | undefined;
    assumedFps: number;
  }> = [{ encoderFramerate: detectedFps, assumedFps: detectedFps }];

  if (detectedFps > 61) {
    framerateSteps.push({ encoderFramerate: 60, assumedFps: 60 });
  }
  if (detectedFps > 31) {
    framerateSteps.push({ encoderFramerate: 30, assumedFps: 30 });
  }
  framerateSteps.push({
    encoderFramerate: undefined,
    assumedFps: detectedFps > 30 ? 30 : detectedFps,
  });

  for (const step of framerateSteps) {
    const fpsRatio = step.assumedFps / Math.max(detectedFps, 1);
    for (const tierBitrate of bitrateTiers) {
      const scaledBitrate = Math.max(1_000_000, Math.round(tierBitrate * fpsRatio));
      const selected = await trySelectConfigForParams(
        width,
        height,
        scaledBitrate,
        'variable',
        step.encoderFramerate,
        step.assumedFps
      );
      if (selected) {
        return selected;
      }
    }
  }

  return null;
}

interface ProbeOutcome {
  ok: boolean;
  encodedBytes: number;
  encodedPackets: number;
  coveredSec: number;
  estimatedBitrateBps: number | null;
}

async function runEncoderSampleProbe(
  videoTrack: InputVideoTrack,
  targetFormat: 'MOV' | 'MP4',
  config: SelectedVideoConfig,
  needsRerender: boolean,
  bakeWidth: number,
  bakeHeight: number,
  detectedFps: number,
  durationSec: number,
  signal?: AbortSignal
): Promise<ProbeOutcome> {
  const probeSink = new VideoSampleSink(videoTrack, {
    hardwareAcceleration: config.hardwareAcceleration,
  });

  let encodedBytes = 0;
  let encodedPackets = 0;
  let firstPacketTs: number | null = null;
  let lastPacketEndTs = 0;

  const probeOutput = new Output({
    format: targetFormat === 'MOV' ? new MovOutputFormat() : new Mp4OutputFormat(),
    target: new NullTarget(),
  });

  const probeSource = new VideoSampleSource({
    codec: config.codec,
    ...(config.fullCodecString ? { fullCodecString: config.fullCodecString } : {}),
    quality: config.quality,
    hardwareAcceleration: config.hardwareAcceleration,
    keyFrameInterval: 2,
    sizeChangeBehavior: 'fill',
    onEncoderConfig: (encoderConfig) => {
      if (config.encoderFramerate !== undefined) {
        encoderConfig.framerate = config.encoderFramerate;
      }
    },
    onEncodedPacket: (packet) => {
      encodedBytes += packet.data.byteLength;
      encodedPackets++;
      if (firstPacketTs === null || packet.timestamp < firstPacketTs) {
        firstPacketTs = packet.timestamp;
      }
      const endTs = packet.timestamp + packet.duration;
      if (endTs > lastPacketEndTs) {
        lastPacketEndTs = endTs;
      }
    },
    ...(needsRerender
      ? {
          transform: {
            width: bakeWidth,
            height: bakeHeight,
            fit: 'fill',
            alpha: 'discard',
            force: true,
          },
        }
      : {}),
  });

  probeOutput.addVideoTrack(probeSource);

  try {
    await probeOutput.start();
    const firstTs = await videoTrack.getFirstTimestamp();
    // Stream up to ~0.55s (max 48 frames) one frame at a time so decoder buffers stay minimal
    const maxProbeFrames = durationSec >= 2 ? 48 : 1;
    const probeEndTs = firstTs + 0.65;
    let frameCount = 0;

    for await (const sample of probeSink.samples(firstTs, probeEndTs)) {
      try {
        if (signal?.aborted) {
          throw createAbortError();
        }
        await probeSource.add(sample);
        frameCount++;
        const covered = sample.timestamp + sample.duration - firstTs;
        if (frameCount >= maxProbeFrames || (frameCount >= 12 && covered >= 0.4)) {
          break;
        }
      } finally {
        sample.close();
      }
    }

    if (frameCount === 0) {
      const single = await probeSink.getSample(firstTs);
      if (single) {
        try {
          await probeSource.add(single);
        } finally {
          single.close();
        }
      }
    }

    probeSource.close();
    await probeOutput.finalize();

    const coveredFromPackets =
      firstPacketTs !== null && lastPacketEndTs > firstPacketTs
        ? lastPacketEndTs - firstPacketTs
        : 0;
    const coveredSec = Math.max(coveredFromPackets, encodedPackets / Math.max(detectedFps, 1));
    const estimatedBitrateBps =
      encodedPackets >= 8 && coveredSec >= 0.2 ? Math.round((encodedBytes * 8) / coveredSec) : null;

    return {
      ok: true,
      encodedBytes,
      encodedPackets,
      coveredSec,
      estimatedBitrateBps,
    };
  } catch (err: any) {
    if (signal?.aborted || err?.name === 'AbortError') {
      throw createAbortError();
    }
    try {
      probeSource.close();
    } catch {
      // ignore close errors
    }
    try {
      await probeOutput.cancel();
    } catch {
      // ignore cancel errors
    }
    return {
      ok: false,
      encodedBytes,
      encodedPackets,
      coveredSec: 0,
      estimatedBitrateBps: null,
    };
  }
}

interface SelectedAudioConfig {
  codec: AudioCodec;
  quality?: Quality;
  numberOfChannels?: number;
  sampleRate?: number;
}

async function selectAudioTranscodeConfig(
  origChannels: number,
  origSampleRate: number,
  requestedBitrateBps: number,
  supportedContainerAudioCodecs: AudioCodec[]
): Promise<SelectedAudioConfig | null> {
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

const MAX_TIMESTAMP_GAP_SEC = 1.0;

/**
 * Keeps concurrent video and audio sample pumps aligned in timestamp order so the muxer
 * never buffers excessive packets in RAM when processing multi-gigabyte videos.
 */
class TrackPacer {
  private maxTimestamps = new Map<string, number>();
  private waiters: Array<{ timestamp: number; resolve: () => void }> = [];

  declareTrack(trackId: string): void {
    this.maxTimestamps.set(trackId, -Infinity);
  }

  private computeMinAndResolve(): number {
    let minTs = Infinity;
    for (const ts of this.maxTimestamps.values()) {
      if (ts < minTs) {
        minTs = ts;
      }
    }
    for (let i = 0; i < this.waiters.length; i++) {
      const waiter = this.waiters[i];
      if (waiter.timestamp - minTs < MAX_TIMESTAMP_GAP_SEC) {
        waiter.resolve();
        this.waiters.splice(i, 1);
        i--;
      }
    }
    return minTs;
  }

  async sync(trackId: string, timestamp: number, shouldAbort: () => boolean): Promise<void> {
    if (shouldAbort()) return;
    const prev = this.maxTimestamps.get(trackId) ?? -Infinity;
    if (timestamp > prev) {
      this.maxTimestamps.set(trackId, timestamp);
    }
    const minTs = this.computeMinAndResolve();
    if (timestamp - minTs > MAX_TIMESTAMP_GAP_SEC && !shouldAbort()) {
      await new Promise<void>((resolve) => {
        this.waiters.push({ timestamp, resolve });
      });
    }
  }

  closeTrack(trackId: string): void {
    this.maxTimestamps.delete(trackId);
    this.computeMinAndResolve();
  }

  resolveAll(): void {
    for (const waiter of this.waiters) {
      waiter.resolve();
    }
    this.waiters.length = 0;
  }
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

  let output: Output | null = null;
  const activeSources: Array<{ close: () => void }> = [];
  const pacer = new TrackPacer();
  let abortedOrFailed = false;
  let diskStreamClosedOrAborted = false;
  let diskWritable: Awaited<ReturnType<DiskWritableFileHandle['createWritable']>> | null = null;

  const abortListener = () => {
    abortedOrFailed = true;
    pacer.resolveAll();
    for (const src of activeSources) {
      try {
        src.close();
      } catch {
        // ignore source close errors on abort
      }
    }
    if (output) {
      void output.cancel().catch(() => {});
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

    const allAudioTracks = await input.getAudioTracks();
    const audioTracks: InputAudioTrack[] = [];
    for (const track of allAudioTracks) {
      if (await track.canDecode()) {
        audioTracks.push(track);
      } else if (audioTracks.length === 0 && track === (await input.getPrimaryAudioTrack())) {
        throw new Error('WEBCODECS_FALLBACK_TO_FFMPEG');
      }
    }

    const codedWidth = await videoTrack.getCodedWidth();
    const codedHeight = await videoTrack.getCodedHeight();
    const squarePixelWidth = await videoTrack.getSquarePixelWidth();
    const squarePixelHeight = await videoTrack.getSquarePixelHeight();
    const displayWidth = await videoTrack.getDisplayWidth();
    const displayHeight = await videoTrack.getDisplayHeight();

    if (!codedWidth || !codedHeight || !displayWidth || !displayHeight) {
      throw new Error('WEBCODECS_FALLBACK_TO_FFMPEG');
    }

    const innateRotation = await videoTrack.getRotation();
    const innateFlip = await videoTrack.getFlip();
    const transformationMatrix = await videoTrack.getTransformationMatrix();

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
      // Keep default 30 FPS fallback if frame timestamps cannot be probed
    }

    const trackAvgBitrate = await videoTrack.getAverageBitrate();
    const fileBitrate = durationSec > 0 ? Math.round((file.size * 8) / durationSec) : 30_000_000;
    const targetVideoBitrate = Math.round(Math.max(trackAvgBitrate ?? 0, fileBitrate, 30_000_000));

    // Decide whether frames need canvas rerendering (odd coded dims or non-square pixels)
    let needsRerender =
      codedWidth % 2 === 1 ||
      codedHeight % 2 === 1 ||
      squarePixelWidth !== codedWidth ||
      squarePixelHeight !== codedHeight;

    const bakeWidth = displayWidth + (displayWidth % 2);
    const bakeHeight = displayHeight + (displayHeight % 2);

    const initialEncodeWidth = needsRerender ? bakeWidth : codedWidth;
    const initialEncodeHeight = needsRerender ? bakeHeight : codedHeight;

    let selectedVideo = await selectVideoTranscodeConfig(
      initialEncodeWidth,
      initialEncodeHeight,
      targetVideoBitrate,
      detectedFps
    );
    if (!selectedVideo) {
      throw new Error('WEBCODECS_FALLBACK_TO_FFMPEG');
    }

    // Pre-flight HDR / pixel-format compatibility + real encoder bitrate calibration (~0.5s sample)
    let activeEncodeWidth = initialEncodeWidth;
    let activeEncodeHeight = initialEncodeHeight;

    let probe = await runEncoderSampleProbe(
      videoTrack,
      targetFormat,
      selectedVideo,
      needsRerender,
      bakeWidth,
      bakeHeight,
      detectedFps,
      durationSec,
      signal
    );

    if (!probe.ok && !needsRerender) {
      needsRerender = true;
      activeEncodeWidth = bakeWidth;
      activeEncodeHeight = bakeHeight;
      if (bakeWidth !== initialEncodeWidth || bakeHeight !== initialEncodeHeight) {
        const reselected = await selectVideoTranscodeConfig(
          bakeWidth,
          bakeHeight,
          targetVideoBitrate,
          detectedFps
        );
        if (!reselected) {
          throw new Error('WEBCODECS_FALLBACK_TO_FFMPEG');
        }
        selectedVideo = reselected;
      }
      probe = await runEncoderSampleProbe(
        videoTrack,
        targetFormat,
        selectedVideo,
        true,
        bakeWidth,
        bakeHeight,
        detectedFps,
        durationSec,
        signal
      );
    }

    if (!probe.ok) {
      throw new Error('WEBCODECS_FALLBACK_TO_FFMPEG');
    }

    // If GPU encoder overshoots target bitrate by > 1.65x (for example ignoring high framerate in rate control),
    // proportionally calibrate configured bitrate and verify once on the short sample before writing to disk
    if (
      probe.estimatedBitrateBps !== null &&
      probe.estimatedBitrateBps > targetVideoBitrate * 1.65
    ) {
      const overshootRatio = probe.estimatedBitrateBps / targetVideoBitrate;
      const calibratedBitrate = Math.max(
        1_000_000,
        Math.round(selectedVideo.configuredBitrate / overshootRatio)
      );

      const calibratedCandidates: Array<{
        bitrate: number;
        bitrateMode: 'variable' | 'constant';
        encoderFramerate: number | undefined;
      }> = [
        {
          bitrate: calibratedBitrate,
          bitrateMode: 'variable',
          encoderFramerate: selectedVideo.encoderFramerate,
        },
        {
          bitrate: calibratedBitrate,
          bitrateMode: 'constant',
          encoderFramerate: selectedVideo.encoderFramerate,
        },
      ];

      if (selectedVideo.encoderFramerate !== undefined && selectedVideo.encoderFramerate > 30) {
        calibratedCandidates.push({
          bitrate: Math.max(1_000_000, Math.round(targetVideoBitrate * (30 / detectedFps))),
          bitrateMode: 'variable',
          encoderFramerate: 30,
        });
      }

      let bestConfig = selectedVideo;
      let bestBitrate = probe.estimatedBitrateBps;

      for (const cand of calibratedCandidates) {
        const candConfig = await trySelectConfigForParams(
          activeEncodeWidth,
          activeEncodeHeight,
          cand.bitrate,
          cand.bitrateMode,
          cand.encoderFramerate,
          cand.encoderFramerate ?? Math.min(detectedFps, 30)
        );
        if (!candConfig) continue;

        const candProbe = await runEncoderSampleProbe(
          videoTrack,
          targetFormat,
          candConfig,
          needsRerender,
          bakeWidth,
          bakeHeight,
          detectedFps,
          durationSec,
          signal
        );
        if (!candProbe.ok || candProbe.estimatedBitrateBps === null) continue;

        if (candProbe.estimatedBitrateBps < bestBitrate) {
          bestBitrate = candProbe.estimatedBitrateBps;
          bestConfig = candConfig;
        }
        if (candProbe.estimatedBitrateBps <= targetVideoBitrate * 1.55) {
          break;
        }
      }

      selectedVideo = bestConfig;
    }

    const outputFormat = targetFormat === 'MOV' ? new MovOutputFormat() : new Mp4OutputFormat();
    const supportedAudioCodecs = outputFormat.getSupportedAudioCodecs();

    const selectedAudioPlans: Array<{
      track: InputAudioTrack;
      config: SelectedAudioConfig;
      origChannels: number;
      origSampleRate: number;
    }> = [];

    for (const audioTrack of audioTracks) {
      const origChannels = await audioTrack.getNumberOfChannels();
      const origSampleRate = await audioTrack.getSampleRate();
      const requestedAudioBps = parseRequestedAudioBitrate(settings.audioBitrate);
      const selectedAudio = await selectAudioTranscodeConfig(
        origChannels,
        origSampleRate,
        requestedAudioBps,
        supportedAudioCodecs
      );
      if (!selectedAudio) {
        throw new Error('WEBCODECS_FALLBACK_TO_FFMPEG');
      }
      selectedAudioPlans.push({
        track: audioTrack,
        config: selectedAudio,
        origChannels,
        origSampleRate,
      });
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

    output = new Output({
      format: outputFormat,
      target: streamTarget ?? bufferTarget!,
    });

    const videoEncodingConfig: VideoEncodingConfig = {
      codec: selectedVideo.codec,
      ...(selectedVideo.fullCodecString ? { fullCodecString: selectedVideo.fullCodecString } : {}),
      quality: selectedVideo.quality,
      hardwareAcceleration: selectedVideo.hardwareAcceleration,
      keyFrameInterval: 2,
      sizeChangeBehavior: 'fill',
      onEncoderConfig: (config) => {
        if (selectedVideo!.encoderFramerate !== undefined) {
          config.framerate = selectedVideo!.encoderFramerate;
        }
      },
      ...(needsRerender
        ? {
            transform: {
              width: bakeWidth,
              height: bakeHeight,
              fit: 'fill',
              alpha: 'discard',
              force: true,
            },
          }
        : {}),
    };

    const videoSource = new VideoSampleSource(videoEncodingConfig);
    activeSources.push(videoSource);

    const videoLang = sanitizeIso639Dash2LanguageCode(await videoTrack.getLanguageCode());
    const videoName = (await videoTrack.getName()) ?? undefined;
    const videoDisposition = await videoTrack.getDisposition();

    output.addVideoTrack(videoSource, {
      languageCode: videoLang,
      name: videoName,
      disposition: videoDisposition,
      rotation: needsRerender ? 0 : innateRotation,
      flip: needsRerender ? false : innateFlip,
      ...(needsRerender || !transformationMatrix ? {} : { transformationMatrix }),
    });

    const audioPipelines: Array<{
      id: string;
      track: InputAudioTrack;
      source: AudioSampleSource;
    }> = [];

    for (let i = 0; i < selectedAudioPlans.length; i++) {
      const plan = selectedAudioPlans[i];
      const audioSource = new AudioSampleSource({
        codec: plan.config.codec,
        ...(plan.config.quality ? { quality: plan.config.quality } : {}),
        transform: {
          ...(plan.config.numberOfChannels && plan.config.numberOfChannels !== plan.origChannels
            ? { numberOfChannels: plan.config.numberOfChannels }
            : {}),
          ...(plan.config.sampleRate && plan.config.sampleRate !== plan.origSampleRate
            ? { sampleRate: plan.config.sampleRate }
            : {}),
        },
      });
      activeSources.push(audioSource);

      const audioLang = sanitizeIso639Dash2LanguageCode(await plan.track.getLanguageCode());
      const audioName = (await plan.track.getName()) ?? undefined;
      const audioDisposition = await plan.track.getDisposition();

      output.addAudioTrack(audioSource, {
        languageCode: audioLang,
        name: audioName,
        disposition: audioDisposition,
      });

      const id = `audio-${i}`;
      pacer.declareTrack(id);
      audioPipelines.push({ id, track: plan.track, source: audioSource });
    }

    const videoTrackId = 'video-0';
    pacer.declareTrack(videoTrackId);

    const startedAt = performance.now();
    let lastEmitAt = 0;
    const trackMaxProgressTs = new Map<string, number>();
    trackMaxProgressTs.set(videoTrackId, 0);
    for (const ap of audioPipelines) {
      trackMaxProgressTs.set(ap.id, 0);
    }

    const reportProgress = (trackId: string, endTimestamp: number) => {
      if (abortedOrFailed || signal?.aborted) return;
      const prev = trackMaxProgressTs.get(trackId) ?? 0;
      if (endTimestamp > prev) {
        trackMaxProgressTs.set(trackId, endTimestamp);
      }

      const minProcessedTime = Math.min(...trackMaxProgressTs.values());
      const progress = durationSec > 0 ? Math.min(1, Math.max(0, minProcessedTime / durationSec)) : 0;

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
        elapsedSec > 0.5 && minProcessedTime > 0
          ? ` (${(minProcessedTime / elapsedSec).toFixed(1)}x)`
          : '';
      const modeLabel =
        selectedVideo!.hardwareAcceleration === 'prefer-hardware'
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

    await output.start();

    const shouldStop = () => abortedOrFailed || Boolean(signal?.aborted);

    const videoPump = async () => {
      const sink = new VideoSampleSink(videoTrack, {
        hardwareAcceleration: selectedVideo!.hardwareAcceleration,
      });
      try {
        for await (const sample of sink.samples()) {
          try {
            if (shouldStop()) {
              break;
            }
            const endTs = sample.timestamp + sample.duration;
            reportProgress(videoTrackId, endTs);
            await videoSource.add(sample);
            await pacer.sync(videoTrackId, sample.timestamp, shouldStop);
          } finally {
            sample.close();
          }
        }
      } finally {
        try {
          videoSource.close();
        } catch {
          // ignore close errors
        }
        pacer.closeTrack(videoTrackId);
      }
    };

    const audioPumps = audioPipelines.map(async (pipeline) => {
      const sink = new AudioSampleSink(pipeline.track);
      try {
        for await (const sample of sink.samples()) {
          try {
            if (shouldStop()) {
              break;
            }
            const endTs = sample.timestamp + sample.duration;
            reportProgress(pipeline.id, endTs);
            await pipeline.source.add(sample);
            await pacer.sync(pipeline.id, sample.timestamp, shouldStop);
          } finally {
            sample.close();
          }
        }
      } finally {
        try {
          pipeline.source.close();
        } catch {
          // ignore close errors
        }
        pacer.closeTrack(pipeline.id);
      }
    });

    await Promise.all([videoPump(), ...audioPumps]);

    if (shouldStop()) {
      throw createAbortError();
    }

    await output.finalize();

    if (shouldStop()) {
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
    pacer.resolveAll();

    for (const src of activeSources) {
      try {
        src.close();
      } catch {
        // ignore close errors
      }
    }

    if (output && output.state !== 'finalized' && output.state !== 'canceled') {
      try {
        await output.cancel();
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
