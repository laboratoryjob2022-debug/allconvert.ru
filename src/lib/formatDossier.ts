import { ConversionCategory } from '../types/converter';

export interface FormatProfile {
  name: string;
  fullName: string;
  developer: string;
  year: string;
  definition: string;
  applications: string;
  technicalSpecs: {
    compression: string;
    bitDepthOrColor: string;
    sampleRateOrResolution: string;
    channelsOrAlpha: string;
    standards: string;
  };
  pros: string[];
  cons: string[];
}

export interface FormatComparisonFAQ {
  differenceQuestion: string;
  differenceAnswer: string;
  qualityLossQuestion: string;
  qualityLossAnswer: string;
  optimalSettingsQuestion: string;
  optimalSettingsAnswer: string;
  deviceCompatibilityQuestion: string;
  deviceCompatibilityAnswer: string;
  privacySecurityQuestion: string;
  privacySecurityAnswer: string;
}

export interface DetailedConversionDossier {
  fromProfile: FormatProfile;
  toProfile: FormatProfile;
  faqs: { q: string; a: string }[];
}

// Technical Knowledge Base for formats
const FORMAT_DATA: Record<string, Record<string, FormatProfile>> = {
  // Audio Formats
  WAV: {
    ru: {
      name: 'WAV',
      fullName: 'Waveform Audio File Format',
      developer: 'Microsoft & IBM',
      year: '1991',
      definition: 'Формат WAV (Waveform Audio File Format) — эталонный контейнер цифрового звука, разработанный корпорациями Microsoft и IBM в 1991 году для операционной системы Windows 3.1. Изначально он создавался для записи и точного воспроизведения несжатого импульсно-кодовой модуляции (LPCM) звука, идентичного по точности студийным мастер-лентам и Audio CD.',
      applications: 'Широко применяется в профессиональных звукозаписывающих студиях, цифровых звуковых рабочих станциях (DAW: Pro Tools, Ableton Live, Logic Pro, FL Studio), при производстве кинофильмов, озвучивании видеоигр и в государственных архивных фондах для долговременного хранения фонограмм.',
      technicalSpecs: {
        compression: 'Несжатый линейный PCM (Lossless) без потерь информации',
        bitDepthOrColor: '16-bit, 24-bit, 32-bit Float (плавающая точка)',
        sampleRateOrResolution: '44.1 kHz (CD-стандарт), 48 kHz, 96 kHz, 192 kHz Hi-Res',
        channelsOrAlpha: 'Моно, Стерео 2.0, Многоканальный объемный 5.1 и 7.1 Surround',
        standards: 'RIFF (Resource Interchange File Format), ITU-R BS.647',
      },
      pros: [
        'Безупречное студийное качество звука 1:1 без малейших артефактов сжатия',
        'Отсутствие задержек при декодировании в профессиональных редакторах',
        'Поддержка сверхвысокого динамического диапазона 32-bit Float',
        'Широкая поддержка всеми настольными операционными системами (Windows, macOS, Linux)',
      ],
      cons: [
        'Огромный размер файлов (1 минута стерео CD-качества занимает ~10.5 МБ)',
        'Непригоден для мобильного стриминга и отправки через мессенджеры',
        'Ограниченная и нестандартизированная поддержка ID3-тегов и обложек альбомов',
      ],
    },
    en: {
      name: 'WAV',
      fullName: 'Waveform Audio File Format',
      developer: 'Microsoft & IBM',
      year: '1991',
      definition: 'WAV (Waveform Audio File Format) is an uncompressed audio container format co-developed by Microsoft and IBM in 1991 for Windows 3.1. It was originally engineered to store raw linear pulse-code modulated (LPCM) audio, delivering bit-for-bit fidelity identical to mastering studio masters and Audio CD standards.',
      applications: 'Dominant across professional recording studios, digital audio workstations (DAWs such as Pro Tools, Logic Pro, Ableton Live), broadcast television, game audio development, and state sound archives for permanent preservation.',
      technicalSpecs: {
        compression: 'Uncompressed Linear PCM (Lossless, zero data discard)',
        bitDepthOrColor: '16-bit, 24-bit, 32-bit Floating Point',
        sampleRateOrResolution: '44.1 kHz, 48 kHz, 96 kHz, up to 192 kHz Hi-Res Audio',
        channelsOrAlpha: 'Mono, Stereo, 5.1 & 7.1 Multi-channel Surround',
        standards: 'RIFF (Resource Interchange File Format)',
      },
      pros: [
        'Flawless 1:1 studio acoustic fidelity with zero compression artifacts',
        'Zero CPU overhead during realtime multitrack editing',
        'Full support for 32-bit floating point high dynamic range recording',
        'Universal compatibility across all desktop production environments',
      ],
      cons: [
        'Massive file footprints (~10.5 MB per minute of 16-bit 44.1kHz stereo)',
        'Unsuitable for mobile cellular streaming or instant messaging transfer',
        'Inconsistent metadata tagging compared to modern containers',
      ],
    },
    zh: {
      name: 'WAV',
      fullName: '波形音频文件格式 (Waveform Audio File Format)',
      developer: '微软 (Microsoft) 与 IBM',
      year: '1991',
      definition: 'WAV 格式由微软和 IBM 于 1991 年联合开发，是 Windows 多媒体架构中的标准无损音频容器。它主要用于保存未经压缩的脉冲编码调制 (LPCM) 原始音频数据，音质与母带及 CD 唱片完全一致。',
      applications: '广泛用于专业录音棚、音乐制作编曲软件（Pro Tools、Logic Pro、Cubase）、影视后期制作、广播电台及国家级声像档案库。',
      technicalSpecs: {
        compression: '无压缩线性 PCM（无损音质，完全保留原始声学波形）',
        bitDepthOrColor: '16位、24位及 32位浮点 (Float)',
        sampleRateOrResolution: '44.1 kHz、48 kHz、96 kHz 至 192 kHz',
        channelsOrAlpha: '单声道、双声道立体声、5.1 及 7.1 环绕立体声',
        standards: 'RIFF 文件格式标准',
      },
      pros: [
        '录音室级别无损音质，完全没有算法压缩造成的细节失真',
        '编曲软件处理时几乎无解码延迟，性能表现卓越',
        '支持高动态范围 32 位浮点音频记录',
        '在主流电脑操作系统（Windows、macOS、Linux）中即点即播',
      ],
      cons: [
        '文件体积庞大（1 分钟 CD 品质音频占用约 10.5 MB 存储空间）',
        '不适合移动网络在线流媒体传输或即时通讯工具发送',
        '元数据标签（ID3 封面等）兼容性不如现代音频格式统一',
      ],
    },
    es: {
      name: 'WAV',
      fullName: 'Waveform Audio File Format',
      developer: 'Microsoft e IBM',
      year: '1991',
      definition: 'El formato WAV es un contenedor de audio digital sin comprimir desarrollado en 1991 por Microsoft e IBM. Fue concebido para almacenar audio PCM lineal con fidelidad exacta a la grabación original de estudio y estándares de Audio CD.',
      applications: 'Estudios profesionales de grabación musical, estaciones de trabajo de audio digital (DAWs), producción cinematográfica, videojuegos y archivística sonora de alta fidelidad.',
      technicalSpecs: {
        compression: 'PCM lineal sin comprimir (Lossless)',
        bitDepthOrColor: '16 bits, 24 bits, 32 bits en coma flotante',
        sampleRateOrResolution: '44.1 kHz, 48 kHz, 96 kHz hasta 192 kHz',
        channelsOrAlpha: 'Mono, Estéreo, 5.1 y 7.1 multicanal envolvente',
        standards: 'RIFF (Resource Interchange File Format)',
      },
      pros: [
        'Fidelidad acústica perfecta sin artefactos de compresión',
        'Cero latencia de decodificación en edición multipista',
        'Soporte completo de 32 bits flotantes',
        'Compatibilidad nativa universal en Windows y Mac',
      ],
      cons: [
        'Archivos extremadamente pesados (~10.5 MB por minuto)',
        'No apto para streaming móvil o mensajería rápida',
        'Soporte limitado de metadatos ID3',
      ],
    },
    de: {
      name: 'WAV',
      fullName: 'Waveform Audio File Format',
      developer: 'Microsoft & IBM',
      year: '1991',
      definition: 'WAV ist ein unkomprimiertes Audiocontainer-Format, das 1991 von Microsoft und IBM entwickelt wurde. Es speichert PCM-Audiodaten in Studioqualität ohne jegliche Kompressionsverluste.',
      applications: 'Tonstudios, Musikproduktion (DAWs wie Logic Pro, Cubase, Pro Tools), TV- und Film-Postproduktion sowie akustische Langzeitarchive.',
      technicalSpecs: {
        compression: 'Unkomprimiertes lineares PCM (Verlustfrei / Lossless)',
        bitDepthOrColor: '16-Bit, 24-Bit, 32-Bit Gleitkomma',
        sampleRateOrResolution: '44,1 kHz, 48 kHz, 96 kHz bis 192 kHz',
        channelsOrAlpha: 'Mono, Stereo, 5.1 & 7.1 Surround-Sound',
        standards: 'RIFF-Standard',
      },
      pros: [
        'Originalgetreue Master-Studioqualität ohne Klangverlust',
        'Sehr geringe CPU-Last beim Mehrspur-Schnitt',
        'Unterstützung für 32-Bit-Float-Aufnahmen',
        'Native Kompatibilität auf nahezu allen Betriebssystemen',
      ],
      cons: [
        'Sehr großer Speicherbedarf (~10,5 MB pro Minute Audio)',
        'Ungeeignet für mobiles Streaming oder schnelles Teilen',
        'Eingeschränkte Tagging- und Cover-Unterstützung',
      ],
    },
  },

  MP3: {
    ru: {
      name: 'MP3',
      fullName: 'MPEG-1 Audio Layer III',
      developer: 'Институт Фраунгофера (Fraunhofer IIS) & MPEG',
      year: '1993',
      definition: 'MP3 — революционный формат сжатия звука с потерями, разработанный немецким Институтом Фраунгофера под руководством Карла-Хайнца Бранденбурга. Основан на психоакустической модели человека: алгоритм отсекает частоты и звуковые нюансы, неслышимые человеческому уху при наличии более громких звуков (маскирование звука).',
      applications: 'Абсолютный стандарт цифровой музыки, подкастинга, радиовещания, автомобильных аудиосистем, портативных плееров и веб-платформ.',
      technicalSpecs: {
        compression: 'Психоакустическое сжатие с потерями (Lossy, субполосное кодирование)',
        bitDepthOrColor: '16-bit (эквивалентное восприятие)',
        sampleRateOrResolution: '32 kHz, 44.1 kHz, 48 kHz',
        channelsOrAlpha: 'Моно, Стерео (Joint Stereo / Dual Channel)',
        standards: 'ISO/IEC 11172-3 (MPEG-1 Audio) & ISO/IEC 13818-3',
      },
      pros: [
        'Уменьшение размера файла в 10–12 раз по сравнению с исходным WAV или CD',
        '100% совместимость со всеми существующими устройствами, плеерами и ОС в мире',
        'Полная поддержка метаданных ID3v2 (исполнитель, альбом, текст песни, обложка)',
        'Мгновенная загрузка и воспроизведение на слабых интернет-соединениях',
      ],
      cons: [
        'Сжатие с потерями: безвозвратное удаление микродеталей и высоких частот выше 16–20 кГц при битрейтах ниже 256 kbps',
        'Не подходит для профессионального мастеринга и многократного перекодирования',
      ],
    },
    en: {
      name: 'MP3',
      fullName: 'MPEG-1 Audio Layer III',
      developer: 'Fraunhofer Society & Moving Picture Experts Group (MPEG)',
      year: '1993',
      definition: 'MP3 is the foundational psychoacoustic lossy audio coding standard developed by Germany’s Fraunhofer IIS institute in 1993. It analyzes auditory masking to remove sonic components undetectable by human hearing, reducing data volume by roughly 90% without compromising perceived clarity.',
      applications: 'The universal global standard for digital music downloads, audiobooks, podcast distribution, in-car infotainment systems, smart TVs, and legacy hardware players.',
      technicalSpecs: {
        compression: 'Psychoacoustic lossy sub-band coding (Lossy)',
        bitDepthOrColor: '16-bit equivalent output',
        sampleRateOrResolution: '32 kHz, 44.1 kHz, 48 kHz',
        channelsOrAlpha: 'Mono, Stereo (Joint Stereo, Stereo)',
        standards: 'ISO/IEC 11172-3 Layer 3',
      },
      pros: [
        'Reduces file footprint by 10x to 12x compared to source WAV',
        'Universal playback support on virtually every digital gadget ever created',
        'Rich ID3v1/ID3v2 metadata integration including high-res album artwork',
        'Ultra-fast transfer over cellular networks and cloud storage services',
      ],
      cons: [
        'Lossy compression permanently discards subtle acoustic harmonics',
        'Degrades sound quality with repeated transcoding generations',
      ],
    },
    zh: {
      name: 'MP3',
      fullName: 'MPEG-1 音频层 III (MPEG-1 Audio Layer III)',
      developer: '德国弗劳恩霍夫应用研究促进协会 (Fraunhofer IIS) 与 MPEG',
      year: '1993',
      definition: 'MP3 是人类数字音乐史上最具影响力的有损音频压缩标准，由德国弗劳恩霍夫研究所于 1993 年发布。它利用人类心理声学掩蔽效应算法，舍弃人耳难以辨识的声音频段，在保持悦耳听感的同时将文件体积大幅缩减至原来的十分之一。',
      applications: '全球通用的音频标准，广泛用于流媒体播客、汽车音响、智能音箱、随身听、网页背景音乐及有声读物。',
      technicalSpecs: {
        compression: '心理声学有损压缩 (Lossy，子带滤波编码)',
        bitDepthOrColor: '16 位等效听觉解析度',
        sampleRateOrResolution: '32 kHz、44.1 kHz、48 kHz',
        channelsOrAlpha: '单声道、立体声（联合立体声 Joint Stereo）',
        standards: 'ISO/IEC 11172-3 国际标准',
      },
      pros: [
        '文件体积仅为 WAV 或原始 CD 音频的 1/10 至 1/12，极其节省存储空间',
        '拥有无可匹敌的绝对兼容性，全球 100% 的智能设备和老旧播放器均支持',
        '完美支持 ID3v2 标签体系，可封装专辑封面、歌手信息、歌词与流派',
        '适合移动网络快速传输与在线播放',
      ],
      cons: [
        '属于有损压缩，320 kbps 以下会不可逆地切除部分 16 kHz–20 kHz 高频细节',
        '不适合用于母带级后期混音工程与多次重复转码',
      ],
    },
    es: {
      name: 'MP3',
      fullName: 'MPEG-1 Audio Layer III',
      developer: 'Instituto Fraunhofer y MPEG',
      year: '1993',
      definition: 'MP3 es el estándar global de audio con pérdidas creado por el Instituto Fraunhofer en 1993. Emplea modelos psicoacústicos para eliminar frecuencias no audibles para el oído humano, reduciendo el peso de la pista hasta un 90%.',
      applications: 'Distribución de música digital, podcasts, audiolibros, reproductores de vehículos y plataformas web.',
      technicalSpecs: {
        compression: 'Compresión psicoacústica con pérdidas (Lossy)',
        bitDepthOrColor: '16 bits equivalente',
        sampleRateOrResolution: '32 kHz, 44.1 kHz, 48 kHz',
        channelsOrAlpha: 'Mono, Estéreo (Joint Stereo)',
        standards: 'ISO/IEC 11172-3',
      },
      pros: [
        'Reducción de tamaño de 10 a 12 veces frente al audio original',
        'Compatibilidad absoluta en el 100% de dispositivos y reproductores',
        'Soporte completo de metadatos ID3v2 con carátula del álbum',
        'Transmisión rápida y bajo consumo de ancho de banda',
      ],
      cons: [
        'Pérdida irreversible de información armónica sutil',
        'No apto para masterización musical profesional',
      ],
    },
    de: {
      name: 'MP3',
      fullName: 'MPEG-1 Audio Layer III',
      developer: 'Fraunhofer IIS & MPEG',
      year: '1993',
      definition: 'MP3 ist das weltweit bekannteste verlustbehaftete Audiokompressionsformat, entwickelt 1993 vom deutschen Fraunhofer-Institut. Es nutzt psychoakustische Maskierungseffekte, um unhörbare Klangbestandteile zu entfernen und Dateigrößen um ca. 90% zu senken.',
      applications: 'Digitaler Musikvertrieb, Podcasts, Hörbücher, Streaming, Autoradios und tragbare Medienabspielgeräte.',
      technicalSpecs: {
        compression: 'Psychoakustische verlustbehaftete Kompression (Lossy)',
        bitDepthOrColor: '16-Bit-Äquivalent',
        sampleRateOrResolution: '32 kHz, 44,1 kHz, 48 kHz',
        channelsOrAlpha: 'Mono, Stereo (Joint Stereo)',
        standards: 'ISO/IEC 11172-3',
      },
      pros: [
        'Spart bis zu 90% Speicherplatz gegenüber WAV und Audio-CD',
        '100% universelle Kompatibilität auf allen existierenden Abspielgeräten',
        'Volle Unterstützung für ID3-Tags inklusive Albencovern',
        'Schneller Download und reibungsloses Streaming',
      ],
      cons: [
        'Verlustbehaftet: feine Obertöne oberhalb von 16–20 kHz werden verworfen',
        'Ungeeignet für mehrfache Zwischenkomprimierung im Mastering',
      ],
    },
  },

  // Image Formats
  HEIC: {
    ru: {
      name: 'HEIC',
      fullName: 'High Efficiency Image Container (HEIF / HEIC)',
      developer: 'MPEG (Moving Picture Experts Group) & Apple',
      year: '2015 (стандарт) / 2017 (внедрение Apple в iOS 11)',
      definition: 'Формат HEIC (High Efficiency Image Container) — высокоэффективный контейнер растровых изображений, разработанный экспертной группой MPEG на базе алгоритмов видеокодека HEVC (H.265). В 2017 году компания Apple сделала его форматом по умолчанию для камер iPhone и iPad в iOS 11. HEIC обеспечивает сжатие в 2 раза эффективнее устаревшего JPEG при превосходной резкости и естественной цветопередаче.',
      applications: 'Смартфоны Apple iPhone и iPad (начиная с iOS 11), смартфоны на Android 10+, портретная фотосъемка с эффектом глубины резкости, хранение "Живых фото" (Live Photos) и серийной съемки.',
      technicalSpecs: {
        compression: 'Высокоэффективное сжатие HEVC (H.265) intra-frame (Lossy и Lossless)',
        bitDepthOrColor: 'До 16-bit цвета (поддержка Wide Color Gamut Display P3 и HDR)',
        sampleRateOrResolution: 'До 8192×4320 пикселей, сетки изображений (Image Grid)',
        channelsOrAlpha: 'RGB + 16-битный альфа-канал, карты глубины (Depth Map), серии кадров',
        standards: 'ISO/IEC 23008-12 (MPEG-H Part 12 / HEIF)',
      },
      pros: [
        'Занимает вдвое меньше места, чем классический JPEG при лучшей четкости',
        'Встроенное сохранение карт глубины резкости (Depth Map) для настройки портретов',
        'Поддержка 16-битной глубины цвета и расширенного динамического диапазона HDR',
        'Хранение серий кадров (Burst) и видеофрагментов (Live Photos) в одном файле',
      ],
      cons: [
        'Проблемы совместимости с Windows (требуются дополнительные платные кодеки)',
        'Многие сайты, маркетплейсы и старые графические редакторы не принимают файлы .heic',
      ],
    },
    en: {
      name: 'HEIC',
      fullName: 'High Efficiency Image Container (HEIF / HEIC)',
      developer: 'MPEG (Moving Picture Experts Group) & Apple adoption',
      year: '2015 (Standard) / 2017 (Apple iOS 11 default)',
      definition: 'HEIC (High Efficiency Image Container) is the modern raster image container developed by MPEG using HEVC (H.265) intra-frame compression. Adopted by Apple in 2017 as the default photo standard for iPhone and iPad, HEIC cuts file size by ~50% compared to legacy JPEG while delivering richer dynamic range and sharper detail.',
      applications: 'Apple iPhone and iPad camera photos, modern Android 10+ devices, mobile portrait photography with depth mapping, Apple Live Photos, and burst sequences.',
      technicalSpecs: {
        compression: 'High Efficiency Video Coding (HEVC / H.265) intra-frame (Lossy & Lossless)',
        bitDepthOrColor: 'Up to 16-bit color depth with Display P3 wide gamut and HDR support',
        sampleRateOrResolution: 'Up to 8192×4320 pixels, tiled image grids, and arbitrary resolutions',
        channelsOrAlpha: 'RGB + 16-bit Alpha transparency, embedded Depth Maps, and burst frames',
        standards: 'ISO/IEC 23008-12 (MPEG-H Part 12 / HEIF standard)',
      },
      pros: [
        'Reduces storage footprint by ~50% versus traditional JPEG at superior clarity',
        'Preserves portrait mode depth maps for post-capture bokeh adjustment',
        'True 16-bit deep color support preventing posterization and banding',
        'Encapsulates multi-image bursts and Live Photos in a single file',
      ],
      cons: [
        'Requires manual HEVC codec installation to open natively on Windows',
        'Legacy image viewers, marketplaces, and older photo editors reject .heic',
      ],
    },
    zh: {
      name: 'HEIC',
      fullName: '高效率图像容器 (High Efficiency Image Container - HEIF / HEIC)',
      developer: 'MPEG 国际标准化组织与苹果公司 (Apple)',
      year: '2015年 (国际标准制定) / 2017年 (苹果 iOS 11 默认采用)',
      definition: 'HEIC 是由 MPEG 组织基于 HEVC (H.265) 视频编码技术制定的下一代图像容器。2017 年苹果公司在 iOS 11 中将其确立为 iPhone 和 iPad 相机的默认拍照格式。其核心优势在于：在画质完全媲美甚至超越 JPEG 的前提下，文件体积缩减约 50%，并完整保存景深数据与实况照片。',
      applications: '苹果 iPhone / iPad 全系智能设备拍照、现代 Android 10+ 手机、人像虚化景深拍摄、苹果 Live Photos 实况照片及连拍归档。',
      technicalSpecs: {
        compression: 'HEVC (H.265) 帧内高效率编码压缩（支持高品质有损与无损编码）',
        bitDepthOrColor: '最高支持 16 位色彩深度，完整覆盖 Display P3 广色域与高动态范围 HDR',
        sampleRateOrResolution: '最高支持 8192×4320 像素及任意瓦片式拼接高分辨率',
        channelsOrAlpha: 'RGB 色彩通道 + 16 位 Alpha 透明通道，内嵌 Depth Map 景深图与连拍序列',
        standards: 'ISO/IEC 23008-12 (MPEG-H 第 12 部分) 国际工业标准',
      },
      pros: [
        '文件体积仅为传统 JPEG 的一半，为手机和云存储节省海量空间',
        '完整保存人像模式的深度信息 (Depth Map)，支持后期重新调节虚化光圈',
        '原生支持高达 16 位的色彩深度，天空与光影渐变过渡极度丝滑细腻',
        '单文件即可同时封装连拍照片组、音频与 Live Photos 动态视频微片段',
      ],
      cons: [
        'Windows 10/11 系统原生无法直接预览，需在应用商店单独安装 HEVC 解码扩展',
        '大量电商上传表单、办公软件及老版设计软件不识别 .heic 格式',
      ],
    },
    es: {
      name: 'HEIC',
      fullName: 'High Efficiency Image Container (HEIF / HEIC)',
      developer: 'MPEG (Moving Picture Experts Group) y adopción de Apple',
      year: '2015 (Estándar ISO) / 2017 (Apple iOS 11)',
      definition: 'HEIC es el contenedor de imágenes de alta eficiencia creado por el grupo MPEG utilizando la compresión del códec HEVC (H.265). Adoptado por Apple en 2017 para iOS 11, reduce el peso de las fotos al 50% frente a JPEG conservando una nitidez superior, soporte HDR y mapas de profundidad.',
      applications: 'Cámaras de iPhone y iPad, dispositivos Android modernos, fotografía de retrato con bokeh, Live Photos y capturas en ráfaga.',
      technicalSpecs: {
        compression: 'Compresión de vídeo de alta eficiencia HEVC (H.265) intra-frame (Lossy y Lossless)',
        bitDepthOrColor: 'Hasta 16 bits de color con soporte Display P3 y HDR de alto rango dinámico',
        sampleRateOrResolution: 'Hasta 8192×4320 píxeles y resoluciones arbitrarias',
        channelsOrAlpha: 'RGB + canal alfa de transparencia de 16 bits, mapa de profundidad integrado',
        standards: 'ISO/IEC 23008-12 (MPEG-H Parte 12 / HEIF)',
      },
      pros: [
        'Ahorra un 50% de espacio en memoria respecto a fotos JPEG',
        'Guarda mapas de profundidad para ajustar el enfoque en retratos',
        'Soporta color profundo de hasta 16 bits sin bandas cromáticas',
        'Guarda Live Photos y ráfagas en un solo archivo',
      ],
      cons: [
        'Windows requiere códecs adicionales de pago para abrir archivos .heic',
        'Muchas páginas web y programas antiguos no aceptan el formato',
      ],
    },
    de: {
      name: 'HEIC',
      fullName: 'High Efficiency Image Container (HEIF / HEIC)',
      developer: 'MPEG (Moving Picture Experts Group) & Apple',
      year: '2015 (ISO-Standard) / 2017 (Apple iOS 11)',
      definition: 'HEIC ist das moderne Bildformat der MPEG-Gruppe basierend auf dem HEVC-Videocodec (H.265). 2017 führte Apple HEIC als Standard-Fotoformat in iOS 11 ein. Es halbiert den Speicherbedarf gegenüber JPEG bei gleichzeitig höherer Schärfe, 16-Bit Farbtiefe und Unterstützung für Tiefenkarten.',
      applications: 'Apple iPhone & iPad Kameras (ab iOS 11), Android 10+ Smartphones, Porträtfotografie mit Tiefenunschärfe, Live Photos und Serienaufnahmen.',
      technicalSpecs: {
        compression: 'Hocheffiziente HEVC (H.265) Intra-Frame-Kompression (Lossy & Lossless)',
        bitDepthOrColor: 'Bis zu 16-Bit Farbtiefe mit Display P3 Farbraum und HDR-Unterstützung',
        sampleRateOrResolution: 'Bis zu 8192×4320 Pixel und Kachelraster-Verbund',
        channelsOrAlpha: 'RGB + 16-Bit Alphakanal, integrierte Tiefenkarten (Depth Map)',
        standards: 'ISO/IEC 23008-12 (HEIF-Standard)',
      },
      pros: [
        'Ca. 50% geringerer Speicherbedarf als JPEG bei gleicher oder besserer Bildschärfe',
        'Speichert Tiefeninformationen für nachträgliche Schärfentiefe-Anpassungen',
        'Unterstützt 16-Bit Farbtiefe gegen Farbabstufungen bei Himmelsverläufen',
        'Bündelt Bildserien und Live Photos in einer einzelnen Datei',
      ],
      cons: [
        'Erfordert unter Windows oft zusätzliche HEVC-Erweiterungen',
        'Wird von vielen klassischen Fotobearbeitungsprogrammen und Webformularen nicht unterstützt',
      ],
    },
  },

  AVIF: {

    ru: {
      name: 'AVIF',
      fullName: 'AV1 Image File Format',
      developer: 'Alliance for Open Media (AOMedia)',
      year: '2019',
      definition: 'AVIF — передовой открытый формат сжатия изображений нового поколения, созданный консорциумом AOMedia (включающим Google, Apple, Microsoft, Mozilla, Netflix и Amazon). Он упаковывает сжатые кадры видеокодека AV1 в контейнер HEIF (ISO/IEC 23000-12), обеспечивая сжатие в 2–3 раза эффективнее устаревшего JPEG при феноменальной визуальной резкости.',
      applications: 'Высоконагруженные современные веб-сайты, CDN-сети доставки контента, онлайн-кинотеатры (Netflix) для постеров, прогрессивные веб-приложения.',
      technicalSpecs: {
        compression: 'Lossy и Lossless (на базе видеокодека AV1 intra-frame)',
        bitDepthOrColor: '8-bit, 10-bit и 12-bit с полной поддержкой Wide Color Gamut (HDR, Rec.2020)',
        sampleRateOrResolution: 'До 65536×65536 пикселей, субдискретизация 4:2:0, 4:2:2, 4:4:4',
        channelsOrAlpha: 'RGB + полноценный 8/10/12-битный Альфа-канал прозрачности',
        standards: 'ISO/IEC 23000-12 (HEIF) + AOMedia AVIF v1.0',
      },
      pros: [
        'Сжатие на 50% лучше JPEG и на 20% лучше WebP при одинаковом визуальном качестве',
        'Поддержка честного 10- и 12-битного HDR и расширенного цветового охвата',
        'Поддержка прозрачности (Alpha) и покадровой анимации в одном формате',
        'Открытый бесплатный стандарт без лицензионных отчислений (Royalty-free)',
      ],
      cons: [
        'Низкая совместимость со старыми ОС (Windows 7/8, старые сборки macOS)',
        'Графические редакторы (старые версии Photoshop, Corel, просмотрщики) не открывают .avif',
        'Требует больше вычислительной мощности процессора при декодировании',
      ],
    },
    en: {
      name: 'AVIF',
      fullName: 'AV1 Image File Format',
      developer: 'Alliance for Open Media (Google, Apple, Microsoft, Netflix, Mozilla)',
      year: '2019',
      definition: 'AVIF (AV1 Image File Format) is the bleeding-edge open image format developed by the Alliance for Open Media in 2019. Utilizing intra-frame compression from the AV1 video codec packaged in a HEIF container, it achieves compression efficiency up to 50% superior to legacy JPEG while rendering pristine high-dynamic-range details.',
      applications: 'Modern ultra-fast responsive websites, global Content Delivery Networks (CDNs), high-traffic streaming services (Netflix thumbnails), and progressive web apps.',
      technicalSpecs: {
        compression: 'Advanced Lossy and Lossless (AV1 intra-frame coding)',
        bitDepthOrColor: '8-bit, 10-bit, and 12-bit High Dynamic Range (HDR, BT.2020)',
        sampleRateOrResolution: 'Up to 65536×65536 pixels, Chroma subsampling 4:2:0, 4:2:2, 4:4:4',
        channelsOrAlpha: 'RGB color channels + dedicated Alpha transparency channel',
        standards: 'ISO/IEC 23000-12 (HEIF container) + AOMedia specification',
      },
      pros: [
        'Reduces image file weight by ~50% versus JPEG and ~20% versus WebP',
        'Full support for genuine 10-bit and 12-bit HDR wide color gamuts',
        'Flawless alpha transparency combined with animated sequence capability',
        'Royalty-free and backed by the world’s leading technology giants',
      ],
      cons: [
        'Incompatible with older operating systems (Windows 7/8, legacy macOS)',
        'Desktop offline image viewers and pre-2022 image editors cannot open .avif directly',
        'Higher CPU decoding overhead during image decompression',
      ],
    },
    zh: {
      name: 'AVIF',
      fullName: 'AV1 图像文件格式 (AV1 Image File Format)',
      developer: '开放媒体联盟 (Alliance for Open Media - 谷歌、苹果、微软、Netflix等)',
      year: '2019',
      definition: 'AVIF 是由开放媒体联盟 (AOMedia) 于 2019 年推出的下一代开源图像压缩格式。它将先进的 AV1 视频编码帧技术封装进 HEIF 容器中，在保持极其清晰锐利画质的同时，压缩效率比传统 JPEG 提升近 50%，比 WebP 提升约 20%。',
      applications: '现代高性能网站、全球内容分发网络 (CDN)、Netflix 等大型视频平台的预览海报，以及现代移动应用。',
      technicalSpecs: {
        compression: '先进有损与无损压缩（基于 AV1 关键帧编码）',
        bitDepthOrColor: '8位、10位和 12位高动态范围 HDR (BT.2020 广色域)',
        sampleRateOrResolution: '最高支持 65536×65536 像素，色彩抽样 4:2:0、4:2:2、4:4:4',
        channelsOrAlpha: 'RGB 颜色通道 + 独立 Alpha 透明度通道',
        standards: 'ISO/IEC 23000-12 HEIF 容器与 AOMedia 规范',
      },
      pros: [
        '在同等画质下比传统 JPEG 节省约 50% 流量，大幅加快网页加载',
        '支持原生 10 位和 12 位 HDR，色彩过渡更加平滑细腻无断层',
        '完美支持透明通道 (Alpha) 以及多帧动图序列',
        '完全开源免版税 (Royalty-free)，受全球主流科技巨头全力支持',
      ],
      cons: [
        '在 Windows 7/8 及老旧 macOS 系统上缺乏原生预览支持',
        '老版本 Photoshop、CorelDRAW 及第三方看图软件无法直接打开 .avif 文件',
        '解码计算量较大，需要略多的设备 CPU 资源',
      ],
    },
    es: {
      name: 'AVIF',
      fullName: 'AV1 Image File Format',
      developer: 'Alliance for Open Media (AOMedia)',
      year: '2019',
      definition: 'AVIF es el formato de imagen de última generación desarrollado en 2019 por la Alliance for Open Media. Emplea la compresión del códec de vídeo AV1 en un contenedor HEIF, logrando un ahorro de tamaño del 50% frente a JPEG con una nitidez visual asombrosa.',
      applications: 'Sitios web modernos de alta velocidad, CDNs, plataformas de streaming como Netflix y aplicaciones móviles.',
      technicalSpecs: {
        compression: 'Con pérdidas y sin pérdidas de última generación (AV1)',
        bitDepthOrColor: '8, 10 y 12 bits con soporte HDR completo (Rec. 2020)',
        sampleRateOrResolution: 'Hasta 65536×65536 píxeles, submuestreo 4:4:4, 4:2:2, 4:2:0',
        channelsOrAlpha: 'RGB con canal alfa de transparencia dedicado',
        standards: 'ISO/IEC 23000-12 + AOMedia AVIF v1.0',
      },
      pros: [
        'Hasta un 50% más ligero que JPEG y un 20% más que WebP',
        'Soporte completo de HDR en 10 y 12 bits sin bandas de color',
        'Soporta transparencia y animación en un único archivo',
        'Estándar abierto y libre de regalías',
      ],
      cons: [
        'Incompatible con sistemas operativos antiguos como Windows 7/8',
        'Visores de imágenes antiguos y editores como Photoshop viejo no lo abren',
        'Mayor consumo de CPU durante la decodificación',
      ],
    },
    de: {
      name: 'AVIF',
      fullName: 'AV1 Image File Format',
      developer: 'Alliance for Open Media (AOMedia)',
      year: '2019',
      definition: 'AVIF ist das moderne Bildformat der nächsten Generation, entwickelt 2019 von der Alliance for Open Media. Es nutzt AV1-Videocodec-Kompression im HEIF-Container und ist bis zu 50% kompakter als JPEG bei überragender Bildschärfe.',
      applications: 'Moderne Webseiten, Content Delivery Networks (CDNs), Streaming-Dienste wie Netflix und fortschrittliche Web-Apps.',
      technicalSpecs: {
        compression: 'Modernste verlustbehaftete und verlustfreie Kompression (AV1)',
        bitDepthOrColor: '8-, 10- und 12-Bit High Dynamic Range (HDR, Rec. 2020)',
        sampleRateOrResolution: 'Bis zu 65536×65536 Pixel, 4:2:0, 4:2:2, 4:4:4 Farbunterabtastung',
        channelsOrAlpha: 'RGB-Farbkanäle + separater Alpha-Transparenzkanal',
        standards: 'ISO/IEC 23000-12 HEIF-Container + AOMedia',
      },
      pros: [
        'Spart ca. 50% Dateigröße gegenüber JPEG bei gleicher Bildqualität',
        'Echte 10- und 12-Bit HDR-Unterstützung für feinste Farbverläufe',
        'Transparenz- und Animationsunterstützung in einem Format',
        'Open-Source und lizenzgebührenfrei',
      ],
      cons: [
        'Fehlende Unterstützung auf älteren Betriebssystemen (Windows 7/8)',
        'Ältere Bildbearbeitungsprogramme (wie ältere Photoshop-Versionen) öffnen .avif nicht',
        'Höhere Prozessorlast beim Dekodieren',
      ],
    },
  },

  JPG: {
    ru: {
      name: 'JPG / JPEG',
      fullName: 'Joint Photographic Experts Group',
      developer: 'Joint Photographic Experts Group (ISO/IEC JTC 1)',
      year: '1992',
      definition: 'Формат JPG (JPEG) — общемировой стандарт цифровой фотографии, принятый в 1992 году организацией ISO/IEC. Он использует алгоритм дискретного косинусного преобразования (DCT) со сжатием с потерями, оптимально подобранный под физиологию человеческого зрения: глаз более чувствителен к яркости, чем к тонким изменениям цвета.',
      applications: 'Цифровые фотоаппараты, смартфоны, социальные сети, маркетплейсы, печать фотографий, электронные письма и веб-галереи.',
      technicalSpecs: {
        compression: 'Сжатие с потерями на базе дискретного косинусного преобразования (DCT)',
        bitDepthOrColor: '24-bit TrueColor (8 бит на канал: 16.7 млн цветов) или 8-bit Grayscale',
        sampleRateOrResolution: 'Цветовая субдискретизация YCbCr 4:4:4, 4:2:2, 4:2:0',
        channelsOrAlpha: 'Только непрозрачный RGB (Альфа-канал прозрачности ОТСУТСТВУЕТ)',
        standards: 'ISO/IEC 10918-1 / ITU-T T.81',
      },
      pros: [
        '100% универсальная совместимость со всеми ОС, программами и принтерами в мире',
        'Малый вес файла по сравнению с исходными несжатыми снимками RAW или BMP',
        'Широкая поддержка метаданных EXIF (параметры съемки, геолокация, дата)',
        'Быстрое аппаратное декодирование на любом смартфоне или процессоре',
      ],
      cons: [
        'Полное отсутствие поддержки прозрачности (прозрачные зоны станут белыми)',
        'Появление блочных артефактов ("квадратиков") вокруг текста и контрастных линий',
        'Накопление искажений при многократном повторном сохранении',
      ],
    },
    en: {
      name: 'JPG / JPEG',
      fullName: 'Joint Photographic Experts Group',
      developer: 'Joint Photographic Experts Group (ISO/IEC JTC 1)',
      year: '1992',
      definition: 'JPEG (Joint Photographic Experts Group) is the definitive global standard for digital photography, established in 1992 by ISO/IEC. Utilizing discrete cosine transform (DCT) lossy compression, it exploits human perceptual thresholds by discarding fine color chrominance data while retaining luminance sharpness.',
      applications: 'Digital cameras, mobile phones, social media platforms, e-commerce marketplaces, commercial photo printing, email attachments, and web publishing.',
      technicalSpecs: {
        compression: 'Discrete Cosine Transform (DCT) lossy compression',
        bitDepthOrColor: '24-bit TrueColor (8 bits per channel: 16.7 million colors) & 8-bit Grayscale',
        sampleRateOrResolution: 'YCbCr Chroma Subsampling 4:4:4, 4:2:2, 4:2:0',
        channelsOrAlpha: 'Opaque RGB only (Alpha transparency NOT supported)',
        standards: 'ISO/IEC 10918-1 / ITU-T T.81',
      },
      pros: [
        'Flawless 100% universal compatibility across every hardware device and software on Earth',
        'Compact file footprint ideal for rapid web transfer and sharing',
        'Comprehensive EXIF metadata preservation (camera settings, GPS, timestamp)',
        'Instant hardware-accelerated decoding on modern mobile chipsets',
      ],
      cons: [
        'Zero support for transparency (transparent pixels render as solid white)',
        'Blocky artifacts occur around sharp text, line art, and high-contrast edges',
        'Generational degradation occurs upon successive re-saving cycles',
      ],
    },
    zh: {
      name: 'JPG / JPEG',
      fullName: '联合图像专家小组 (Joint Photographic Experts Group)',
      developer: 'ISO/IEC 联合技术委员会',
      year: '1992',
      definition: 'JPEG 是全球数码摄影与互联网影像的基础通用标准，于 1992 年由 ISO/IEC 确立。它采用离散余弦变换 (DCT) 有损压缩算法，利用人眼对亮度敏感而对色度相对迟钝的生理视觉特性，实现了惊人的图像瘦身。',
      applications: '智能手机拍照、数码相机单反、社交媒体、电商平台商品图、照片打印与网页相册。',
      technicalSpecs: {
        compression: '离散余弦变换 (DCT) 有损压缩',
        bitDepthOrColor: '24 位真彩色 TrueColor (每通道 8 位，1670 万种色彩) 与 8 位灰度',
        sampleRateOrResolution: 'YCbCr 色彩抽样 4:4:4、4:2:2、4:2:0',
        channelsOrAlpha: '仅支持实心 RGB（完全不支持 Alpha 透明度）',
        standards: 'ISO/IEC 10918-1 / ITU-T T.81 国际标准',
      },
      pros: [
        '全球无可撼动的绝对兼容性，任何操作系统、老旧手机与打印机均能秒开',
        '相比原始无损 RAW 或 BMP 文件大幅节省存储容量',
        '完整支持 EXIF 相机拍摄参数、GPS 定位与拍摄日期元数据',
        '在所有现代处理器和移动端芯片上均具备硬件加速即时解码能力',
      ],
      cons: [
        '不支持任何透明背景（图片中的透明区域将自动填充为实心白色）',
        '对文字边缘、插画线条等高对比边缘容易产生马赛克网格伪影',
        '多次重复编辑保存会导致图像画质逐代累积劣化',
      ],
    },
    es: {
      name: 'JPG / JPEG',
      fullName: 'Joint Photographic Experts Group',
      developer: 'ISO/IEC JTC 1',
      year: '1992',
      definition: 'JPEG es el estándar fotográfico más extendido del mundo, fundado en 1992. Utiliza compresión por transformada de coseno discreta (DCT) para comprimir fotos reduciendo crominancia sin sacrificar el detalle que percibe el ojo.',
      applications: 'Cámaras fotográficas, teléfonos móviles, redes sociales, tiendas online, impresión y adjuntos de correo.',
      technicalSpecs: {
        compression: 'Transformada de coseno discreta con pérdidas (Lossy DCT)',
        bitDepthOrColor: '24 bits TrueColor (16,7 millones de colores) y escala de grises',
        sampleRateOrResolution: 'Submuestreo YCbCr 4:4:4, 4:2:2, 4:2:0',
        channelsOrAlpha: 'Solo RGB opaco (Sin canal alfa de transparencia)',
        standards: 'ISO/IEC 10918-1',
      },
      pros: [
        'Compatibilidad universal garantizada en el 100% de dispositivos y apps',
        'Excelente relación entre tamaño de archivo y calidad visual',
        'Soporte completo de metadatos fotográficos EXIF',
        'Apertura ultra rápida con aceleración por hardware',
      ],
      cons: [
        'No admite transparencia (las zonas transparentes se rellenan en blanco)',
        'Genera artefactos en bordes definidos y textos nítidos',
        'Pérdida de calidad acumulativa al guardar repetidas veces',
      ],
    },
    de: {
      name: 'JPG / JPEG',
      fullName: 'Joint Photographic Experts Group',
      developer: 'ISO/IEC JTC 1',
      year: '1992',
      definition: 'JPEG ist der universelle weltweite Standard für digitale Fotografie, standardisiert 1992 von ISO/IEC. Es nutzt diskrete Kosinustransformation (DCT) zur Komprimierung von Echtfarbenbildern.',
      applications: 'Digitalkameras, Smartphones, soziale Netzwerke, Webshops, Fotodruck und Bildversand.',
      technicalSpecs: {
        compression: 'Diskrete Kosinustransformation mit Verlusten (Lossy DCT)',
        bitDepthOrColor: '24-Bit TrueColor (16,7 Millionen Farben) & 8-Bit Graustufen',
        sampleRateOrResolution: 'YCbCr 4:4:4, 4:2:2, 4:2:0 Farbunterabtastung',
        channelsOrAlpha: 'Nur deckendes RGB (Keine Transparenz / kein Alphakanal)',
        standards: 'ISO/IEC 10918-1 / ITU-T T.81',
      },
      pros: [
        '100% universelle Kompatibilität auf sämtlichen Geräten und Programmen',
        'Sehr geringe Dateigröße bei hervorragender visueller Schärfe',
        'Ausführliche EXIF-Kamera-Metadatenunterstützung',
        'Blitzschnelle Hardware-beschleunigte Anzeige',
      ],
      cons: [
        'Keine Transparenzunterstützung (transparente Bereiche werden weiß)',
        'Artefaktbildung an scharfen Text- und Vektorkanten',
        'Qualitätsverlust bei mehrfachem Abspeichern',
      ],
    },
  },

  PNG: {
    ru: {
      name: 'PNG',
      fullName: 'Portable Network Graphics',
      developer: 'PNG Development Group & W3C',
      year: '1996',
      definition: 'Формат PNG (Portable Network Graphics) был создан в 1996 году консорциумом W3C как открытая замена устаревшему формату GIF. Он использует алгоритм сжатия без потерь Deflate (LZ77 + Huffman) в сочетании с предварительной 2D-фильтрацией строк, что делает его непревзойденным стандартом для графики с четкими контурами, логотипов и скриншотов.',
      applications: 'Веб-дизайн, логотипы компаний, интерфейсы приложений (UI/UX), скриншоты, инфографика, спрайты в играх и печать с прозрачными элементами.',
      technicalSpecs: {
        compression: 'Сжатие без потерь (Lossless Deflate, алгоритм LZ77 + коды Хаффмана)',
        bitDepthOrColor: 'Truecolor 24-bit (до 48-bit), Индексированный цвет 8-bit, Grayscale 16-bit',
        sampleRateOrResolution: 'Любое разрешение без потерь качества',
        channelsOrAlpha: 'Полноценный 8-битный альфа-канал прозрачности (256 уровней полупрозрачности)',
        standards: 'ISO/IEC 15948:2004 / W3C Recommendation',
      },
      pros: [
        'Сжатие без потерь: 100% сохранение резкости текста, линий и полутонов',
        'Безупречная поддержка плавной полупрозрачности (Alpha Channel)',
        'Отсутствие блочных артефактов сжатия, свойственных JPEG',
        'Универсальная поддержка всеми веб-браузерами и редакторами',
      ],
      cons: [
        'Размер файла для реальных фотографий в 4–8 раз больше, чем у JPG или WebP',
        'Отсутствие встроенной поддержки анимации (для анимации используется APNG)',
      ],
    },
    en: {
      name: 'PNG',
      fullName: 'Portable Network Graphics',
      developer: 'PNG Development Group & W3C',
      year: '1996',
      definition: 'PNG (Portable Network Graphics) was formulated in 1996 by the W3C to deliver a patent-free lossless compression replacement for GIF. Utilizing 2D scanline pre-filtering combined with Deflate (LZ77 + Huffman), PNG excels at rendering razor-sharp vector-like raster graphics with variable alpha transparency.',
      applications: 'Digital design, brand logos, web UI/UX assets, application icons, software screenshots, infographics, and transparent game sprites.',
      technicalSpecs: {
        compression: 'Lossless compression (Deflate algorithm: LZ77 + Huffman)',
        bitDepthOrColor: '24-bit Truecolor (up to 48-bit), 8-bit Indexed Color, 16-bit Grayscale',
        sampleRateOrResolution: 'Arbitrary pixel resolutions with bit-exact reconstruction',
        channelsOrAlpha: 'Full 8-bit Alpha channel (256 distinct levels of translucency)',
        standards: 'ISO/IEC 15948:2004 / W3C Recommendation',
      },
      pros: [
        'True lossless compression preserving pristine text edges and graphic details',
        'Flawless graduated alpha transparency for drop shadows and overlays',
        'Zero compression artifacting around high-contrast transitions',
        'Universal native rendering in every web browser and operating system',
      ],
      cons: [
        'Substantially larger file footprints for rich photographic scenes compared to JPG',
        'Lacks native photographic metadata efficiency',
      ],
    },
    zh: {
      name: 'PNG',
      fullName: '便携式网络图形 (Portable Network Graphics)',
      developer: '万维网联盟 (W3C)',
      year: '1996',
      definition: 'PNG 格式于 1996 年由 W3C 制定，旨在取代受专利限制的 GIF 格式。它采用 Deflate 无损数据压缩算法与行预滤波技术，是呈现文字、图表、UI 界面和透明背景的行业黄金标准。',
      applications: '网页 UI 设计、企业 Logo 标志、软件图标、高清晰屏幕截图、矢量转换图及游戏透明贴图。',
      technicalSpecs: {
        compression: '无损压缩 (Deflate 算法：LZ77 + 哈夫曼编码)',
        bitDepthOrColor: '24位真彩色（最高可达 48位）、8位索引色、16位灰度',
        sampleRateOrResolution: '支持任意像素分辨率无损还原',
        channelsOrAlpha: '完整 8 位 Alpha 透明通道（支持 256 级半透明平滑过渡）',
        standards: 'ISO/IEC 15948:2004 / W3C 国际标准',
      },
      pros: [
        '纯正无损压缩，绝不损失文字锐度、线条边缘与图形细节',
        '无可挑剔的平滑半透明阴影与羽化背景支持',
        '完全没有类似 JPEG 的马赛克压缩噪点',
        '全球所有现代浏览器和图像软件原生秒级渲染',
      ],
      cons: [
        '用于存储复杂真实照片时，文件体积远大于 JPG 或 WebP',
        '标准 PNG 规范不支持多帧动图播放（动图需采用 APNG）',
      ],
    },
    es: {
      name: 'PNG',
      fullName: 'Portable Network Graphics',
      developer: 'W3C y PNG Development Group',
      year: '1996',
      definition: 'PNG fue creado en 1996 por el W3C como alternativa libre a GIF. Utiliza compresión sin pérdidas Deflate combinada con filtrado bidimensional, siendo el estándar por excelencia para gráficos con transparencia y bordes definidos.',
      applications: 'Diseño web, logotipos, capturas de pantalla, iconos de apps, infografías y texturas con canal alfa.',
      technicalSpecs: {
        compression: 'Compresión sin pérdidas (Deflate LZ77 + Huffman)',
        bitDepthOrColor: 'Truecolor de 24 bits (hasta 48 bits), color indexado y escala de grises',
        sampleRateOrResolution: 'Resolución ilimitada sin pérdida',
        channelsOrAlpha: 'Canal alfa completo de 8 bits (256 niveles de translucidez)',
        standards: 'ISO/IEC 15948',
      },
      pros: [
        'Compresión 100% sin pérdidas para textos y líneas nítidas',
        'Excelente soporte de transparencia y sombras suaves',
        'Cero artefactos de compresión en contrastes fuertes',
        'Soporte nativo absoluto en navegadores web',
      ],
      cons: [
        'Archivos muy pesados al guardar fotografías naturales',
        'Sin soporte nativo de animación en el estándar base',
      ],
    },
    de: {
      name: 'PNG',
      fullName: 'Portable Network Graphics',
      developer: 'W3C',
      year: '1996',
      definition: 'PNG ist ein 1996 vom W3C eingeführtes verlustfreies Rastergrafikformat. Es kombiniert Zeilenfilterung mit Deflate-Kompression und ist der weltweite Standard für transparente Grafiken, Logos und Screenshots.',
      applications: 'Webdesign, Firmenlogos, Benutzeroberflächen (UI), Screenshots, Diagramme und Spielegrafiken.',
      technicalSpecs: {
        compression: 'Verlustfreie Kompression (Deflate: LZ77 + Huffman)',
        bitDepthOrColor: '24-Bit Truecolor (bis 48-Bit), 8-Bit indiziert, 16-Bit Graustufen',
        sampleRateOrResolution: 'Beliebige Auflösung ohne Schärfeverlust',
        channelsOrAlpha: 'Echter 8-Bit Alphakanal (256 Stufen Halbtransparenz)',
        standards: 'ISO/IEC 15948:2004',
      },
      pros: [
        'Vollkommen verlustfreie Speicherung ohne Kantenglättungsverlust',
        'Perfekte Unterstützung weicher Transparenzen und Schlagschatten',
        'Keine blockartigen JPEG-Kompressionsartefakte',
        'Universelle Web- und Systemkompatibilität',
      ],
      cons: [
        'Für reale Naturfotos deutlich größer als JPG oder WebP',
        'Keine standardmäßige Mehrbild-Animation (erfordert APNG)',
      ],
    },
  },

  WEBP: {
    ru: {
      name: 'WEBP',
      fullName: 'Web Picture Format',
      developer: 'Google LLC',
      year: '2010',
      definition: 'Формат WebP был разработан инженерами Google в 2010 году на базе ключевых кадров видеокодека VP8. Он создавался специально для решения проблемы медленной загрузки интернета, предоставляя как сжатие с потерями (Lossy), так и без потерь (Lossless), а также поддержку прозрачности и анимации при размере на 25–35% меньшем, чем JPEG и PNG.',
      applications: 'Современные интернет-магазины, медиа-порталы, социальные сети, мобильные приложения и сайты с оптимизацией Google PageSpeed.',
      technicalSpecs: {
        compression: 'Lossy (предиктивное кодирование на базе VP8) и Lossless (энтропийное кодирование)',
        bitDepthOrColor: '24-bit цвет (8 бит на RGB канал)',
        sampleRateOrResolution: 'Максимальный размер до 16383×16383 пикселей',
        channelsOrAlpha: 'RGB + 8-битный альфа-канал прозрачности',
        standards: 'RIFF контейнер + WebP спецификация Google',
      },
      pros: [
        'Экономия до 35% веса по сравнению с JPEG при сохранении четкости',
        'Поддержка прозрачности как в сжатом (Lossy), так и в несжатом (Lossless) режимах',
        'Значительное ускорение загрузки страниц и улучшение показателей Google Core Web Vitals',
        'Поддерживается всеми современными браузерами (Chrome, Safari, Firefox, Edge)',
      ],
      cons: [
        'Старые графические редакторы (старый Photoshop без плагина) не открывают .webp',
        'Ограничение максимального разрешения в 16383×16383 пикселей (не подходит для гигапиксельных панорам)',
      ],
    },
    en: {
      name: 'WEBP',
      fullName: 'Web Picture Format',
      developer: 'Google LLC',
      year: '2010',
      definition: 'WebP is the modern web image format developed by Google in 2010, deriving intra-frame predictive coding from the VP8 video codec. Designed to accelerate web browsing, WebP offers both lossy and lossless compression with alpha transparency, yielding file sizes 25%–35% smaller than comparable JPEG and PNG assets.',
      applications: 'Modern e-commerce catalogs, news portals, social feeds, high-speed responsive websites, and mobile apps aiming for high Google PageSpeed scores.',
      technicalSpecs: {
        compression: 'Lossy (VP8 predictive intra-coding) and Lossless (entropy transform)',
        bitDepthOrColor: '24-bit color depth (8 bits per RGB channel)',
        sampleRateOrResolution: 'Maximum dimension of 16383×16383 pixels',
        channelsOrAlpha: 'RGB + 8-bit Alpha transparency channel in both modes',
        standards: 'RIFF container format + Google WebP standard',
      },
      pros: [
        '25% to 35% smaller file footprints compared to standard JPEG/PNG',
        'Seamless alpha transparency support even in lossy compressed mode',
        'Substantially improves Google Core Web Vitals and SEO performance',
        'Fully supported across all contemporary desktop and mobile web browsers',
      ],
      cons: [
        'Pre-2021 offline desktop software may require third-party codec plugins',
        'Capped at a maximum resolution boundary of 16383×16383 pixels',
      ],
    },
    zh: {
      name: 'WEBP',
      fullName: '网络图像格式 (Web Picture Format)',
      developer: '谷歌公司 (Google LLC)',
      year: '2010',
      definition: 'WebP 格式由谷歌于 2010 年基于 VP8 视频编码关键帧算法推出。其核心使命是解决全球互联网图片资源过重的问题，兼具高压缩率有损与无损压缩模式，同时支持透明度与动态图，体积比传统 JPEG/PNG 缩小 25%–35%。',
      applications: '现代大型电商网站、资讯门户、社交媒体应用、搜索引擎优化 (SEO) 及 Google PageSpeed 加速场景。',
      technicalSpecs: {
        compression: '有损预测编码 (基于 VP8) 与无损熵编码',
        bitDepthOrColor: '24位色彩深度 (8位 RGB)',
        sampleRateOrResolution: '单图最大像素分辨率为 16383×16383',
        channelsOrAlpha: 'RGB 通道 + 8 位 Alpha 透明通道',
        standards: 'RIFF 容器格式与 Google WebP 规范',
      },
      pros: [
        '相比同画质 JPEG 和 PNG 节省 25% 至 35% 的带宽流量',
        '有损和无损模式下均支持透明背景通道',
        '直接提升网站 Google Core Web Vitals 与 SEO 排名得分',
        '受 Chrome、Safari、Edge、Firefox 等现代浏览器全面支持',
      ],
      cons: [
        '未安装插件的老旧桌面设计软件（如旧版 Photoshop）无法直接打开',
        '最大边长受限于 16383 像素，无法用于超大亿级全景画作',
      ],
    },
    es: {
      name: 'WEBP',
      fullName: 'Web Picture Format',
      developer: 'Google LLC',
      year: '2010',
      definition: 'WebP es el formato de imagen web creado por Google en 2010 a partir del códec de vídeo VP8. Su objetivo es acelerar la carga en internet, reduciendo el tamaño de archivo entre un 25% y un 35% en comparación con JPEG y PNG manteniendo una calidad equivalente.',
      applications: 'Tiendas online, periódicos digitales, redes sociales y sitios web optimizados para Google PageSpeed.',
      technicalSpecs: {
        compression: 'Con pérdidas (VP8) y sin pérdidas',
        bitDepthOrColor: '24 bits de color (8 bits por canal RGB)',
        sampleRateOrResolution: 'Resolución máxima de 16383×16383 píxeles',
        channelsOrAlpha: 'Canal alfa de transparencia en ambos modos',
        standards: 'Contenedor RIFF + especificación WebP',
      },
      pros: [
        'Ahorro del 25% al 35% de peso frente a JPEG y PNG',
        'Soporta transparencia y animación con bajo peso',
        'Mejora drásticamente la velocidad web y el posicionamiento SEO',
        'Compatible con todos los navegadores modernos',
      ],
      cons: [
        'Programas de edición antiguos necesitan plugins para abrir .webp',
        'Límite de resolución fijado en 16383×16383 píxeles',
      ],
    },
    de: {
      name: 'WEBP',
      fullName: 'Web Picture Format',
      developer: 'Google LLC',
      year: '2010',
      definition: 'WebP ist ein 2010 von Google entwickeltes Bildformat basierend auf dem VP8-Videocodec. Es verkleinert Bilddateien gegenüber JPEG und PNG um 25% bis 35% und unterstützt sowohl Transparenz als auch Animationen.',
      applications: 'E-Commerce-Websites, Nachrichtenportale, Google PageSpeed-Optimierungen und mobile Apps.',
      technicalSpecs: {
        compression: 'Verlustbehaftet (VP8) und verlustfrei',
        bitDepthOrColor: '24-Bit Farbtiefe (8 Bit pro Farbkanal)',
        sampleRateOrResolution: 'Maximale Bildgröße: 16383×16383 Pixel',
        channelsOrAlpha: 'RGB + 8-Bit Alphakanal in beiden Modi',
        standards: 'RIFF-Container + Google WebP',
      },
      pros: [
        '25% bis 35% geringere Dateigröße im Vergleich zu JPG/PNG',
        'Transparenzunterstützung auch bei starker Kompression',
        'Optimiert Google Core Web Vitals und Web-Performance',
        'Volle Unterstützung in allen modernen Browsern',
      ],
      cons: [
        'Ältere Desktop-Grafikprogramme benötigen Zusatz-Plugins',
        'Maximale Bildauflösung auf 16383 Pixel pro Achse begrenzt',
      ],
    },
  },

  // Document Formats
  PDF: {
    ru: {
      name: 'PDF',
      fullName: 'Portable Document Format',
      developer: 'Adobe Systems (Джон Уорнок & Чак Гешке)',
      year: '1993',
      definition: 'Формат PDF (Portable Document Format) был представлен компанией Adobe в 1993 году в рамках проекта Camelot. Его революционная цель заключалась в создании универсального электронного документа, который открывается и распечатывается абсолютно одинаково на любом компьютере, операционной системе и принтере в мире, сохраняя векторные шрифты, графику и верстку неизменными.',
      applications: 'Официальный документооборот, юридические договоры, финансовые отчеты, полиграфическая печать, техническая документация и электронные книги.',
      technicalSpecs: {
        compression: 'Векторные команды PostScript + сжатие контента Flate/JBIG2/JPEG',
        bitDepthOrColor: 'Поддержка CMYK для полиграфии, RGB, Grayscale и плашечных цветов Pantone',
        sampleRateOrResolution: 'Векторная точность без ограничения разрешения (до 14400 DPI)',
        channelsOrAlpha: 'Поддержка прозрачности, слоев, закладок и интерактивных полей форм',
        standards: 'ISO 32000-1 / ISO 32000-2 (PDF 2.0) & PDF/A для архивирования',
      },
      pros: [
        'Абсолютная неизменность форматирования и шрифтов на любых устройствах',
        'Встроенная поддержка юридически значимых электронных цифровых подписей (ЭЦП)',
        'Векторная масштабируемость текста и чертежей без потери резкости',
        'Официальный международный стандарт архивного хранения (PDF/A)',
      ],
      cons: [
        'Сложность прямого редактирования текста по сравнению с офисными процессорами',
        'Большой размер файлов при наличии тяжелых встроенных растровых сканов',
      ],
    },
    en: {
      name: 'PDF',
      fullName: 'Portable Document Format',
      developer: 'Adobe Systems (John Warnock & Charles Geschke)',
      year: '1993',
      definition: 'PDF (Portable Document Format) was created in 1993 by Adobe Systems under the historic "Camelot" project. Engineered to provide an immutable digital paper standard, PDF guarantees that page geometry, typography, and vector artwork display and print identically regardless of operating system, display hardware, or software viewer.',
      applications: 'Legal agreements, financial compliance reports, commercial prepress publishing, government filings, engineering schematics, and academic papers.',
      technicalSpecs: {
        compression: 'PostScript vector description + Flate, JBIG2, and JPEG data compression',
        bitDepthOrColor: 'Native CMYK prepress color, RGB, Grayscale, and Spot Color Pantones',
        sampleRateOrResolution: 'Vector resolution independent up to 14400 DPI',
        channelsOrAlpha: 'Full support for interactive form fields, layers, and digital signatures',
        standards: 'ISO 32000-1 / ISO 32000-2 and ISO 19005 (PDF/A archival)',
      },
      pros: [
        'Flawless cross-platform layout preservation across every device and printer',
        'Industry standard for cryptographic digital signatures and encryption',
        'Infinite vector typography scalability without edge degradation',
        'International archival standard backing (ISO PDF/A compliance)',
      ],
      cons: [
        'Challenging to reflow and edit dynamically compared to native word processors',
        'Can balloon in file size when scanned bitmaps are embedded without compression',
      ],
    },
    zh: {
      name: 'PDF',
      fullName: '便携式文档格式 (Portable Document Format)',
      developer: 'Adobe 系统公司 (John Warnock 与 Charles Geschke)',
      year: '1993',
      definition: 'PDF 格式由 Adobe 公司于 1993 年发布。作为数字时代“电子纸张”的全球标准，PDF 能够将文字排版、字体字形、矢量图表及色彩信息牢固锁定，确保其在任何操作系统、电脑和打印机上均呈现 100% 毫无偏差的视觉效果。',
      applications: '商业合同、法律判决书、企业财务报表、出版印刷排版、工程图纸及政府电子公文。',
      technicalSpecs: {
        compression: 'PostScript 矢量语言 + Flate、JBIG2 与 JPEG 混合压缩',
        bitDepthOrColor: '支持印刷级 CMYK、RGB、灰度及 Pantone 专色体系',
        sampleRateOrResolution: '矢量无级缩放精度（最高可达 14400 DPI）',
        channelsOrAlpha: '全面支持图层、书签、交互式表单及数字证书签名',
        standards: 'ISO 32000-2 (PDF 2.0) 国际标准与 ISO 19005 (PDF/A 档案标准)',
      },
      pros: [
        '版式绝不走样，在任何手机、电脑和打印机上呈现一致排版',
        '内置支持法律级别的电子签名与数字加密防护',
        '文字与矢量图无限放大依然清晰锐利，无模糊锯齿',
        '国际公认的官方档案长期归档标准 (PDF/A)',
      ],
      cons: [
        '排版固定导致后期直接重排编辑文字不如 Word 等字处理软件方便',
        '若内嵌大量未经压缩的高清扫描件，文件体积会迅速膨胀',
      ],
    },
    es: {
      name: 'PDF',
      fullName: 'Portable Document Format',
      developer: 'Adobe Systems',
      year: '1993',
      definition: 'PDF fue creado en 1993 por Adobe Systems para representar documentos de manera independiente del hardware o sistema operativo. Garantiza que la tipografía, márgenes e imágenes se impriman y visualicen de forma idéntica en cualquier pantalla.',
      applications: 'Contratos legales, facturas, manuales técnicos, libros electrónicos y preparación para imprenta.',
      technicalSpecs: {
        compression: 'PostScript con algoritmos Flate, JBIG2 y JPEG',
        bitDepthOrColor: 'Soporte CMYK para imprenta, RGB y tintas directas',
        sampleRateOrResolution: 'Resolución vectorial independiente',
        channelsOrAlpha: 'Soporte de firmas electrónicas, formularios y capas',
        standards: 'ISO 32000 y estándar de archivo PDF/A',
      },
      pros: [
        'Fidelidad visual garantizada sin alteración de fuentes',
        'Estándar para firmas digitales y cifrado legal',
        'Escalabilidad vectorial infinita sin pixelado',
        'Estándar oficial para conservación a largo plazo',
      ],
      cons: [
        'Dificultad para editar contenido en comparación con procesadores de texto',
        'Archivos pesados si contienen escaneos de alta resolución',
      ],
    },
    de: {
      name: 'PDF',
      fullName: 'Portable Document Format',
      developer: 'Adobe Systems',
      year: '1993',
      definition: 'PDF wurde 1993 von Adobe als Plattform-unabhängiges Dokumentenformat entwickelt. Es fixiert Typografie, Layout und Vektorgrafiken unveränderlich, sodass Dokumente auf jedem Bildschirm und Drucker weltweit identisch ausgegeben werden.',
      applications: 'Verträge, Rechnungen, Druckvorstufe, amtliche Dokumente und wissenschaftliche Publikationen.',
      technicalSpecs: {
        compression: 'PostScript-Vektorbeschreibung + Flate-, JBIG2- und JPEG-Kompression',
        bitDepthOrColor: 'CMYK für den Druck, RGB, Graustufen und Volltonfarben',
        sampleRateOrResolution: 'Vektorbasiert und auflösungsunabhängig',
        channelsOrAlpha: 'Digitale Signaturen, Formularfelder und Ebenen',
        standards: 'ISO 32000 und ISO 19005 (PDF/A)',
      },
      pros: [
        'Unveränderliches Layout auf allen Endgeräten und Druckern',
        'Rechtssichere digitale Signaturen und Zugriffsbeschränkungen',
        'Verlustfreie Vektorskalierung von Texten und Grafiken',
        'Weltweiter Standard für digitale Langzeitarchivierung (PDF/A)',
      ],
      cons: [
        'Texte lassen sich schwerer fließend bearbeiten als in Word',
        'Große Dateigrößen bei unkomprimierten Scans',
      ],
    },
  },

  DOCX: {
    ru: {
      name: 'DOCX',
      fullName: 'Office Open XML Document',
      developer: 'Microsoft Corporation',
      year: '2007',
      definition: 'DOCX — открытый стандартизированный формат текстовых документов, представленный корпорацией Microsoft в составе Microsoft Office 2007 для замены устаревшего бинарного формата .DOC. Конструктивно файл DOCX представляет собой ZIP-архив, содержащий XML-файлы разметки текста, стилей и отдельную папку с внедренными медиафайлами.',
      applications: 'Создание и редактирование текстов, деловая переписка, дипломные и научные работы, шаблоны заявлений, совместная работа в облаке (Microsoft 365, Google Документы).',
      technicalSpecs: {
        compression: 'ZIP-контейнер (Deflate) со структурированными XML-файлами',
        bitDepthOrColor: 'Полный цветовой охват RGB для текста, таблиц и векторных фигур',
        sampleRateOrResolution: 'Адаптивная верстка с поддержкой внедрения изображений любого разрешения',
        channelsOrAlpha: 'Поддержка стилей, трекинга изменений, комментариев и формул MathML',
        standards: 'ECMA-376 & ISO/IEC 29500 (Office Open XML)',
      },
      pros: [
        'Легкое и гибкое редактирование любого фрагмента текста, таблиц и заголовков',
        'Уменьшенный размер файла благодаря встроенному сжатию ZIP',
        'Широкая поддержка в Google Документах, LibreOffice и мобильных офисах',
        'Устойчивость к повреждениям: повреждение части XML не уничтожает весь документ',
      ],
      cons: [
        'Возможное смещение верстки и таблиц при открытии в разных офисных пакетах',
        'Зависимость внешнего вида от наличия установленных шрифтов на устройстве читателя',
      ],
    },
    en: {
      name: 'DOCX',
      fullName: 'Office Open XML Document',
      developer: 'Microsoft Corporation',
      year: '2007',
      definition: 'DOCX is the international open XML-based word processing standard introduced by Microsoft in Office 2007 to succeed legacy proprietary .DOC files. Architecturally, a DOCX file is a ZIP archive packaging XML schemas for document markup, style hierarchies, and embedded multimedia.',
      applications: 'Collaborative document authoring, academic research, corporate contracts, resumes, and cloud editing via Microsoft 365 and Google Docs.',
      technicalSpecs: {
        compression: 'ZIP package (Deflate compression) housing XML schemas',
        bitDepthOrColor: 'Full RGB palette for typographic elements and vector shapes',
        sampleRateOrResolution: 'Reflowable typography with support for embedded raster graphics',
        channelsOrAlpha: 'Track changes revision history, commenting threads, and MathML formulas',
        standards: 'ECMA-376 & ISO/IEC 29500 (Open XML standard)',
      },
      pros: [
        'Effortless real-time text, table, and formatting editing',
        'Compact file footprint achieved through integrated ZIP compression',
        'Broad compatibility across Microsoft 365, Google Docs, and LibreOffice',
        'Robust data recovery: individual XML corruption does not destroy the entire file',
      ],
      cons: [
        'Minor pagination and margin reflow variations across different office software suites',
        'Visual fidelity depends on local font availability on the recipient’s device',
      ],
    },
    zh: {
      name: 'DOCX',
      fullName: 'Office 开放 XML 文档 (Office Open XML Document)',
      developer: '微软公司 (Microsoft Corporation)',
      year: '2007',
      definition: 'DOCX 是微软自 Office 2007 起采用的国际开放字处理文档格式，用以彻底替代旧版专有二进制 .DOC。其物理结构为一个 ZIP 压缩包，内部包含结构化的 XML 文本标记文件、样式表及独立存储的媒体资源文件夹。',
      applications: '日常公文编写、学术论文撰写、商业企划书、履历制作及各类云端协同办公（WPS、Google Docs、Word Online）。',
      technicalSpecs: {
        compression: 'ZIP 压缩容器 (Deflate 算法) 封装开放 XML',
        bitDepthOrColor: '支持完整 RGB 调色板与矢量形状填充',
        sampleRateOrResolution: '自适应流式排版，支持嵌入任意高分辨率图片',
        channelsOrAlpha: '支持审阅修订、批注协同、数学公式 (MathML) 及样式系统',
        standards: 'ECMA-376 与 ISO/IEC 29500 国际标准',
      },
      pros: [
        '支持极其灵活的原生文字、表格、公式与样式二次编辑',
        '采用内置 ZIP 压缩，文件体积比老版本 .doc 缩减高达 50%',
        '在微软 Office、WPS Office、Google Docs 等各大平台高度互通',
        '抗损坏性强，局部损坏仍可通过解压提取出纯文本内容',
      ],
      cons: [
        '在不同软件或移动端打开时，可能因字体缺失导致文字排版发生微小位移',
        '版式呈现依赖阅读者设备上是否安装了相对应的字体',
      ],
    },
    es: {
      name: 'DOCX',
      fullName: 'Office Open XML Document',
      developer: 'Microsoft Corporation',
      year: '2007',
      definition: 'DOCX es el estándar de procesamiento de texto basado en XML introducido por Microsoft en 2007. Consiste en un archivo ZIP que contiene archivos XML estructurados con el texto, estilos e imágenes del documento.',
      applications: 'Redacción y edición de documentos, trabajos académicos, cartas formales y trabajo colaborativo en la nube.',
      technicalSpecs: {
        compression: 'Contenedor ZIP con especificaciones XML abiertas',
        bitDepthOrColor: 'Gama completa RGB para fuentes y gráficos vectoriales',
        sampleRateOrResolution: 'Diseño adaptable con soporte de imágenes incrustadas',
        channelsOrAlpha: 'Control de cambios, comentarios y fórmulas matemáticas',
        standards: 'ISO/IEC 29500 y ECMA-376',
      },
      pros: [
        'Edición fluida y total de textos, párrafos y tablas',
        'Tamaño reducido gracias a la compresión ZIP integrada',
        'Compatible con Word, LibreOffice, Google Docs y apps móviles',
        'Mayor seguridad y recuperación de datos ante archivos dañados',
      ],
      cons: [
        'El diseño puede variar ligeramente entre distintos programas ofimáticos',
        'Depende de las fuentes instaladas en el equipo del destinatario',
      ],
    },
    de: {
      name: 'DOCX',
      fullName: 'Office Open XML Document',
      developer: 'Microsoft Corporation',
      year: '2007',
      definition: 'DOCX ist das moderne XML-basierte Textverarbeitungsformat von Microsoft, das 2007 eingeführt wurde. Es basiert auf einem komprimierten ZIP-Archiv mit offenen XML-Dateien für Text, Formatierungen und Medien.',
      applications: 'Verfassen und Bearbeiten von Dokumenten, wissenschaftliche Arbeiten, Verträge und kollaboratives Arbeiten.',
      technicalSpecs: {
        compression: 'ZIP-Archiv (Deflate) mit strukturierter XML-Gliederung',
        bitDepthOrColor: 'Vollständige RGB-Farbpalette für Typografie und Formen',
        sampleRateOrResolution: 'Fließendes Layout mit Unterstützung für Rastergrafiken',
        channelsOrAlpha: 'Änderungsverfolgung, Kommentare und mathematische Formeln',
        standards: 'ISO/IEC 29500 und ECMA-376',
      },
      pros: [
        'Uneingeschränkte Nachbearbeitung aller Texte, Tabellen und Stile',
        'Deutliche Speicherersparnis durch integrierte ZIP-Komprimierung',
        'Breite Unterstützung in Word, LibreOffice und Google Docs',
        'Höhere Datensicherheit: Text bleibt auch bei Beschädigung extrahierbar',
      ],
      cons: [
        'Formatierung kann sich je nach Office-Programm geringfügig verschieben',
        'Schriftbild ist abhängig von lokal installierten Schriftarten',
      ],
    },
  },

  // Video Formats
  MP4: {
    ru: {
      name: 'MP4',
      fullName: 'MPEG-4 Part 14',
      developer: 'Moving Picture Experts Group (MPEG) / ISO',
      year: '2001',
      definition: 'Формат MP4 (MPEG-4 Part 14) — универсальный мультимедийный контейнер на базе стандарта ISO Base Media File Format (ISOBMFF), созданный для хранения видеопотоков, многоканального аудио, субтитров и метаданных. Благодаря поддержке современных кодеков H.264/AVC, H.265/HEVC и AV1 он стал де-факто мировым стандартом публикации и стриминга видео.',
      applications: 'Используется повсеместно: на видеохостингах (YouTube, VK Видео, Rutube), в социальных сетях и мессенджерах, на смартфонах iOS и Android, в Smart TV, браузерных HTML5-плеерах, онлайн-курсах и системах видеонаблюдения.',
      technicalSpecs: {
        compression: 'Межкадровое сжатие видео (H.264/AVC, H.265/HEVC, AV1) + аудио AAC/MP3/Opus',
        bitDepthOrColor: '8-bit и 10-bit (HDR10 / Dolby Vision), цветовая субдискретизация YUV 4:2:0 / 4:2:2',
        sampleRateOrResolution: 'От SD и Full HD 1080p до 4K UHD (3840×2160) и 8K при 24–120 fps',
        channelsOrAlpha: 'Стерео AAC, объемный звук Dolby Digital 5.1 / 7.1, потоковые субтитры',
        standards: 'ISO/IEC 14496-14 (MPEG-4 Part 14), ISO/IEC 14496-12 (ISOBMFF)',
      },
      pros: [
        'Максимальная совместимость со всеми ОС, браузерами, смартфонами и телевизорами',
        'Высокая степень сжатия при сохранении четкой детализации картинки',
        'Поддержка аппаратного ускорения декодирования и кодирования на уровне GPU',
        'Оптимизация под потоковое воспроизведение в сети (атом moov в начале файла)',
      ],
      cons: [
        'Потери качества при многократном перекодировании с низким битрейтом',
        'Ограниченная гибкость по сравнению с MKV для множества дорожек и сложных субтитров ASS',
      ],
    },
    en: {
      name: 'MP4',
      fullName: 'MPEG-4 Part 14',
      developer: 'Moving Picture Experts Group (MPEG) / ISO',
      year: '2001',
      definition: 'MP4 (MPEG-4 Part 14) is a universal digital multimedia container built on the ISO Base Media File Format (ISOBMFF). Designed to encapsulate video streams, multi-channel audio, chapters, and subtitles, its native support for H.264/AVC, H.265/HEVC, and AV1 codecs has made it the global standard for web video and mobile recording.',
      applications: 'Widely deployed across streaming platforms (YouTube, Vimeo), social media and messaging apps, iOS and Android camera pipelines, Smart TVs, HTML5 web players, e-learning portals, and broadcast distribution.',
      technicalSpecs: {
        compression: 'Inter-frame video compression (H.264/AVC, H.265/HEVC, AV1) with AAC/Opus audio',
        bitDepthOrColor: '8-bit SDR and 10-bit HDR (HDR10 / Dolby Vision), YUV 4:2:0 / 4:2:2 chroma',
        sampleRateOrResolution: 'Up to 4K UHD (3840×2160) and 8K UHD at 24–120 fps',
        channelsOrAlpha: 'Stereo AAC, 5.1/7.1 Dolby surround tracks, timed text subtitles',
        standards: 'ISO/IEC 14496-14 (MPEG-4 Part 14), ISO/IEC 14496-12 (ISOBMFF)',
      },
      pros: [
        'Unmatched cross-platform compatibility across phones, browsers, and Smart TVs',
        'High visual quality at compact file sizes suitable for web delivery',
        'Hardware-accelerated decoding and encoding on modern desktop and mobile GPUs',
        'Supports progressive streaming and fast seeking with moov atom placement',
      ],
      cons: [
        'Repeated lossy re-encoding at low bitrates introduces compression artifacts',
        'Less flexible than MKV for bundling multiple styled subtitle tracks and attachments',
      ],
    },
    zh: {
      name: 'MP4',
      fullName: 'MPEG-4 Part 14',
      developer: 'Moving Picture Experts Group (MPEG) / ISO',
      year: '2001',
      definition: 'MP4（MPEG-4 Part 14）是基于 ISO 基本媒体文件格式（ISOBMFF）的通用数字多媒体容器，用于封装视频流、多声道音频、章节及字幕数据。凭借对 H.264/AVC、H.265/HEVC 和 AV1 编码的原生支持，它已成为全球网络流媒体与移动录像的事实标准。',
      applications: '广泛应用于在线视频平台、社交媒体与即时通讯传输、iOS 与 Android 手机拍摄、智能电视、HTML5 网页播放器以及在线教育课程分发。',
      technicalSpecs: {
        compression: '帧间有损视频压缩（H.264/AVC、H.265/HEVC、AV1）与 AAC/Opus 音频',
        bitDepthOrColor: '8-bit SDR 与 10-bit HDR（HDR10 / Dolby Vision），YUV 4:2:0 / 4:2:2 采样',
        sampleRateOrResolution: '支持 1080p Full HD、4K UHD（3840×2160）及 8K（24–120 fps）',
        channelsOrAlpha: '立体声 AAC、5.1/7.1 环绕声轨道及内嵌定时文本字幕',
        standards: 'ISO/IEC 14496-14 (MPEG-4 Part 14), ISO/IEC 14496-12 (ISOBMFF)',
      },
      pros: [
        '在所有操作系统、移动设备、浏览器与智能电视上拥有极佳兼容性',
        '高压缩比与清晰画质的理想平衡，非常适合网络传输与分享',
        '广泛支持显卡与移动芯片的硬件加速编解码',
        '支持流式渐进播放与快速拖拽定位（FastStart moov 元数据前置）',
      ],
      cons: [
        '低码率下多次重复转码会导致画质细节逐步下降',
        '在封装多条复杂特效字幕（如 ASS）和附件方面不如 MKV 灵活',
      ],
    },
    es: {
      name: 'MP4',
      fullName: 'MPEG-4 Part 14',
      developer: 'Moving Picture Experts Group (MPEG) / ISO',
      year: '2001',
      definition: 'MP4 (MPEG-4 Part 14) es un formato contenedor multimedia universal basado en ISO Base Media File Format (ISOBMFF), diseñado para almacenar flujos de video, audio multicanal, capítulos y subtítulos. Gracias a su compatibilidad con los códecs H.264/AVC, H.265/HEVC y AV1, es el estándar dominante para streaming y grabación móvil.',
      applications: 'Utilizado en plataformas de streaming (YouTube, Vimeo), redes sociales, aplicaciones de mensajería, cámaras iOS y Android, televisores inteligentes, reproductores HTML5 y distribución audiovisual.',
      technicalSpecs: {
        compression: 'Compresión inter-cuadro (H.264/AVC, H.265/HEVC, AV1) y audio AAC/Opus',
        bitDepthOrColor: '8-bit SDR y 10-bit HDR (HDR10 / Dolby Vision), submuestreo YUV 4:2:0 / 4:2:2',
        sampleRateOrResolution: 'Hasta 4K UHD (3840×2160) y 8K entre 24 y 120 fps',
        channelsOrAlpha: 'Audio estéreo AAC, sonido envolvente 5.1/7.1 y subtítulos integrados',
        standards: 'ISO/IEC 14496-14 (MPEG-4 Part 14), ISO/IEC 14496-12 (ISOBMFF)',
      },
      pros: [
        'Máxima compatibilidad con teléfonos, navegadores web, consolas y televisores',
        'Excelente relación entre nitidez visual y tamaño reducido de archivo',
        'Aceleración por hardware disponible en la gran mayoría de GPU actuales',
        'Optimizado para reproducción progresiva en línea mediante la ubicación del átomo moov',
      ],
      cons: [
        'La recodificación repetida con baja tasa de bits degrada la calidad original',
        'Menor flexibilidad que MKV para múltiples pistas de subtítulos estilizados',
      ],
    },
    de: {
      name: 'MP4',
      fullName: 'MPEG-4 Part 14',
      developer: 'Moving Picture Experts Group (MPEG) / ISO',
      year: '2001',
      definition: 'MP4 (MPEG-4 Part 14) ist ein universeller digitaler Multimedia-Container auf Basis des ISO Base Media File Formats (ISOBMFF). Er speichert Videostreams, Mehrkanal-Audio, Kapitelmarken und Untertitel und hat sich dank H.264/AVC, H.265/HEVC und AV1 als weltweiter Standard für Web-Streaming und Mobilgeräte etabliert.',
      applications: 'Weit verbreitet auf Videoplattformen (YouTube, Vimeo), in sozialen Netzwerken, Messengern, iOS- und Android-Kameras, Smart-TVs, HTML5-Browser-Playern und E-Learning-Systemen.',
      technicalSpecs: {
        compression: 'Inter-Frame-Videokompression (H.264/AVC, H.265/HEVC, AV1) + AAC/Opus-Audio',
        bitDepthOrColor: '8-Bit SDR und 10-Bit HDR (HDR10 / Dolby Vision), YUV 4:2:0 / 4:2:2',
        sampleRateOrResolution: 'Bis zu 4K UHD (3840×2160) und 8K bei 24–120 fps',
        channelsOrAlpha: 'Stereo-AAC, 5.1/7.1 Surround-Tonspuren, eingebettete Untertitel',
        standards: 'ISO/IEC 14496-14 (MPEG-4 Part 14), ISO/IEC 14496-12 (ISOBMFF)',
      },
      pros: [
        'Nahezu universelle Kompatibilität mit Smartphones, Browsern, PCs und Fernsehern',
        'Hohe visuelle Qualität bei vergleichsweise geringer Dateigröße',
        'Hardware-beschleunigte Kodierung und Dekodierung auf modernen GPUs',
        'Geeignet für progressives Web-Streaming durch FastStart-Metadaten (moov-Atom)',
      ],
      cons: [
        'Mehrfaches verlustbehaftetes Neukodieren bei niedriger Bitrate mindert die Bildschärfe',
        'Weniger flexibel als MKV bei zahlreichen Tonspuren und komplexen ASS-Untertiteln',
      ],
    },
  },

  MOV: {
    ru: {
      name: 'MOV',
      fullName: 'QuickTime File Format (QTFF)',
      developer: 'Apple Inc.',
      year: '1991',
      definition: 'Формат MOV (QuickTime File Format) — проприетарный мультимедийный контейнер, разработанный компанией Apple в 1991 году и позже послуживший архитектурной основой для международного стандарта MP4 (ISOBMFF). Он поддерживает хранение видео с минимальным сжатием (включая Apple ProRes), несжатого PCM-аудио, тайм-кодов и нескольких дорожек для профессионального видеомонтажа.',
      applications: 'Стандартный формат записи на iPhone и iPad, основной контейнер в монтажных системах Final Cut Pro, DaVinci Resolve, Adobe Premiere Pro, а также в кинопроизводстве и рекламе для обмена исходниками с альфа-каналом (ProRes 4444).',
      technicalSpecs: {
        compression: 'H.264, H.265/HEVC, Apple ProRes (422 / 4444), Motion JPEG; аудио AAC или LPCM',
        bitDepthOrColor: '8-bit, 10-bit и 12-bit (Rec.709, Rec.2020, Apple Log), YUV 4:2:0 / 4:2:2 / 4:4:4',
        sampleRateOrResolution: 'До 4K, 6K и 8K DCI при 24–240 fps (включая замедленную съемку iPhone)',
        channelsOrAlpha: 'Многоканальный PCM (до 24-bit / 96 kHz), поддержка альфа-канала (ProRes 4444)',
        standards: 'QuickTime File Format (QTFF), совместимая спецификация ISO/IEC 14496-12',
      },
      pros: [
        'Высочайшее качество изображения и поддержка монтажных кодеков Apple ProRes без деградации',
        'Нативная работа в macOS, iOS, iPadOS и профессиональных видеоредакторах (NLE)',
        'Поддержка прозрачности (альфа-канала) и многодорожечной структуры с тайм-кодами',
        'Быстрое извлечение исходной звуковой дорожки (AAC или PCM) без перекодирования видео',
      ],
      cons: [
        'Очень большой объем файлов при записи в ProRes или с высоким битрейтом с камеры iPhone',
        'Ограниченная поддержка на старых версиях Windows, некоторых Smart TV и веб-браузерах (кроме Safari)',
      ],
    },
    en: {
      name: 'MOV',
      fullName: 'QuickTime File Format (QTFF)',
      developer: 'Apple Inc.',
      year: '1991',
      definition: 'MOV (QuickTime File Format) is a multimedia container introduced by Apple in 1991 that later served as the architectural blueprint for the ISO MP4 standard. It excels at storing high-bitrate camera footage, Apple ProRes mezzanine streams, uncompressed PCM audio, timecodes, and multi-track editing metadata.',
      applications: 'Default camera container on iPhone and macOS screen recordings, and a core interchange format inside Final Cut Pro, DaVinci Resolve, Adobe Premiere Pro, and post-production compositing workflows.',
      technicalSpecs: {
        compression: 'H.264, HEVC, Apple ProRes (422 / 4444), Animation; audio in AAC or lossless LPCM',
        bitDepthOrColor: '8-bit, 10-bit, and 12-bit (Rec.709, Rec.2020, Apple Log), up to 4:4:4 chroma',
        sampleRateOrResolution: 'Up to 4K, 6K, and 8K DCI at 24–240 fps',
        channelsOrAlpha: 'Multi-channel LPCM (up to 24-bit / 96 kHz) and optional Alpha channel (ProRes 4444)',
        standards: 'Apple QuickTime File Format (QTFF Specification)',
      },
      pros: [
        'Preserves professional editing fidelity with Apple ProRes and lossless PCM audio',
        'Native hardware integration across macOS, iOS, and all major NLE editing suites',
        'Supports alpha transparency and broadcast timecode metadata',
        'Allows clean audio extraction or fast remuxing to MP4 when using H.264/HEVC streams',
      ],
      cons: [
        'Produces significantly larger file sizes than web-optimized MP4 exports',
        'Inconsistent native playback in non-Safari web browsers and legacy Windows/TV devices',
      ],
    },
    zh: {
      name: 'MOV',
      fullName: 'QuickTime File Format (QTFF)',
      developer: 'Apple Inc.',
      year: '1991',
      definition: 'MOV（QuickTime 文件格式）是苹果公司于 1991 年推出的一种多媒体容器格式，后来成为国际标准 MP4（ISOBMFF）的架构基础。它擅长封装高码率摄影机素材、Apple ProRes 专业后期编码、无损 PCM 音频、时间码以及多轨剪辑元数据。',
      applications: '广泛应用于 iPhone 相机录像、macOS 屏幕录制，以及 Final Cut Pro、DaVinci Resolve、Adobe Premiere Pro 等专业影视后期与特效合成工作流。',
      technicalSpecs: {
        compression: 'H.264、HEVC、Apple ProRes（422 / 4444）；音频支持 AAC 或无损 LPCM',
        bitDepthOrColor: '8-bit、10-bit 与 12-bit（Rec.709、Rec.2020、Apple Log），最高 4:4:4 采样',
        sampleRateOrResolution: '最高支持 4K、6K 与 8K DCI（24–240 fps 升格录制）',
        channelsOrAlpha: '多声道 LPCM（最高 24-bit / 96 kHz）并支持透明 Alpha 通道（ProRes 4444）',
        standards: 'Apple QuickTime File Format (QTFF 规范)',
      },
      pros: [
        '支持 Apple ProRes 与无损 PCM 音频，满足专业剪辑与调色的极高画质需求',
        '在 macOS、iOS 及主流非线性视频剪辑软件中具备原生无缝支持',
        '支持透明通道（Alpha）及广播级时间码信息',
        '当内部为 H.264/AAC 流时，可快速转换封装为通用 MP4 或提取纯净音轨',
      ],
      cons: [
        'ProRes 或高码率拍摄的文件体积非常庞大，不便于直接通过网络发送',
        '在非 Safari 浏览器、旧版 Windows 及部分电视机上的兼容性不如 MP4',
      ],
    },
    es: {
      name: 'MOV',
      fullName: 'QuickTime File Format (QTFF)',
      developer: 'Apple Inc.',
      year: '1991',
      definition: 'MOV (QuickTime File Format) es un contenedor multimedia creado por Apple en 1991 que sirvió de base estructural para el estándar MP4. Está optimizado para almacenar pistas de video de alta tasa de bits, códecs profesionales como Apple ProRes, audio PCM sin compresión, códigos de tiempo y múltiples pistas de edición.',
      applications: 'Formato nativo de grabación en iPhone y macOS, y estándar clave en flujos de postproducción con Final Cut Pro, DaVinci Resolve, Adobe Premiere Pro y composición con canal alfa.',
      technicalSpecs: {
        compression: 'H.264, HEVC, Apple ProRes (422 / 4444); audio AAC o LPCM sin pérdida',
        bitDepthOrColor: '8-bit, 10-bit y 12-bit (Rec.709, Rec.2020, Apple Log), croma hasta 4:4:4',
        sampleRateOrResolution: 'Hasta 4K, 6K y 8K DCI entre 24 y 240 fps',
        channelsOrAlpha: 'Audio LPCM multicanal (hasta 24-bit / 96 kHz) y soporte de canal alfa',
        standards: 'Apple QuickTime File Format (QTFF)',
      },
      pros: [
        'Conserva calidad profesional de montaje mediante Apple ProRes y audio LPCM',
        'Integración nativa en el ecosistema macOS/iOS y suites de edición profesional',
        'Admite transparencia (canal alfa) y códigos de tiempo de estudio',
        'Facilita la extracción limpia de audio o conversión directa a MP4',
      ],
      cons: [
        'Genera archivos mucho más pesados que los optimizados para transmisión web',
        'Menor compatibilidad directa en navegadores ajenos a Safari o televisores antiguos',
      ],
    },
    de: {
      name: 'MOV',
      fullName: 'QuickTime File Format (QTFF)',
      developer: 'Apple Inc.',
      year: '1991',
      definition: 'MOV (QuickTime File Format) ist ein von Apple 1991 entwickeltes Multimedia-Containerformat, das später als architektonische Grundlage für den MP4-Standard diente. Es eignet sich besonders für Videomaterial mit hoher Bitrate, Apple ProRes-Postproduktionsstreams, unkomprimiertes PCM-Audio und professionelle Timecode-Spuren.',
      applications: 'Standardformat für iPhone-Kameraaufnahmen und macOS-Bildschirmvideos sowie ein zentrales Austauschformat in Final Cut Pro, DaVinci Resolve, Adobe Premiere Pro und After Effects.',
      technicalSpecs: {
        compression: 'H.264, HEVC, Apple ProRes (422 / 4444); Audio in AAC oder verlustfreiem LPCM',
        bitDepthOrColor: '8-Bit, 10-Bit und 12-Bit (Rec.709, Rec.2020, Apple Log), bis 4:4:4 Chroma',
        sampleRateOrResolution: 'Bis zu 4K, 6K und 8K DCI bei 24–240 fps',
        channelsOrAlpha: 'Mehrkanal-LPCM (bis 24-Bit / 96 kHz) und Alpha-Kanal (ProRes 4444)',
        standards: 'Apple QuickTime File Format (QTFF-Spezifikation)',
      },
      pros: [
        'Hervorragende Schnittqualität dank Apple ProRes und unkomprimiertem PCM-Ton',
        'Native Systemunterstützung unter macOS, iOS sowie in allen Profi-Schnittprogrammen',
        'Unterstützt Alphakanal-Transparenz und präzise Timecode-Metadaten',
        'Ermöglicht saubere Audioextraktion und schnelles Umpacken in MP4',
      ],
      cons: [
        'Deutlich größere Dateien als bei webfreundlichen MP4-Komprimierungen',
        'Eingeschränkte direkte Browser-Unterstützung außerhalb von Safari sowie auf älteren TVs',
      ],
    },
  },

  AVI: {
    ru: {
      name: 'AVI',
      fullName: 'Audio Video Interleave',
      developer: 'Microsoft',
      year: '1992',
      definition: 'Формат AVI (Audio Video Interleave) — классический мультимедийный контейнер на базе архитектуры RIFF, представленный компанией Microsoft в 1992 году в составе технологии Video for Windows. Он чередует блоки видео- и аудиоданных в одном файле, обеспечивая синхронное воспроизведение и поддержку самых разных старых и несжатых кодеков.',
      applications: 'Применяется для хранения семейных и корпоративных видеоархивов 1990–2000-х годов, оцифровки MiniDV-кассет, работы с устаревшими видеорегистраторами, медицинскими приборами и научными камерами захвата.',
      technicalSpecs: {
        compression: 'DivX, XviD (MPEG-4 ASP), Motion JPEG, DV-AVI или несжатое видео + MP3 / PCM',
        bitDepthOrColor: '8-bit, цветовые пространства RGB24 и YUV (YUY2 / YV12)',
        sampleRateOrResolution: 'Типично от SD (480p / 576p PAL) до Full HD 1080p при 24–60 fps',
        channelsOrAlpha: 'Стерео PCM или MP3; базовая спецификация ограничена для VBR-аудио и B-кадров',
        standards: 'Microsoft RIFF (Resource Interchange File Format) / OpenDML AVI 2.0',
      },
      pros: [
        'Очень простая структура контейнера, открывается почти любым десктопным плеером (VLC, MPC-HC)',
        'Поддержка полностью несжатого или слабо сжатого видео без потерь для локального захвата',
        'Совместимость с огромным парком устаревшего промышленного и медицинского оборудования',
      ],
      cons: [
        'Устаревшая архитектура: плохая поддержка современных кодеков (HEVC, AV1) и VBR-аудио без костылей',
        'Отсутствие встроенного стриминга в HTML5-браузерах (Chrome, Safari, Firefox не воспроизводят AVI)',
        'Неоправданно большой размер файлов и ограничения классического AVI 1.0 на 2–4 ГБ',
      ],
    },
    en: {
      name: 'AVI',
      fullName: 'Audio Video Interleave',
      developer: 'Microsoft',
      year: '1992',
      definition: 'AVI (Audio Video Interleave) is a legacy multimedia container introduced by Microsoft in 1992 as part of Video for Windows, built atop the RIFF file architecture. By interleaving synchronous chunks of video and audio streams, it enabled reliable desktop playback across a wide range of early compression codecs and uncompressed captures.',
      applications: 'Commonly found in archival video libraries, MiniDV camcorder captures, legacy dashcams, Windows desktop screen-capture tools, and specialized scientific or medical imaging hardware.',
      technicalSpecs: {
        compression: 'DivX, XviD (MPEG-4 ASP), Motion JPEG, DV, or uncompressed RGB/YUV + MP3/PCM',
        bitDepthOrColor: '8-bit per channel (RGB24, YUY2, YV12)',
        sampleRateOrResolution: 'Typically SD (480p / 576p) through 1080p Full HD at 24–60 fps',
        channelsOrAlpha: 'Stereo uncompressed PCM or CBR MP3; limited native support for chapters/subtitles',
        standards: 'Microsoft RIFF Architecture / OpenDML AVI File Format Extensions 2.0',
      },
      pros: [
        'Simple container structure widely supported by desktop players like VLC and MPC-HC',
        'Capable of storing completely uncompressed video frames for lossless intermediate capture',
        'Standard output format for legacy camcorders and specialized lab equipment',
      ],
      cons: [
        'Not natively playable in modern web browsers or iOS/Android mobile galleries',
        'Lacks clean native support for modern B-frames, VBR audio, chapters, and HEVC/AV1 streams',
        'Produces large files and faces legacy 2 GB / 4 GB limits in older AVI 1.0 parsers',
      ],
    },
    zh: {
      name: 'AVI',
      fullName: 'Audio Video Interleave',
      developer: 'Microsoft',
      year: '1992',
      definition: 'AVI（音频视频交错格式）是微软于 1992 年随 Video for Windows 推出的经典 RIFF 架构多媒体容器。它通过将视频帧与音频块交错存储来保证音画同步，在早期个人电脑数字视频发展史上占据核心地位。',
      applications: '常见于历史家庭与企业视频档案、MiniDV 磁带采集、早期行车记录仪、传统 Windows 录屏工具以及工业/医疗影像采集设备。',
      technicalSpecs: {
        compression: 'DivX、XviD (MPEG-4 ASP)、Motion JPEG、DV 或无压缩视频 + MP3 / PCM',
        bitDepthOrColor: '8-bit 每通道（RGB24、YUY2、YV12）',
        sampleRateOrResolution: '常见 480p / 576p 标清至 1080p 全高清（24–60 fps）',
        channelsOrAlpha: '立体声 PCM 或 CBR MP3，原生对多字幕和章节支持较弱',
        standards: 'Microsoft RIFF / OpenDML AVI 2.0 扩展规范',
      },
      pros: [
        '容器结构简单，几乎所有桌面媒体播放器（如 VLC、PotPlayer）均可直接解码',
        '支持完全无压缩或低压缩比帧存储，适合本地无损视频采集',
        '兼容大量传统摄像机、监控与实验室专用采集硬件',
      ],
      cons: [
        '现代网页浏览器及 iPhone/Android 原生相册均不支持直接播放 AVI',
        '对可变码率（VBR）音频、B 帧及 HEVC/AV1 等现代编码支持有限',
        '文件体积偏大，旧版 AVI 1.0 规范存在 2 GB / 4 GB 单文件上限',
      ],
    },
    es: {
      name: 'AVI',
      fullName: 'Audio Video Interleave',
      developer: 'Microsoft',
      year: '1992',
      definition: 'AVI (Audio Video Interleave) es un formato contenedor multimedia clásico basado en la estructura RIFF, lanzado por Microsoft en 1992 junto a Video for Windows. Intercala bloques sincronizados de video y audio dentro de un mismo archivo para garantizar su reproducción fluida en computadoras de escritorio.',
      applications: 'Presente en archivos históricos de video, capturas de cintas MiniDV, cámaras de tablero antiguas, grabaciones de laboratorio y equipos industriales heredados.',
      technicalSpecs: {
        compression: 'DivX, XviD (MPEG-4 ASP), Motion JPEG, DV o video sin compresión + MP3 / PCM',
        bitDepthOrColor: '8-bit por canal en espacios RGB24, YUY2 o YV12',
        sampleRateOrResolution: 'Habitualmente desde SD (480p / 576p) hasta Full HD 1080p a 24–60 fps',
        channelsOrAlpha: 'Audio estéreo PCM o MP3; soporte limitado de subtítulos y capítulos nativos',
        standards: 'Microsoft RIFF / OpenDML AVI 2.0',
      },
      pros: [
        'Estructura sencilla compatible con casi cualquier reproductor de escritorio como VLC',
        'Permite almacenar video sin compresión para captura intermedia sin pérdidas',
        'Alta compatibilidad con software y hardware audiovisual heredado',
      ],
      cons: [
        'Incompatible de forma nativa con navegadores web modernos y dispositivos iOS/Android',
        'Soporte deficiente para audio VBR, códecs modernos (HEVC/AV1) y metadatos avanzados',
        'Archivos muy voluminosos y limitaciones de 2–4 GB en implementaciones AVI 1.0',
      ],
    },
    de: {
      name: 'AVI',
      fullName: 'Audio Video Interleave',
      developer: 'Microsoft',
      year: '1992',
      definition: 'AVI (Audio Video Interleave) ist ein klassisches Multimedia-Containerformat auf Basis der RIFF-Architektur, das Microsoft 1992 mit Video for Windows einführte. Video- und Audioblöcke werden abwechselnd verschachtelt gespeichert, um eine synchrone Wiedergabe auf dem Desktop zu ermöglichen.',
      applications: 'Häufig anzutreffen in älteren Videoarchiven, MiniDV-Digitalisierungen, älteren Dashcams sowie in medizinischen und wissenschaftlichen Aufzeichnungsgeräten.',
      technicalSpecs: {
        compression: 'DivX, XviD (MPEG-4 ASP), Motion JPEG, DV oder unkomprimiert + MP3 / PCM',
        bitDepthOrColor: '8-Bit pro Kanal (RGB24, YUY2, YV12)',
        sampleRateOrResolution: 'Typisch SD (480p / 576p) bis Full HD 1080p bei 24–60 fps',
        channelsOrAlpha: 'Stereo-PCM oder CBR-MP3; eingeschränkte native Kapitel- und Untertitelunterstützung',
        standards: 'Microsoft RIFF / OpenDML AVI 2.0',
      },
      pros: [
        'Einfacher Containeraufbau, abspielbar in fast jedem Desktop-Player (z. B. VLC)',
        'Unterstützt unkomprimierte Einzelbilder für verlustfreie lokale Videoerfassung',
        'Kompatibel mit zahlreichen älteren Kameras und Fachgeräten',
      ],
      cons: [
        'Keine native Wiedergabe in modernen Webbrowsern sowie auf iOS und Android',
        'Schwache Unterstützung für moderne Codecs (HEVC, AV1), VBR-Audio und B-Frames',
        'Sehr große Dateien sowie 2-GB-/4-GB-Grenzen bei klassischem AVI 1.0',
      ],
    },
  },

  MKV: {
    ru: {
      name: 'MKV',
      fullName: 'Matroska Multimedia Container',
      developer: 'Matroska.org (CoreCodec / Open Source)',
      year: '2002',
      definition: 'Формат MKV (Matroska) — открытый и не ограниченный патентами мультимедийный контейнер, построенный на гибком бинарном формате EBML (Extensible Binary Meta Language). Подобно матрешке, один файл MKV способен объединять практически неограниченное количество видеопотоков, звуковых дорожек (включая FLAC, DTS, Dolby TrueHD), сложных векторных субтитров, глав и обложек.',
      applications: 'Основной формат для хранения фильмов и сериалов в высоком разрешении (HD/4K/HDR Remux), многоязычных медиабиблиотек, записи экрана в OBS Studio (благодаря устойчивости к аварийному завершению записи) и медиацентров Plex, Kodi, Jellyfin.',
      technicalSpecs: {
        compression: 'Любые видеокодеки (H.264, H.265/HEVC, VP9, AV1) + аудио (AAC, MP3, Opus, FLAC, AC3, DTS)',
        bitDepthOrColor: '8-bit, 10-bit и 12-bit (HDR10+, Dolby Vision), произвольные цветовые пространства',
        sampleRateOrResolution: 'Без жестких ограничений: Full HD, 4K UHD, 8K при любых частотах кадров (VFR/CFR)',
        channelsOrAlpha: 'До десятков аудиодорожек (5.1/7.1 Lossless), субтитры SRT, ASS/SSA и PGS (Blu-ray)',
        standards: 'IETF RFC 9559 (Matroska Media Container Format) и RFC 8794 (EBML)',
      },
      pros: [
        'Свободный открытый стандарт: вмещает практически любые современные видео- и аудиокодеки',
        'Поддержка множества переводимых звуковых дорожек, глав и стилизованных субтитров ASS',
        'Отказоустойчивость при записи (поврежденный при сбое питания файл из OBS все равно открывается)',
        'Полное сохранение качества исходника без перекодирования при ремуксинге',
      ],
      cons: [
        'Не поддерживается напрямую в Safari/iOS Фото, многих браузерах и части встроенных мобильных плееров',
        'Не принимается большинством соцсетей и онлайн-редакторов без предварительной конвертации в MP4',
      ],
    },
    en: {
      name: 'MKV',
      fullName: 'Matroska Multimedia Container',
      developer: 'Matroska.org (Open Source Community)',
      year: '2002',
      definition: 'MKV (Matroska) is an open, royalty-free multimedia container based on EBML (Extensible Binary Meta Language). Engineered to hold an unlimited number of video streams, lossless or surround audio tracks, styled subtitles, chapters, and font attachments inside a single file, it serves as the foundation for high-end digital video archiving.',
      applications: 'Standard container for HD/4K Blu-ray remuxes, multi-language anime and cinema libraries, crash-resilient OBS Studio screen recordings, and home media servers such as Plex, Kodi, and Jellyfin.',
      technicalSpecs: {
        compression: 'Codec-agnostic: H.264, HEVC, VP9, AV1 video with AAC, MP3, Opus, FLAC, AC3, or DTS audio',
        bitDepthOrColor: '8-bit, 10-bit, and 12-bit HDR10+ / Dolby Vision with full metadata tagging',
        sampleRateOrResolution: 'Unrestricted resolutions (1080p, 4K UHD, 8K) with constant or variable frame rates',
        channelsOrAlpha: 'Multiple multi-channel audio streams (5.1/7.1), SRT, ASS/SSA, and PGS subtitles',
        standards: 'IETF RFC 9559 (Matroska Specification) & RFC 8794 (EBML)',
      },
      pros: [
        'Open, extensible standard supporting virtually every modern audio, video, and subtitle codec',
        'Bundles multiple language audio tracks, chapters, fonts, and cover art cleanly',
        'Resilient to incomplete writes during live recording crashes (ideal for OBS Studio)',
        'Supports lossless remuxing and direct audio extraction without video re-encoding',
      ],
      cons: [
        'Lacks universal native playback in mobile galleries, Safari/iOS, and many web browsers',
        'Often rejected by social networks and video editors until repackaged into MP4',
      ],
    },
    zh: {
      name: 'MKV',
      fullName: 'Matroska Multimedia Container',
      developer: 'Matroska.org（开源标准组织）',
      year: '2002',
      definition: 'MKV（Matroska 多媒体容器）是一种基于可扩展二进制元语言（EBML）构建的开源免版税封装格式。它能够在一个文件内同时容纳多条不同编码的视频流、无损或环绕声音轨、特效字幕、章节索引与字体附件，被誉为最强大的全能媒体容器之一。',
      applications: '广泛用于高清/4K 蓝光原盘重封装（Remux）、多语言影视与动漫收藏、OBS Studio 防损坏屏幕录制，以及 Plex、Kodi、Emby 和 Jellyfin 家庭媒体服务器。',
      technicalSpecs: {
        compression: '支持几乎所有编码：H.264/HEVC/VP9/AV1 视频 + AAC/MP3/Opus/FLAC/DTS 音频',
        bitDepthOrColor: '8-bit、10-bit 及 12-bit（HDR10+、杜比视界元数据）',
        sampleRateOrResolution: '无固定分辨率限制，全面支持 1080p、4K UHD 及 8K（CFR/VFR）',
        channelsOrAlpha: '支持数十条多声道音轨（5.1/7.1）以及 SRT、ASS/SSA、PGS 图形字幕',
        standards: 'IETF RFC 9559 (Matroska) 与 RFC 8794 (EBML)',
      },
      pros: [
        '完全开源免授权费，可灵活封装几乎所有现代音视频与字幕格式',
        '支持多语言配音切换、复杂 ASS 特效字幕、章节与内嵌字体',
        '容错性强，录制中途意外断电或崩溃后文件仍可正常恢复播放',
        '非常适合无损音轨提取及快速重封装转换',
      ],
      cons: [
        '苹果 iOS、Safari 及多数网页浏览器不直接支持原生播放 MKV',
        '社交平台与移动端剪辑软件通常要求先转换为 MP4',
      ],
    },
    es: {
      name: 'MKV',
      fullName: 'Matroska Multimedia Container',
      developer: 'Matroska.org (Código Abierto)',
      year: '2002',
      definition: 'MKV (Matroska) es un formato contenedor multimedia abierto y libre de patentes basado en el lenguaje binario EBML. Permite encapsular dentro de un solo archivo un número prácticamente ilimitado de pistas de video, múltiples idiomas de audio sin pérdida o envolvente, subtítulos avanzados, capítulos y carátulas.',
      applications: 'Muy utilizado en copias 4K/HDR, colecciones cinematográficas multilingües, grabaciones seguras en OBS Studio y servidores multimedia domésticos como Plex, Kodi y Jellyfin.',
      technicalSpecs: {
        compression: 'Compatible con H.264, HEVC, VP9, AV1 y audio AAC, MP3, Opus, FLAC, AC3 o DTS',
        bitDepthOrColor: '8-bit, 10-bit y 12-bit (HDR10+, Dolby Vision) con metadatos completos',
        sampleRateOrResolution: 'Sin restricciones fijas: 1080p, 4K UHD, 8K a tasa fija o variable (VFR)',
        channelsOrAlpha: 'Múltiples pistas 5.1/7.1 y subtítulos SRT, ASS/SSA o PGS integrados',
        standards: 'IETF RFC 9559 (Matroska) y RFC 8794 (EBML)',
      },
      pros: [
        'Estándar libre y extensible capaz de alojar casi cualquier códec moderno',
        'Ideal para múltiples pistas de idioma, capítulos y subtítulos estilizados',
        'Alta tolerancia a fallos durante grabaciones en vivo (como en OBS Studio)',
        'Permite extracción de audio y remuxing sin pérdida de calidad visual',
      ],
      cons: [
        'No cuenta con soporte nativo universal en iOS, Safari o editores sociales',
        'Suele requerir conversión a MP4 para reproducirse en smartphones sin apps externas',
      ],
    },
    de: {
      name: 'MKV',
      fullName: 'Matroska Multimedia Container',
      developer: 'Matroska.org (Open-Source-Projekt)',
      year: '2002',
      definition: 'MKV (Matroska) ist ein offener, lizenzfreier Multimedia-Container auf Basis von EBML (Extensible Binary Meta Language). Eine einzige MKV-Datei kann nahezu beliebig viele Videostreams, verlustfreie oder mehrkanalige Tonspuren, komplexe Untertitel, Kapitel und Schriftarten gemeinsam verwalten.',
      applications: 'Standardformat für HD-/4K-Blu-ray-Remuxe, mehrsprachige Filmarchive, absturzsichere OBS-Studio-Aufnahmen sowie Medienserver wie Plex, Kodi und Jellyfin.',
      technicalSpecs: {
        compression: 'Codec-unabhängig: H.264, HEVC, VP9, AV1 + Audio in AAC, MP3, Opus, FLAC, AC3, DTS',
        bitDepthOrColor: '8-Bit, 10-Bit und 12-Bit (HDR10+ / Dolby Vision)',
        sampleRateOrResolution: 'Unbegrenzte Auflösungen (Full HD, 4K UHD, 8K) mit fester oder variabler Bildrate',
        channelsOrAlpha: 'Zahlreiche Surround-Spuren (5.1/7.1) sowie SRT-, ASS/SSA- und PGS-Untertitel',
        standards: 'IETF RFC 9559 (Matroska) und RFC 8794 (EBML)',
      },
      pros: [
        'Offener Standard mit Unterstützung für nahezu alle modernen Video- und Audio-Codecs',
        'Ideal für mehrere Sprachfassungen, Kapitelmarken und gestaltete Untertitel',
        'Fehlertolerant bei Schreibabbrüchen während Live-Aufnahmen',
        'Ermöglicht verlustfreies Umpacken und direkte Audioextraktion',
      ],
      cons: [
        'Keine native Standardwiedergabe in iOS, Safari oder vielen Social-Media-Plattformen',
        'Muss für maximale Mobil- und Webkompatibilität oft in MP4 umgewandelt werden',
      ],
    },
  },

  WEBM: {
    ru: {
      name: 'WEBM',
      fullName: 'WebM Open Media Container',
      developer: 'Google / WebM Project',
      year: '2010',
      definition: 'Формат WEBM — открытый и свободный от патентных отчислений мультимедийный контейнер, созданный компанией Google специально для современного веба и тега HTML5 <video>. По своей структуре он является облегченным подмножеством контейнера Matroska (EBML) и ориентирован на эффективные открытые кодеки VP8, VP9 и AV1 в сочетании с аудио Vorbis или Opus.',
      applications: 'Широко используется для фонового видео на сайтах, потокового вещания YouTube и Twitch (VP9/AV1), видеозвонков WebRTC, записи экрана в браузерах, а также для легких зацикленных анимаций с прозрачностью на замену тяжелому GIF.',
      technicalSpecs: {
        compression: 'Видеокодеки VP8, VP9 или AV1 + высокоэффективное аудио Opus или Vorbis',
        bitDepthOrColor: '8-bit и 10-bit (VP9 Profile 2 / AV1 HDR), YUV 4:2:0 и YUVA с прозрачностью',
        sampleRateOrResolution: 'От веб-превью до 4K UHD и 8K HDR при 30–60 fps',
        channelsOrAlpha: 'Стерео и 5.1/7.1 Opus, нативная поддержка альфа-канала (VP8/VP9 Alpha)',
        standards: 'WebM Project Container Specification (профиль на базе EBML / Matroska)',
      },
      pros: [
        'Полностью свободен от патентных сборов и нативно воспроизводится в Chrome, Firefox, Edge и Safari',
        'Превосходная эффективность сжатия с кодеками VP9 и AV1 при малом весе файла',
        'Поддержка прозрачного фона (альфа-канала) прямо в веб-страницах без тяжелых GIF',
        'Идеальное качество звука при извлечении аудио в Opus/MP3 благодаря низким задержкам',
      ],
      cons: [
        'Более медленное программное кодирование (особенно VP9/AV1) на устройствах без аппаратного энкодера',
        'Старые офлайн-редакторы, устаревшие ТВ и iOS-приложения прошлых поколений могут не открывать WebM',
      ],
    },
    en: {
      name: 'WEBM',
      fullName: 'WebM Open Media Container',
      developer: 'Google / WebM Project',
      year: '2010',
      definition: 'WEBM is an open, royalty-free multimedia file format sponsored by Google and tailored specifically for HTML5 web video delivery. Built as a streamlined profile of the Matroska (EBML) container, it pairs open video codecs (VP8, VP9, AV1) with low-latency Vorbis or Opus audio.',
      applications: 'Powering HTML5 video playback across YouTube and modern websites, WebRTC real-time video streams, browser-based screen recorders, animated sticker loops, and transparent UI video overlays.',
      technicalSpecs: {
        compression: 'Royalty-free VP8, VP9, or AV1 video paired with Opus or Vorbis audio',
        bitDepthOrColor: '8-bit and 10-bit HDR (VP9 Profile 2 / AV1), YUV 4:2:0 and YUVA alpha support',
        sampleRateOrResolution: 'Scalable from lightweight web embeds to 4K UHD and 8K at 30–60 fps',
        channelsOrAlpha: 'Stereo and surround Opus audio; native Alpha channel transparency (VP8/VP9)',
        standards: 'WebM Project Specification (EBML / Matroska subset)',
      },
      pros: [
        'Completely royalty-free and natively supported across all major desktop and mobile browsers',
        'Superior compression efficiency using VP9 and AV1 compared to legacy H.264 bitstreams',
        'Supports alpha-channel transparency on the web as a lightweight alternative to GIF',
        'Pairs with Opus audio for crystal-clear voice and music streaming',
      ],
      cons: [
        'Software encoding in VP9/AV1 can be CPU-intensive on systems lacking hardware acceleration',
        'Limited native support in legacy video editors and older standalone hardware players',
      ],
    },
    zh: {
      name: 'WEBM',
      fullName: 'WebM Open Media Container',
      developer: 'Google / WebM Project',
      year: '2010',
      definition: 'WEBM 是由 Google 主导推出、专为 HTML5 网页视频设计的开源免版税多媒体容器格式。它在结构上基于 Matroska（EBML）的精简子集，专门用于封装开源高效的 VP8、VP9 与 AV1 视频流，以及低延迟的 Vorbis 或 Opus 音频流。',
      applications: '广泛应用于网站背景视频、YouTube 等流媒体平台的 VP9/AV1 分发、WebRTC 实时音视频通话、浏览器录屏以及替代传统 GIF 的网页透明背景动画。',
      technicalSpecs: {
        compression: 'VP8、VP9 或 AV1 视频编码 + Opus 或 Vorbis 音频编码',
        bitDepthOrColor: '8-bit 与 10-bit HDR（VP9 Profile 2 / AV1），支持 YUV 4:2:0 及 YUVA 透明通道',
        sampleRateOrResolution: '覆盖轻量网页嵌入直至 4K UHD 与 8K 分辨率（30–60 fps）',
        channelsOrAlpha: '立体声及多声道 Opus 音频，原生支持视频 Alpha 透明通道',
        standards: 'WebM Project Container Specification（基于 EBML / Matroska 子集）',
      },
      pros: [
        '完全免除专利授权费，被 Chrome、Firefox、Edge 及新版 Safari 原生支持',
        '依托 VP9 与 AV1 编码，在同等画质下文件体积比传统格式更小',
        '网页中支持透明背景视频播放，比 GIF 更清晰且体积小得多',
        '搭配 Opus 音轨可实现高保真音乐与低延迟语音还原',
      ],
      cons: [
        '在缺乏硬件加速的设备上，VP9/AV1 软件编码耗时较长',
        '部分传统非编软件、老旧电视与早期离线播放器可能无法识别',
      ],
    },
    es: {
      name: 'WEBM',
      fullName: 'WebM Open Media Container',
      developer: 'Google / WebM Project',
      year: '2010',
      definition: 'WEBM es un formato contenedor multimedia abierto y libre de regalías impulsado por Google específicamente para la reproducción HTML5 en la web. Basado en un perfil optimizado de Matroska (EBML), combina los códecs de video abiertos VP8, VP9 y AV1 con audio Vorbis u Opus.',
      applications: 'Muy utilizado en reproductores web HTML5 y plataformas como YouTube, videollamadas WebRTC, grabadores de pantalla en el navegador y animaciones web ligeras con transparencia.',
      technicalSpecs: {
        compression: 'Video abierto VP8, VP9 o AV1 junto con pistas de audio Opus o Vorbis',
        bitDepthOrColor: '8-bit y 10-bit HDR (VP9 Profile 2 / AV1), soporte de canal alfa YUVA',
        sampleRateOrResolution: 'Desde miniaturas web hasta 4K UHD y 8K entre 30 y 60 fps',
        channelsOrAlpha: 'Audio Opus estéreo/envolvente y transparencia alfa nativa en VP8/VP9',
        standards: 'WebM Project Specification (perfil EBML / Matroska)',
      },
      pros: [
        'Libre de patentes y compatible de forma nativa con los principales navegadores modernos',
        'Alta eficiencia de compresión con VP9 y AV1 para cargas web ultrarrápidas',
        'Soporta transparencia mediante canal alfa como alternativa superior al formato GIF',
        'Excelente fidelidad sonora gracias al códec Opus integrado',
      ],
      cons: [
        'La codificación por software en VP9/AV1 exige más CPU si no hay aceleración GPU',
        'Menor compatibilidad directa en software de edición antiguo o reproductores heredados',
      ],
    },
    de: {
      name: 'WEBM',
      fullName: 'WebM Open Media Container',
      developer: 'Google / WebM Project',
      year: '2010',
      definition: 'WEBM ist ein offenes, lizenzfreies Multimedia-Containerformat, das von Google speziell für HTML5-Webvideos entwickelt wurde. Als schlanke Teilmenge des Matroska-Containers (EBML) kombiniert es offene Videocodecs wie VP8, VP9 und AV1 mit den effizienten Audiocodecs Vorbis und Opus.',
      applications: 'Eingesetzt für HTML5-Website-Videos, YouTube-Streams (VP9/AV1), WebRTC-Videokonferenzen, Browser-Screenrecorder sowie leichte Web-Animationen mit Transparenz.',
      technicalSpecs: {
        compression: 'Lizenzfreie Videocodecs VP8, VP9 oder AV1 + Opus- bzw. Vorbis-Audio',
        bitDepthOrColor: '8-Bit und 10-Bit HDR (VP9 Profile 2 / AV1), YUV 4:2:0 sowie YUVA-Alpha',
        sampleRateOrResolution: 'Von kompakten Web-Clips bis 4K UHD und 8K bei 30–60 fps',
        channelsOrAlpha: 'Stereo- und Surround-Opus; nativer Alphakanal für Transparenzen',
        standards: 'WebM Project Specification (EBML-/Matroska-Profil)',
      },
      pros: [
        'Vollständig patentfrei und nativ in allen modernen Webbrowsern lauffähig',
        'Hervorragende Kompressionseffizienz durch VP9 und AV1 bei geringer Dateigröße',
        'Unterstützt Alphakanal-Transparenz als moderne Alternative zu animierten GIFs',
        'Hohe Audioqualität dank Opus-Tonspur mit niedriger Latenz',
      ],
      cons: [
        'Software-Kodierung von VP9/AV1 benötigt ohne GPU-Unterstützung mehr Rechenzeit',
        'Ältere Schnittprogramme und ältere Hardware-Player erkennen WebM teilweise nicht',
      ],
    },
  },

  M4A: {
    ru: {
      name: 'M4A',
      fullName: 'MPEG-4 Audio Container',
      developer: 'Apple Inc. / ISO MPEG',
      year: '2003',
      definition: 'Формат M4A (MPEG-4 Audio) — аудиоверсия контейнера MP4 (ISOBMFF), созданная для хранения исключительно звуковых дорожек и обложек без видеопотока. Внутри M4A обычно используется высокоэффективное сжатие с потерями AAC (Advanced Audio Coding) либо фирменный кодек Apple без потерь ALAC (Apple Lossless Audio Codec).',
      applications: 'Широко применяется в экосистеме Apple (iTunes, Apple Music, диктофон iOS «Голосовые заметки»), при публикации подкастов, аудиокниг, а также в мобильных диктофонах Android и стриминговых сервисах.',
      technicalSpecs: {
        compression: 'AAC (с потерями, 128–320 kbps) или ALAC (без потерь, Lossless)',
        bitDepthOrColor: '16-bit и 24-bit (для ALAC и Hi-Res мастер-записей)',
        sampleRateOrResolution: '44.1 kHz, 48 kHz, до 96 kHz / 192 kHz в ALAC',
        channelsOrAlpha: 'Моно (для речи и диктофона), Стерео 2.0, пространственный звук 5.1',
        standards: 'ISO/IEC 14496-14 (MP4 Audio-only extension .m4a)',
      },
      pros: [
        'Лучшее качество звука при меньшем битрейте по сравнению со старым MP3',
        'Полная нативная поддержка на всех устройствах iPhone, iPad, Mac и современных браузерах',
        'Удобное хранение ID3/MP4-тегов, глав аудиокниг и встроенных обложек альбомов',
        'Поддержка как компактного сжатия AAC, так и 100% оригинального качества в ALAC',
      ],
      cons: [
        'Старые автомобильные магнитолы, недорогие MP3-плееры и автоответчики часто не читают M4A',
        'Часть аудиоредакторов прошлых поколений требует плагины или конвертации в MP3/WAV',
      ],
    },
    en: {
      name: 'M4A',
      fullName: 'MPEG-4 Audio Container',
      developer: 'Apple Inc. / ISO MPEG',
      year: '2003',
      definition: 'M4A (MPEG-4 Audio) is an audio-only extension of the MP4 (ISOBMFF) multimedia container popularized by Apple to separate pure sound files from video tracks. Inside the container, it stores either perceptual lossy AAC (Advanced Audio Coding) streams or lossless ALAC (Apple Lossless Audio Codec) audio alongside rich metadata.',
      applications: 'Standard format for Apple Voice Memos on iPhone, iTunes/Apple Music downloads, podcast publishing, digital audiobooks, and modern voice recording apps on iOS and macOS.',
      technicalSpecs: {
        compression: 'AAC (lossy, 128–320 kbps) or ALAC (Apple Lossless)',
        bitDepthOrColor: '16-bit standard and 24-bit Hi-Res support (ALAC)',
        sampleRateOrResolution: '44.1 kHz, 48 kHz, and up to 96 kHz / 192 kHz in ALAC',
        channelsOrAlpha: 'Mono (voice memos), Stereo 2.0, and multi-channel surround',
        standards: 'ISO/IEC 14496-14 (MPEG-4 Part 14 audio-only container)',
      },
      pros: [
        'Delivers noticeably cleaner sound than MP3 at identical or lower bitrates',
        'Native playback across all Apple devices, Windows 10/11, Android, and browsers',
        'Supports chapter markers, lyrics, and embedded album artwork cleanly',
        'Flexible container supporting both compact AAC and bit-exact ALAC',
      ],
      cons: [
        'Legacy car stereos, USB speakers, and basic MP3 players frequently require MP3 instead',
        'Some older audio tools and transcription portals do not accept raw M4A uploads',
      ],
    },
    zh: {
      name: 'M4A',
      fullName: 'MPEG-4 Audio Container',
      developer: 'Apple Inc. / ISO MPEG',
      year: '2003',
      definition: 'M4A（MPEG-4 音频容器）是苹果公司推广的纯音频版 MP4（ISOBMFF）封装格式，专门用于区分纯声音文件与视频文件。其内部通常封装高效的有损 AAC 音频流，或苹果自研的 ALAC（Apple Lossless）无损音频流及专辑封面元数据。',
      applications: '广泛用于 iPhone“语音备忘录”录音、Apple Music / iTunes 音频分发、播客制作、有声书章节封装及移动端录音软件。',
      technicalSpecs: {
        compression: 'AAC（有损压缩，128–320 kbps）或 ALAC（无损压缩）',
        bitDepthOrColor: '支持 16-bit 标准位深及 24-bit 高解析度（ALAC）',
        sampleRateOrResolution: '44.1 kHz、48 kHz，ALAC 模式下最高支持 192 kHz',
        channelsOrAlpha: '单声道（语音备忘录）、立体声 2.0 及多声道音频',
        standards: 'ISO/IEC 14496-14 (MPEG-4 纯音频扩展规范)',
      },
      pros: [
        '在相同或更低码率下，音质与高频还原度优于传统 MP3',
        '在 iOS、macOS、Windows 10/11、Android 及现代浏览器中原生畅通播放',
        '支持章节标签、歌词及高分辨率内嵌封面图片',
        '同时兼容高压缩 AAC 与无损音质 ALAC',
      ],
      cons: [
        '老旧车载音响、传统随身 MP3 播放器及部分办公系统仅识别 MP3',
        '部分传统音频编辑软件或语音转文字平台无法直接导入 M4A',
      ],
    },
    es: {
      name: 'M4A',
      fullName: 'MPEG-4 Audio Container',
      developer: 'Apple Inc. / ISO MPEG',
      year: '2003',
      definition: 'M4A (MPEG-4 Audio) es la variante exclusiva de audio del contenedor MP4 (ISOBMFF), popularizada por Apple para almacenar música y grabaciones de voz sin pistas de video. Puede alojar audio comprimido con pérdida AAC o audio sin pérdida mediante el códec ALAC (Apple Lossless Audio Codec).',
      applications: 'Formato predeterminado en Notas de Voz de iPhone, descargas de iTunes, podcasts, audiolibros con capítulos y aplicaciones móviles de grabación moderna.',
      technicalSpecs: {
        compression: 'AAC (con pérdida, 128–320 kbps) o ALAC (sin pérdida)',
        bitDepthOrColor: '16-bit estándar y 24-bit Hi-Res en pistas ALAC',
        sampleRateOrResolution: '44.1 kHz, 48 kHz y hasta 192 kHz en modo ALAC',
        channelsOrAlpha: 'Mono (grabaciones de voz), Estéreo 2.0 y audio multicanal',
        standards: 'ISO/IEC 14496-14 (MPEG-4 Audio)',
      },
      pros: [
        'Mayor fidelidad sonora que MP3 a igualdad de tamaño de archivo',
        'Soporte nativo completo en iOS, macOS, Android y navegadores actuales',
        'Permite integrar marcadores de capítulos, letras y carátulas de álbum',
        'Admite tanto compresión eficiente AAC como preservación exacta ALAC',
      ],
      cons: [
        'Equipos de sonido antiguos, radios de coche y reproductores USB básicos no lo leen',
        'Algunas plataformas de transcripción y editores clásicos exigen MP3 o WAV',
      ],
    },
    de: {
      name: 'M4A',
      fullName: 'MPEG-4 Audio Container',
      developer: 'Apple Inc. / ISO MPEG',
      year: '2003',
      definition: 'M4A (MPEG-4 Audio) ist die reine Audio-Variante des MP4-Containers (ISOBMFF), die von Apple etabliert wurde, um Audiodateien eindeutig von Videodateien zu trennen. Der Container enthält meist verlustbehaftetes AAC-Audio oder verlustfreies ALAC (Apple Lossless Audio Codec) samt Metadaten.',
      applications: 'Standardformat für iPhone-Sprachmemos, iTunes-Musikbibliotheken, Podcasts, Hörbücher mit Kapitelmarken sowie moderne mobile Aufnahme-Apps.',
      technicalSpecs: {
        compression: 'AAC (verlustbehaftet, 128–320 kbps) oder ALAC (verlustfrei)',
        bitDepthOrColor: '16-Bit Standard und 24-Bit Hi-Res (ALAC)',
        sampleRateOrResolution: '44.1 kHz, 48 kHz und bis zu 192 kHz bei ALAC',
        channelsOrAlpha: 'Mono (Sprachaufnahmen), Stereo 2.0 und Mehrkanalton',
        standards: 'ISO/IEC 14496-14 (MPEG-4 Part 14 Audio-Container)',
      },
      pros: [
        'Klarerer Klang als MP3 bei gleicher oder sogar geringerer Dateigröße',
        'Native Unterstützung unter iOS, macOS, Windows, Android und im Webbrowser',
        'Unterstützt Kapitelmarken, Liedtexte und hochauflösende Albumcover',
        'Flexibel einsetzbar für kompaktes AAC ebenso wie für verlustfreies ALAC',
      ],
      cons: [
        'Ältere Autoradios, einfache USB-Speaker und klassische MP3-Player scheitern oft an M4A',
        'Manche ältere Schnittprogramme erwarten stattdessen MP3 oder WAV',
      ],
    },
  },

  FLAC: {
    ru: {
      name: 'FLAC',
      fullName: 'Free Lossless Audio Codec',
      developer: 'Josh Coalson / Xiph.Org Foundation',
      year: '2001',
      definition: 'Формат FLAC (Free Lossless Audio Codec) — открытый и свободный аудиокодек сжатия без потерь, который уменьшает объем несжатой студийной фонограммы (WAV/PCM) примерно на 40–55% при сохранении побитовой точности оригинала. При воспроизведении декодер восстанавливает исходную звуковую волну с точностью до последнего бита.',
      applications: 'Эталонный выбор для аудиофилов, цифровых Hi-Res магазинов (Qobuz, Bandcamp, Tidal), резервного копирования коллекций CD и винила, мастеринга и архивирования звуковых фондов.',
      technicalSpecs: {
        compression: 'Сжатие без потерь (Lossless, уровни 0–8), экономия места 40–55% относительно WAV',
        bitDepthOrColor: 'От 4 до 32 бит на сэмпл (стандартно 16-bit CD и 24-bit Studio Master)',
        sampleRateOrResolution: 'От 1 Hz до 655 kHz (типично 44.1 / 48 / 96 / 192 kHz)',
        channelsOrAlpha: 'До 8 независимых каналов (Моно, Стерео, 5.1 / 7.1 Surround)',
        standards: 'IETF RFC 9639 (FLAC Specification) / Xiph.Org Open Standard',
      },
      pros: [
        '100% побитовое сохранение студийного оригинала без малейших акустических потерь',
        'Значительно меньший размер файла по сравнению с несжатым WAV или AIFF',
        'Встроенная контрольная сумма MD5 для проверки целостности фонотеки',
        'Свободный открытый формат с поддержкой тегов Vorbis Comment и обложек альбомов',
      ],
      cons: [
        'В 5–10 раз тяжелее MP3 (одна композиция занимает 25–120 МБ), что критично для мобильной памяти',
        'Старые бытовые плееры и часть облачных мессенджеров требуют конвертации в MP3',
      ],
    },
    en: {
      name: 'FLAC',
      fullName: 'Free Lossless Audio Codec',
      developer: 'Josh Coalson / Xiph.Org Foundation',
      year: '2001',
      definition: 'FLAC (Free Lossless Audio Codec) is an open-source, royalty-free audio format that compresses uncompressed PCM sound by 40–55% without discarding a single bit of musical information. During playback, the decoded audio stream is bit-for-bit identical to the original studio master.',
      applications: 'Preferred archive format for audiophiles, Hi-Res music stores (Bandcamp, Qobuz, HDtracks), CD ripping libraries, broadcast archives, and mastering backups.',
      technicalSpecs: {
        compression: 'Mathematically lossless compression (levels 0–8), ~50% smaller than WAV',
        bitDepthOrColor: '4 to 32 bits per sample (commonly 16-bit CD and 24-bit Studio Hi-Res)',
        sampleRateOrResolution: 'Up to 655 kHz (standard 44.1 kHz, 48 kHz, 96 kHz, 192 kHz)',
        channelsOrAlpha: '1 to 8 discrete channels (Mono, Stereo, 5.1 / 7.1 Surround)',
        standards: 'IETF RFC 9639 (Free Lossless Audio Codec) / Xiph.Org',
      },
      pros: [
        'Bit-exact studio fidelity with zero compression artifacts or frequency cutoff',
        'Cuts storage requirements nearly in half compared to uncompressed WAV/AIFF',
        'Includes built-in MD5 audio checksums to verify long-term archive integrity',
        'Rich metadata support (Vorbis Comments, cue sheets, and embedded cover art)',
      ],
      cons: [
        'Files remain 5–10× larger than 320 kbps MP3, consuming mobile storage quickly',
        'Many portable devices, car head units, and messaging apps prefer compact MP3 files',
      ],
    },
    zh: {
      name: 'FLAC',
      fullName: 'Free Lossless Audio Codec',
      developer: 'Josh Coalson / Xiph.Org Foundation',
      year: '2001',
      definition: 'FLAC（免费无损音频编解码器）是一种开源免版税的无损压缩音频格式，能够在不丢失任何采样信息的前提下，将原始 WAV/PCM 母带文件体积压缩 40% 至 55%。播放解码时可逐比特精确还原原始声波。',
      applications: '广泛用于 Hi-Fi 发烧友音乐收藏、高清无损音乐平台（如 Bandcamp、Qobuz）、CD 无损抓轨备份、广播电台资料归档以及后期母带保存。',
      technicalSpecs: {
        compression: '数学意义上的无损压缩（0–8 压缩等级），体积约为 WAV 的一半',
        bitDepthOrColor: '支持 4–32 bit（常见 16-bit CD 音质与 24-bit 录音室母带）',
        sampleRateOrResolution: '最高支持 655 kHz（常用 44.1 / 48 / 96 / 192 kHz）',
        channelsOrAlpha: '支持 1 至 8 独立声道（单声道、立体声及 5.1 / 7.1 环绕声）',
        standards: 'IETF RFC 9639 (FLAC 规范) / Xiph.Org 开源标准',
      },
      pros: [
        '100% 逐比特无损保留录音室原声细节，无任何高频裁剪或失真',
        '相比未压缩的 WAV / AIFF 格式可节省近一半存储空间',
        '内置 MD5 校验和，便于长期归档并验证音频数据完整性',
        '完善支持 Vorbis Comment 标签、分轨 Cue 信息与高清封面嵌入',
      ],
      cons: [
        '单曲体积通常是 320 kbps MP3 的 5–10 倍，占用较多手机容量与流量',
        '部分传统车载主机、入门随身听与社交平台仍要求转换为 MP3',
      ],
    },
    es: {
      name: 'FLAC',
      fullName: 'Free Lossless Audio Codec',
      developer: 'Josh Coalson / Xiph.Org Foundation',
      year: '2001',
      definition: 'FLAC (Free Lossless Audio Codec) es un códec de audio abierto y sin pérdida que reduce el tamaño de archivos PCM originales entre un 40% y un 55% sin eliminar ninguna información sonora. Al reproducirse, reconstruye exactamente bit por bit el audio maestro original.',
      applications: 'Estándar predilecto para audiófilos, tiendas de música en alta resolución (Bandcamp, Qobuz), copias de seguridad de CDs y archivos radiofónicos profesionales.',
      technicalSpecs: {
        compression: 'Compresión sin pérdida (Lossless, niveles 0–8), ~50% más ligero que WAV',
        bitDepthOrColor: '4 a 32 bits por muestra (habitual 16-bit CD y 24-bit Hi-Res)',
        sampleRateOrResolution: 'Hasta 655 kHz (típico 44.1, 48, 96 y 192 kHz)',
        channelsOrAlpha: 'Hasta 8 canales discretos (Mono, Estéreo, 5.1 / 7.1 Surround)',
        standards: 'IETF RFC 9639 (FLAC) / Xiph.Org Foundation',
      },
      pros: [
        'Fidelidad bit a bit idéntica al máster de estudio sin artefactos de compresión',
        'Ahorra casi la mitad de espacio respecto a WAV o AIFF sin comprimir',
        'Incluye suma de verificación MD5 interna para garantizar integridad del archivo',
        'Amplio soporte para etiquetas de metadatos y carátulas incrustadas',
      ],
      cons: [
        'Archivos entre 5 y 10 veces más grandes que un MP3 estándar',
        'Incompatibilidad parcial en reproductores antiguos o sistemas automotrices básicos',
      ],
    },
    de: {
      name: 'FLAC',
      fullName: 'Free Lossless Audio Codec',
      developer: 'Josh Coalson / Xiph.Org Foundation',
      year: '2001',
      definition: 'FLAC (Free Lossless Audio Codec) ist ein offenes, lizenzfreies Audiokompressionsverfahren ohne Qualitätsverlust. Es verkleinert unkomprimierte PCM-Aufnahmen (WAV) um rund 40 bis 55 Prozent, während bei der Wiedergabe der exakte Bitstream des Studio-Masters wiederhergestellt wird.',
      applications: 'Bevorzugtes Format für Audiophile, Hi-Res-Downloadportale (Bandcamp, Qobuz), verlustfreie CD-Archivierungen, Rundfunkarchive und Tonstudios.',
      technicalSpecs: {
        compression: 'Verlustfreie Kompression (Stufen 0–8), rund 50 % kleiner als WAV',
        bitDepthOrColor: '4 bis 32 Bit pro Sample (typisch 16-Bit CD und 24-Bit Studio-Hi-Res)',
        sampleRateOrResolution: 'Bis zu 655 kHz (gängig 44.1, 48, 96 und 192 kHz)',
        channelsOrAlpha: '1 bis 8 diskrete Kanäle (Mono, Stereo, 5.1 / 7.1 Surround)',
        standards: 'IETF RFC 9639 (FLAC-Spezifikation) / Xiph.Org Foundation',
      },
      pros: [
        'Bitgenaue Studioqualität ohne jegliche Kompressionsartefakte',
        'Halbiert den Speicherbedarf nahezu im Vergleich zu unkomprimiertem WAV/AIFF',
        'Integrierte MD5-Prüfsummen sichern langfristige Archivintegrität',
        'Volle Unterstützung für Metadaten-Tags und eingebettete Coverbilder',
      ],
      cons: [
        'Dateien bleiben 5- bis 10-mal größer als 320-kbps-MP3s',
        'Ältere Autoradios und manche Mobil-Apps erfordern eine Konvertierung nach MP3',
      ],
    },
  },

  OGG: {
    ru: {
      name: 'OGG',
      fullName: 'Ogg Vorbis Audio Container',
      developer: 'Xiph.Org Foundation',
      year: '2000',
      definition: 'Формат OGG — открытый мультимедийный контейнер от некоммерческой организации Xiph.Org Foundation, наиболее известный в сочетании с аудиокодеком с потерями Vorbis (Ogg Vorbis) или сверхэффективным Opus. Созданный как свободная от патентов альтернатива MP3 и AAC, он обеспечивает чистое звучание и поддержку потокового вещания.',
      applications: 'Массово применяется в игровой индустрии (Unity, Unreal Engine, Minecraft, GTA) для фоновой музыки и звуковых эффектов, в веб-сервисе Spotify (потоковое аудио Ogg Vorbis), голосовых сообщениях мессенджеров (Telegram/WhatsApp с Opus в контейнере OGG) и открытой библиотеке Википедии.',
      technicalSpecs: {
        compression: 'Психоакустическое сжатие с потерями Vorbis (VBR q-1..q10) или Opus',
        bitDepthOrColor: 'Плавающая точка 32-bit float при декодировании для высокой динамики',
        sampleRateOrResolution: 'От 8 kHz (голос) до 44.1 / 48 / 96 / 192 kHz',
        channelsOrAlpha: 'До 255 каналов (Моно, Стерео, 5.1 Surround), бесшовное зацикливание (Gapless)',
        standards: 'IETF RFC 3533 (Ogg Encapsulation Format) и RFC 5334',
      },
      pros: [
        'Полностью открытый стандарт без лицензионных отчислений, любимый разработчиками игр',
        'Более высокое качество звука на средних битрейтах (96–192 kbps) по сравнению с MP3',
        'Нативная поддержка бесшовного зацикливания (без щелчков в паузах) и до 255 каналов',
      ],
      cons: [
        'Не воспроизводится встроенным плеером Apple iOS/Safari в классическом варианте Vorbis без сторонних приложений',
        'Хуже поддерживается старыми аппаратными MP3-плеерами и бытовыми музыкальными центрами',
      ],
    },
    en: {
      name: 'OGG',
      fullName: 'Ogg Vorbis Audio Container',
      developer: 'Xiph.Org Foundation',
      year: '2000',
      definition: 'OGG is an open, patent-free multimedia container maintained by the Xiph.Org Foundation, most commonly paired with the Vorbis perceptual audio codec (or modern Opus streams). Engineered as a free alternative to proprietary MP3 and AAC formats, it delivers crisp psychoacoustic compression and sample-accurate looping.',
      applications: 'Widely embedded inside video game engines (Unity, Unreal Engine, Minecraft), Spotify desktop audio streams, Wikimedia Commons media libraries, and voice-note containers.',
      technicalSpecs: {
        compression: 'Vorbis variable-bitrate perceptual coding (~45–500 kbps) or Opus',
        bitDepthOrColor: 'Floating-point internal representation (32-bit float decoding)',
        sampleRateOrResolution: '8 kHz speech through 44.1 / 48 / 96 / 192 kHz audio',
        channelsOrAlpha: 'Up to 255 discrete channels with native gapless playback and looping',
        standards: 'IETF RFC 3533 (Ogg Container) & RFC 5334',
      },
      pros: [
        '100% open-source and royalty-free, making it a staple for games and web projects',
        'Outperforms legacy MP3 in perceptual quality at low and medium bitrates',
        'Supports true gapless playback without padding silence at track boundaries',
      ],
      cons: [
        'Lacks native out-of-the-box playback in Apple Safari, iOS Music, and QuickTime',
        'Ignored by many older hardware MP3 players and automotive infotainment units',
      ],
    },
    zh: {
      name: 'OGG',
      fullName: 'Ogg Vorbis Audio Container',
      developer: 'Xiph.Org Foundation',
      year: '2000',
      definition: 'OGG 是由 Xiph.Org 基金会维护的开源免专利多媒体封装格式，最常用于封装 Vorbis 有损音频流（Ogg Vorbis）或现代低延迟 Opus 语音流。它作为 MP3 与 AAC 的开源替代方案而诞生，具备优秀的心理声学压缩效率。',
      applications: '广泛应用于游戏引擎音效与背景音乐（Unity、Unreal、Minecraft）、Spotify 桌面端流媒体、维基百科音频资源库以及即时通讯软件语音消息容器。',
      technicalSpecs: {
        compression: 'Vorbis 可变码率有损编码（约 45–500 kbps）或 Opus 编码',
        bitDepthOrColor: '解码内部采用 32-bit 浮点精度运算',
        sampleRateOrResolution: '8 kHz 语音至 44.1 / 48 / 96 / 192 kHz 高采样音频',
        channelsOrAlpha: '最高支持 255 声道，并原生支持无缝循环播放（Gapless）',
        standards: 'IETF RFC 3533 (Ogg 封装格式) 与 RFC 5334',
      },
      pros: [
        '完全免费开源且无专利限制，是游戏开发与开源软件的首选音频格式',
        '在 96–192 kbps 中低码率区间音质表现优于同码率的 MP3',
        '支持真正意义上的无缝循环衔接，无首尾静音间隙',
      ],
      cons: [
        '苹果 iOS、Safari 浏览器及 QuickTime 默认不支持直接播放 Ogg Vorbis',
        '多数老式随身播放器与传统车载音响无法直接识别 .ogg 文件',
      ],
    },
    es: {
      name: 'OGG',
      fullName: 'Ogg Vorbis Audio Container',
      developer: 'Xiph.Org Foundation',
      year: '2000',
      definition: 'OGG es un formato contenedor multimedia abierto y libre de patentes desarrollado por Xiph.Org Foundation, utilizado principalmente junto al códec de audio Vorbis (Ogg Vorbis) o Opus. Fue concebido como alternativa libre frente a formatos propietarios como MP3 y AAC.',
      applications: 'Muy habitual en motores de videojuegos (Unity, Unreal Engine, Minecraft), transmisión de música en Spotify, bibliotecas abiertas de Wikimedia y notas de voz.',
      technicalSpecs: {
        compression: 'Compresión psicoacústica con pérdida Vorbis (VBR ~45–500 kbps) u Opus',
        bitDepthOrColor: 'Decodificación interna de precisión flotante de 32-bit',
        sampleRateOrResolution: 'Desde 8 kHz hasta 44.1, 48, 96 y 192 kHz',
        channelsOrAlpha: 'Hasta 255 canales con reproducción continua sin pausas (Gapless)',
        standards: 'IETF RFC 3533 (Formato Ogg) y RFC 5334',
      },
      pros: [
        'Estándar completamente abierto y sin regalías para desarrolladores',
        'Mayor claridad sonora que MP3 en tasas de bits bajas e intermedias',
        'Permite bucles sin cortes ni silencios añadidos al inicio o final',
      ],
      cons: [
        'No es compatible de forma nativa con Apple iOS, Safari ni QuickTime',
        'Muchos reproductores MP3 físicos y estéreos de coche no lo reconocen',
      ],
    },
    de: {
      name: 'OGG',
      fullName: 'Ogg Vorbis Audio Container',
      developer: 'Xiph.Org Foundation',
      year: '2000',
      definition: 'OGG ist ein offenes, patentfreies Multimedia-Containerformat der Xiph.Org Foundation, das meist zusammen mit dem Audiocodec Vorbis (Ogg Vorbis) oder Opus eingesetzt wird. Als lizenzfreie Alternative zu MP3 und AAC bietet es effiziente psychoakustische Kompression und nahtlose Loops.',
      applications: 'Weit verbreitet in Spiele-Engines (Unity, Unreal Engine, Minecraft), beim Spotify-Desktop-Streaming, in Wikimedia Commons sowie bei Messenger-Sprachnachrichten.',
      technicalSpecs: {
        compression: 'Verlustbehaftete Vorbis-VBR-Kodierung (~45–500 kbps) oder Opus',
        bitDepthOrColor: '32-Bit-Gleitkomma-Genauigkeit bei der Dekodierung',
        sampleRateOrResolution: '8 kHz bis 44.1, 48, 96 und 192 kHz',
        channelsOrAlpha: 'Bis zu 255 Kanäle sowie echte lückenlose Wiedergabe (Gapless)',
        standards: 'IETF RFC 3533 (Ogg-Container) und RFC 5334',
      },
      pros: [
        'Vollständig frei von Patentgebühren und ideal für Spiele- und Webentwicklung',
        'Bessere Klangtreue als MP3 bei niedrigen und mittleren Bitraten',
        'Unterstützt nahtlose Schleifen ohne künstliche Stille an den Track-Grenzen',
      ],
      cons: [
        'Keine native Standardwiedergabe in Apple Safari, iOS Musik und QuickTime',
        'Ältere MP3-Hardwareplayer und Autoradios unterstützen das Format oft nicht',
      ],
    },
  },

  AAC: {
    ru: {
      name: 'AAC',
      fullName: 'Advanced Audio Coding',
      developer: 'MPEG Consortium (Fraunhofer IIS, Dolby, Sony, AT&T)',
      year: '1997',
      definition: 'Формат AAC (Advanced Audio Coding) — стандартизированный алгоритм аудиосжатия с потерями, созданный консорциумом ведущих акустических лабораторий (Fraunhofer IIS, Dolby, Sony) в качестве прямого технологического преемника MP3. Благодаря более совершенной психоакустической модели и фильтрам MDCT он сохраняет верхние частоты и прозрачность звука при заметно меньшем битрейте.',
      applications: 'Основной звуковой кодек для видеоконтейнеров MP4/MOV, потоковых платформ YouTube и Apple Music, цифрового телевидения DVB-T2, консолей PlayStation/Nintendo, а также беспроводных наушников по протоколу Bluetooth AAC.',
      technicalSpecs: {
        compression: 'Психоакустическое сжатие с потерями (AAC-LC, HE-AAC v1/v2), 64–320 kbps',
        bitDepthOrColor: 'Плавающая точность обработки, динамический диапазон свыше 100 дБ',
        sampleRateOrResolution: 'От 8 kHz до 96 kHz (стандартно 44.1 kHz и 48 kHz)',
        channelsOrAlpha: 'До 48 полнодиапазонных каналов (Моно, Стерео 2.0, 5.1 и 7.1 Surround)',
        standards: 'ISO/IEC 13818-7 (MPEG-2 AAC) и ISO/IEC 14496-3 (MPEG-4 Audio)',
      },
      pros: [
        'Заметно более чистое и детальное звучание при 128–192 kbps, чем у MP3 на том же битрейте',
        'Поддержка широкого частотного диапазона и до 48 каналов в спецификации стандарта',
        'Высокая энергоэффективность аппаратного декодирования на смартфонах и Bluetooth-гарнитурах',
      ],
      cons: [
        'Сырой поток .aac (ADTS) хуже работает с ID3-тегами и перемоткой, чем контейнер .m4a или .mp3',
        'Некоторые устаревшие офлайн-устройства, автомагнитолы и диктофоны поддерживают только MP3',
      ],
    },
    en: {
      name: 'AAC',
      fullName: 'Advanced Audio Coding',
      developer: 'MPEG Consortium (Fraunhofer IIS, Dolby, Sony, AT&T)',
      year: '1997',
      definition: 'AAC (Advanced Audio Coding) is an international lossy audio compression standard engineered by Fraunhofer IIS, Dolby, Sony, and AT&T as the successor to MP3. Using an improved filter bank and temporal noise shaping, AAC preserves crisp high frequencies and stereo imaging at significantly lower bitrates than MP3.',
      applications: 'Default audio codec for YouTube, Apple Music, MP4/MOV video files, digital broadcasting (DVB/DAB+), PlayStation and Nintendo consoles, and Bluetooth wireless audio.',
      technicalSpecs: {
        compression: 'Perceptual lossy coding (AAC-LC, HE-AAC v1/v2), typically 96–320 kbps',
        bitDepthOrColor: 'High-precision MDCT transform coding (32-bit internal audio pipeline)',
        sampleRateOrResolution: '8 kHz to 96 kHz (commonly 44.1 kHz and 48 kHz)',
        channelsOrAlpha: 'Up to 48 full-bandwidth audio channels (Mono, Stereo, 5.1, 7.1)',
        standards: 'ISO/IEC 13818-7 (MPEG-2 Part 7) & ISO/IEC 14496-3 (MPEG-4 Part 3)',
      },
      pros: [
        'Audibly superior clarity over MP3 at equal bitrates below 192 kbps',
        'Supports up to 48 audio channels and sample rates up to 96 kHz',
        'Hardware-decoded natively by virtually all modern smartphones and streaming apps',
      ],
      cons: [
        'Raw .aac (ADTS) files lack rich container metadata and accurate seeking compared to MP3 or M4A',
        'Older USB players, car stereos, and legacy software may only recognize MP3 or WAV',
      ],
    },
    zh: {
      name: 'AAC',
      fullName: 'Advanced Audio Coding',
      developer: 'MPEG 联盟 (Fraunhofer IIS, Dolby, Sony, AT&T)',
      year: '1997',
      definition: 'AAC（高级音频编码）是由 Fraunhofer IIS、杜比实验室、索尼等机构联合制定的有损音频压缩国际标准，旨在作为 MP3 的继任者。凭借更先进的滤波器组与噪声整形算法，AAC 能在更低码率下保留细腻的高频响应与立体声声场。',
      applications: '广泛作为 YouTube、Apple Music、MP4/MOV 视频内嵌音轨、数字电视广播（DVB/DAB+）、游戏主机以及蓝牙无线耳机传输的主力音频编码。',
      technicalSpecs: {
        compression: '有损心理声学压缩（AAC-LC、HE-AAC v1/v2），常见 96–320 kbps',
        bitDepthOrColor: '高精度 MDCT 变换编码管线',
        sampleRateOrResolution: '8 kHz 至 96 kHz（主流 44.1 kHz 与 48 kHz）',
        channelsOrAlpha: '最高支持 48 个全频带声道（单声道、立体声、5.1 / 7.1 环绕声）',
        standards: 'ISO/IEC 13818-7 (MPEG-2 AAC) 与 ISO/IEC 14496-3 (MPEG-4 Audio)',
      },
      pros: [
        '在 128–192 kbps 码率下，整体听感清晰度与高频细节明显优于 MP3',
        '标准支持高达 48 声道与 96 kHz 采样率，适应环绕声场景',
        '所有现代智能手机与流媒体硬件均提供低功耗硬件解码支持',
      ],
      cons: [
        '裸流 .aac（ADTS）在曲目元数据标签与精确进度条拖拽方面不如 MP3/M4A 完善',
        '部分传统便携播放器与老款车载设备仅支持读取 MP3 格式',
      ],
    },
    es: {
      name: 'AAC',
      fullName: 'Advanced Audio Coding',
      developer: 'MPEG Consortium (Fraunhofer IIS, Dolby, Sony, AT&T)',
      year: '1997',
      definition: 'AAC (Advanced Audio Coding) es un estándar internacional de compresión de audio con pérdida diseñado por Fraunhofer IIS, Dolby, Sony y AT&T como sucesor directo del MP3. Gracias a una modelación psicoacústica superior, mantiene gran nitidez en agudos e imagen estéreo utilizando menos ancho de banda.',
      applications: 'Códec estándar en YouTube, Apple Music, videos MP4/MOV, televisión digital, consolas de videojuegos y transmisión de audio inalámbrico Bluetooth.',
      technicalSpecs: {
        compression: 'Codificación perceptual con pérdida (AAC-LC, HE-AAC v1/v2), 96–320 kbps',
        bitDepthOrColor: 'Transformada MDCT de alta precisión interna',
        sampleRateOrResolution: 'De 8 kHz hasta 96 kHz (habitual 44.1 y 48 kHz)',
        channelsOrAlpha: 'Hasta 48 canales de audio completo (Mono, Estéreo, 5.1 / 7.1)',
        standards: 'ISO/IEC 13818-7 y ISO/IEC 14496-3 (MPEG-4 Audio)',
      },
      pros: [
        'Claridad sonora superior frente al MP3 a tasas de bits equivalentes',
        'Soporta hasta 48 canales y frecuencias de muestreo de hasta 96 kHz',
        'Decodificación eficiente por hardware en casi todos los dispositivos modernos',
      ],
      cons: [
        'Los archivos .aac puros (ADTS) ofrecen menor soporte de etiquetas ID3 que MP3 o M4A',
        'Equipos reproductores antiguos y estéreos básicos suelen aceptar solo MP3',
      ],
    },
    de: {
      name: 'AAC',
      fullName: 'Advanced Audio Coding',
      developer: 'MPEG-Konsortium (Fraunhofer IIS, Dolby, Sony, AT&T)',
      year: '1997',
      definition: 'AAC (Advanced Audio Coding) ist ein standardisiertes, verlustbehaftetes Audiokompressionsverfahren, das von Fraunhofer IIS, Dolby, Sony und AT&T als Nachfolger von MP3 entwickelt wurde. Dank präziserer Filterbänke und Rauschformung erzielt AAC bei geringerer Bitrate eine deutlich höhere Klangtreue.',
      applications: 'Standard-Audiocodec für YouTube, Apple Music, MP4-/MOV-Videos, Digitalradio (DAB+), Spielekonsolen sowie Bluetooth-Audioübertragung.',
      technicalSpecs: {
        compression: 'Psychoakustische Kompression (AAC-LC, HE-AAC v1/v2), 96–320 kbps',
        bitDepthOrColor: 'Hochpräzise MDCT-Transformation (32-Bit intern)',
        sampleRateOrResolution: '8 kHz bis 96 kHz (Standard 44.1 kHz und 48 kHz)',
        channelsOrAlpha: 'Bis zu 48 Vollbereichskanäle (Mono, Stereo, 5.1, 7.1)',
        standards: 'ISO/IEC 13818-7 (MPEG-2 AAC) und ISO/IEC 14496-3 (MPEG-4 Audio)',
      },
      pros: [
        'Hörbar sauberere Höhen und Stereotrennung als MP3 bei gleicher Bitrate',
        'Unterstützt bis zu 48 Kanäle und Abtastraten bis 96 kHz',
        'Energieeffiziente Hardware-Dekodierung auf Smartphones und Streaming-Clients',
      ],
      cons: [
        'Reine .aac-Streams (ADTS) bieten eingeschränkteres Tagging als M4A oder MP3',
        'Ältere Autoradios und klassische MP3-Player akzeptieren oft ausschließlich MP3',
      ],
    },
  },

  ICO: {
    ru: {
      name: 'ICO',
      fullName: 'Windows Icon Image Format',
      developer: 'Microsoft Corporation',
      year: '1985',
      definition: 'Формат ICO — специализированный контейнер пиктограмм, разработанный компанией Microsoft для графической оболочки Windows (начиная с Windows 1.0) и ставший общепринятым стандартом фавиконок (favicon.ico) в интернете. Уникальность ICO заключается в том, что один файл может содержать сразу набор изображений разных размеров (от 16×16 до 256×256 пикселей) и глубины цвета с прозрачностью.',
      applications: 'Используется как favicon.ico в корне каждого веб-сайта для вкладок браузеров и поисковой выдачи, а также для значков исполняемых программ (.exe), ярлыков рабочего стола и папок в операционной системе Windows.',
      technicalSpecs: {
        compression: 'Встроенный BMP (DIB) без сжатия или сжатый без потерь PNG (для размеров 256×256)',
        bitDepthOrColor: '32-bit TrueColor (24-bit RGB + 8-bit Alpha), а также legacy-режимы 8-bit / 4-bit',
        sampleRateOrResolution: 'Стандартные квадратные сетки: 16×16, 24×24, 32×32, 48×48, 64×64, 128×128, 256×256 px',
        channelsOrAlpha: 'Полноценная полупрозрачность через 8-битный альфа-канал + 1-битная маска AND',
        standards: 'Microsoft Win32 Icon Resource Format Specification / IANA image/vnd.microsoft.icon',
      },
      pros: [
        'Универсальный стандарт для favicon.ico во всех браузерах и поисковых роботах',
        'Поддержка полной плавной полупрозрачности (32-bit RGBA) и четких теней',
        'Возможность хранить сразу несколько масштабированных иконок в одном файле',
      ],
      cons: [
        'Ограничение максимального размера значка до 256×256 пикселей — не подходит для крупных фото',
        'Векторный SVG или сжатый WebP обеспечивают меньший вес на HiDPI-экранах при оформлении сайта',
      ],
    },
    en: {
      name: 'ICO',
      fullName: 'Windows Icon Image Format',
      developer: 'Microsoft Corporation',
      year: '1985',
      definition: 'ICO is a specialized container format created by Microsoft for Windows graphical icons and universally adopted across the web as the standard favicon.ico format. A single ICO file can bundle multiple discrete square bitmap resolutions (ranging from 16×16 to 256×256 pixels) so browsers and operating systems automatically pick the sharpest version.',
      applications: 'Powering website favicons in browser tabs, bookmarks, and search engine snippets, as well as desktop application icons (.exe), Windows shortcuts, and folder thumbnails.',
      technicalSpecs: {
        compression: 'Uncompressed BMP/DIB bitmaps or lossless PNG payloads (introduced in Windows Vista)',
        bitDepthOrColor: '32-bit TrueColor RGBA (24-bit color + 8-bit alpha), plus legacy 4/8-bit palettes',
        sampleRateOrResolution: 'Standard icon sizes: 16×16, 24×24, 32×32, 48×48, 64×64, 128×128, up to 256×256 px',
        channelsOrAlpha: 'Full 8-bit smooth Alpha transparency alongside 1-bit legacy AND mask',
        standards: 'Microsoft Win32 Icon Format / IANA MIME image/vnd.microsoft.icon',
      },
      pros: [
        'Recognized natively by every desktop browser and search crawler as favicon.ico',
        'Preserves smooth 8-bit alpha-channel transparency and crisp anti-aliased edges',
        'Multi-resolution packaging ensures sharpness on both standard and HiDPI displays',
      ],
      cons: [
        'Capped at 256×256 pixels maximum dimensions, unsuitable for regular photography',
        'Not intended for responsive web illustrations where SVG or WebP outperform it',
      ],
    },
    zh: {
      name: 'ICO',
      fullName: 'Windows Icon Image Format',
      developer: 'Microsoft Corporation',
      year: '1985',
      definition: 'ICO 是微软公司为 Windows 图形界面开发的专用图标图像格式，同时也成为了互联网网站标签页图标（favicon.ico）的通用标准。单个 ICO 文件内部可以封装多种不同尺寸（16×16 至 256×256 像素）的图像版本，使浏览器与操作系统能自动选取最清晰的一帧显示。',
      applications: '广泛用于网站根目录的 favicon.ico 浏览器标签与书签图标、搜索引擎结果页站点徽标，以及 Windows 桌面软件（.exe）、快捷方式与文件夹图标。',
      technicalSpecs: {
        compression: '未压缩 BMP/DIB 位图或内置无损 PNG 压缩载荷（支持 256×256 图标）',
        bitDepthOrColor: '32-bit 真彩色（24-bit RGB + 8-bit Alpha 透明通道）及经典索引色',
        sampleRateOrResolution: '常用正方形规格：16×16、24×24、32×32、48×48、64×64、128×128、256×256 px',
        channelsOrAlpha: '支持平滑半透明 Alpha 通道与传统 1-bit 透明掩码',
        standards: 'Microsoft Win32 Icon Resource Format / IANA image/vnd.microsoft.icon',
      },
      pros: [
        '所有浏览器与搜索引擎爬虫均原生兼容识别 favicon.ico',
        '完整支持 32-bit RGBA 平滑半透明边缘与阴影效果',
        '支持在单一文件中打包多个尺寸，兼顾低分屏与高分屏清晰度',
      ],
      cons: [
        '单帧尺寸上限为 256×256 像素，不适合存放常规照片或大型海报',
        '用于网页大图标时体积与缩放灵活度不如矢量 SVG 格式',
      ],
    },
    es: {
      name: 'ICO',
      fullName: 'Windows Icon Image Format',
      developer: 'Microsoft Corporation',
      year: '1985',
      definition: 'ICO es un formato contenedor gráfico creado por Microsoft para los iconos de Windows y adoptado universalmente en la web como estándar para los favicons (favicon.ico). Su particularidad radica en poder agrupar dentro de un mismo archivo múltiples resoluciones cuadradas (de 16×16 hasta 256×256 píxeles) con transparencia.',
      applications: 'Imprescindible para el favicon.ico en pestañas del navegador y resultados de búsqueda, así como en iconos de programas de Windows (.exe), accesos directos y carpetas.',
      technicalSpecs: {
        compression: 'Mapa de bits BMP/DIB sin compresión o carga útil PNG sin pérdida (256×256 px)',
        bitDepthOrColor: '32-bit TrueColor RGBA (24-bit RGB + 8-bit Alfa) y modos clásicos de 4/8-bit',
        sampleRateOrResolution: 'Dimensiones estándar: 16×16, 24×24, 32×32, 48×48, 64×64, 128×128 y 256×256 px',
        channelsOrAlpha: 'Transparencia alfa suave de 8 bits más máscara heredada de 1 bit',
        standards: 'Microsoft Win32 Icon Specification / IANA image/vnd.microsoft.icon',
      },
      pros: [
        'Reconocimiento universal en todos los navegadores web y buscadores para favicon.ico',
        'Mantiene transparencia suave mediante canal alfa de 8 bits',
        'Permite empaquetar varios tamaños dentro de un único archivo ligero',
      ],
      cons: [
        'Limitado a un tamaño máximo de 256×256 píxeles; inadecuado para fotografías',
        'Para gráficos web escalables modernos resulta más eficiente usar SVG o PNG',
      ],
    },
    de: {
      name: 'ICO',
      fullName: 'Windows Icon Image Format',
      developer: 'Microsoft Corporation',
      year: '1985',
      definition: 'ICO ist ein von Microsoft für Windows-Symbole entwickeltes Containerformat, das sich zugleich als weltweiter Standard für Website-Favicons (favicon.ico) durchgesetzt hat. Eine einzelne ICO-Datei kann mehrere quadratische Bildgrößen (von 16×16 bis 256×256 Pixel) gleichzeitig speichern, damit Browser und Betriebssystem stets die passende Auflösung wählen.',
      applications: 'Einsatz als favicon.ico in Browser-Tabs, Lesezeichen und Suchergebnissen sowie als Programmsymbol für Windows-Anwendungen (.exe), Desktop-Verknüpfungen und Ordner.',
      technicalSpecs: {
        compression: 'Unkomprimiertes BMP/DIB oder eingebettetes verlustfreies PNG (für 256×256 px)',
        bitDepthOrColor: '32-Bit TrueColor RGBA (24-Bit Farbe + 8-Bit Alpha) sowie ältere Paletten',
        sampleRateOrResolution: 'Standardgrößen: 16×16, 24×24, 32×32, 48×48, 64×64, 128×128, 256×256 px',
        channelsOrAlpha: 'Vollständiger 8-Bit-Alphakanal für weiche Kanten plus 1-Bit-AND-Maske',
        standards: 'Microsoft Win32 Icon Resource Format / IANA image/vnd.microsoft.icon',
      },
      pros: [
        'Universeller Standard für favicon.ico in jedem Browser und bei Suchmaschinen',
        'Unterstützt feine Halbtransparenzen durch 32-Bit-RGBA-Farbtiefe',
        'Bündelt mehrere Auflösungen für scharfe Darstellung in einer einzigen Datei',
      ],
      cons: [
        'Maximale Abmessung auf 256×256 Pixel begrenzt, nicht für reguläre Fotos gedacht',
        'Für skalierbare Webgrafiken sind SVG oder WebP oft platzsparender',
      ],
    },
  },

  XLSX: {
    ru: {
      name: 'XLSX',
      fullName: 'Office Open XML Spreadsheet',
      developer: 'Microsoft Corporation (ECMA / ISO)',
      year: '2007',
      definition: 'Формат XLSX — современный стандарт электронных таблиц семейства Office Open XML (OOXML), представленный компанией Microsoft в Office 2007 взамен устаревшего бинарного XLS. Файл XLSX представляет собой сжатый ZIP-архив, содержащий структурированные XML-документы для листов, значений ячеек, расчетных формул, графиков и визуального оформления.',
      applications: 'Основной рабочий формат в финансовом учете, бухгалтерии, корпоративной отчетности, складских ведомостях, бизнес-аналитике, прайс-листах e-commerce и табличных редакторах (Microsoft Excel, LibreOffice Calc, Google Sheets, МойОфис).',
      technicalSpecs: {
        compression: 'Сжатие без потерь (ZIP DEFLATE) поверх XML-структуры OOXML',
        bitDepthOrColor: 'Поддержка полной палитры 24-bit RGB для заливок, границ и условного форматирования',
        sampleRateOrResolution: 'До 1 048 576 строк × 16 384 столбцов на каждом листе (до 255+ листов)',
        channelsOrAlpha: 'Многолистовая архитектура, формулы, сводные таблицы, диаграммы и изображения',
        standards: 'ECMA-376 / ISO/IEC 29500 (Office Open XML SpreadsheetML)',
      },
      pros: [
        'Компактный размер за счет ZIP-сжатия и повышенная устойчивость к повреждению данных',
        'Хранение сложных формул, множества вкладок, фильтров и корпоративного оформления',
        'Полная совместимость с современными версиями Excel, Google Таблицами и CRM-системами',
      ],
      cons: [
        'Бинарно-архивная структура сложна для прямой потоковой обработки в скриптах без парсеров',
        'Не принимается напрямую многими SQL-базами данных, ML-пайплайнами и простыми импортерами вместо CSV',
      ],
    },
    en: {
      name: 'XLSX',
      fullName: 'Office Open XML Spreadsheet',
      developer: 'Microsoft Corporation (ECMA / ISO)',
      year: '2007',
      definition: 'XLSX is the modern Open XML spreadsheet standard introduced with Microsoft Excel 2007 to replace the legacy binary XLS format. Internally, an XLSX workbook is a compressed ZIP package containing clean XML schemas describing worksheets, formulas, cell formatting, pivot tables, and embedded charts.',
      applications: 'Core file standard for corporate financial modeling, accounting ledgers, ERP/CRM exports, e-commerce catalogs, inventory tracking, and spreadsheet collaboration in Excel and Google Sheets.',
      technicalSpecs: {
        compression: 'Lossless ZIP DEFLATE compression encapsulating SpreadsheetML XML files',
        bitDepthOrColor: 'Full 24-bit sRGB styling for borders, fills, fonts, and conditional formatting',
        sampleRateOrResolution: 'Up to 1,048,576 rows × 16,384 columns per worksheet',
        channelsOrAlpha: 'Multiple tabs, live Excel formulas, charts, data validation, and comments',
        standards: 'ECMA-376 / ISO/IEC 29500 (Office Open XML)',
      },
      pros: [
        'Significantly smaller file footprint and safer XML recovery than legacy binary XLS',
        'Preserves multiple sheets, formulas, cell styling, and number formatting',
        'Universally supported across Microsoft Excel, LibreOffice Calc, Apple Numbers, and Google Sheets',
      ],
      cons: [
        'Requires dedicated XML/ZIP parsing libraries for programmatic ingestion in data pipelines',
        'Many SQL databases, analytics scripts, and web CMS importers prefer flat UTF-8 CSV files',
      ],
    },
    zh: {
      name: 'XLSX',
      fullName: 'Office Open XML Spreadsheet',
      developer: 'Microsoft Corporation (ECMA / ISO)',
      year: '2007',
      definition: 'XLSX 是微软随 Office 2007 推出的现代开放式电子表格格式（Office Open XML），用以取代老旧的二进制 XLS 格式。其文件实质上是一个经过 ZIP 压缩的 XML 文档包，完整保存了工作表结构、公式计算逻辑、单元格样式、数据透视表及图表。',
      applications: '广泛用于企业财务报表、会计核算、电商商品清单、CRM/ERP 系统数据导出，以及 Microsoft Excel、WPS 表格、Google Sheets 和 LibreOffice Calc 的日常办公协作。',
      technicalSpecs: {
        compression: '基于 ZIP DEFLATE 的无损压缩 + SpreadsheetML XML 结构化描述',
        bitDepthOrColor: '支持完整 24-bit RGB 单元格背景填充、边框样式与条件格式',
        sampleRateOrResolution: '单张工作表最高支持 1,048,576 行 × 16,384 列',
        channelsOrAlpha: '支持多工作表标签、动态公式、嵌入式图表及批注',
        standards: 'ECMA-376 / ISO/IEC 29500 (Office Open XML)',
      },
      pros: [
        'ZIP 压缩显著减小文件体积，且 XML 模块化结构比旧版 XLS 更不易彻底损坏',
        '可同时保留多个工作表、复杂计算公式、数字格式与丰富排版样式',
        '在 Excel、WPS、Apple Numbers 与 Google Sheets 中具备优异的跨平台兼容性',
      ],
      cons: [
        '数据结构相对复杂，程序或数据库直接读取需要专用解析库支持',
        '多数关系型数据库、Python/BI 数据脚本及后台导入接口更青睐轻量级的 CSV',
      ],
    },
    es: {
      name: 'XLSX',
      fullName: 'Office Open XML Spreadsheet',
      developer: 'Microsoft Corporation (ECMA / ISO)',
      year: '2007',
      definition: 'XLSX es el formato estándar abierto de hojas de cálculo basado en Office Open XML (OOXML), introducido por Microsoft para sustituir al antiguo formato binario XLS. Internamente es un paquete ZIP comprimido que organiza en XML las hojas, fórmulas, gráficos y estilos visuales.',
      applications: 'Imprescindible en contabilidad, reportes financieros, inventarios comerciales, exportaciones ERP/CRM y trabajo colaborativo en Excel, LibreOffice Calc y Google Sheets.',
      technicalSpecs: {
        compression: 'Compresión ZIP DEFLATE sin pérdida sobre esquemas SpreadsheetML XML',
        bitDepthOrColor: 'Estilos completos RGB de 24 bits para celdas, bordes y formato condicional',
        sampleRateOrResolution: 'Hasta 1,048,576 filas × 16,384 columnas por hoja de cálculo',
        channelsOrAlpha: 'Múltiples pestañas, fórmulas dinámicas, tablas dinámicas y gráficos',
        standards: 'ECMA-376 / ISO/IEC 29500 (Office Open XML)',
      },
      pros: [
        'Archivos más ligeros y mayor resistencia a la corrupción que el formato clásico XLS',
        'Conserva fórmulas matemáticas, múltiples hojas y diseño visual de tablas',
        'Compatible con Excel, Google Sheets, Apple Numbers y suites ofimáticas abiertas',
      ],
      cons: [
        'Requiere librerías especializadas para su lectura directa desde código o servidores',
        'Numerosos sistemas de bases de datos e importadores web exigen formato plano CSV',
      ],
    },
    de: {
      name: 'XLSX',
      fullName: 'Office Open XML Spreadsheet',
      developer: 'Microsoft Corporation (ECMA / ISO)',
      year: '2007',
      definition: 'XLSX ist das moderne Office-Open-XML-Tabellenformat (OOXML), das Microsoft mit Excel 2007 als Nachfolger des binären XLS-Formats einführte. Technisch handelt es sich um ein ZIP-komprimiertes Archiv aus strukturierten XML-Dateien für Arbeitsblätter, Formeln, Diagramme und Zellformatierungen.',
      applications: 'Standardformat im Finanz- und Rechnungswesen, in der Unternehmensberichterstattung, bei Warenwirtschaftsexporten sowie in Microsoft Excel, LibreOffice Calc und Google Sheets.',
      technicalSpecs: {
        compression: 'Verlustfreie ZIP-DEFLATE-Komprimierung über SpreadsheetML-XML',
        bitDepthOrColor: 'Volle 24-Bit-RGB-Formatierung für Rahmen, Farben und bedingte Regeln',
        sampleRateOrResolution: 'Bis zu 1.048.576 Zeilen × 16.384 Spalten pro Tabellenblatt',
        channelsOrAlpha: 'Mehrere Arbeitsblätter, Live-Formeln, Pivot-Tabellen und Diagramme',
        standards: 'ECMA-376 / ISO/IEC 29500 (Office Open XML)',
      },
      pros: [
        'Deutlich geringere Dateigröße und höhere Datensicherheit als beim alten XLS-Format',
        'Speichert mehrere Registerkarten, Formeln und komplexe Formatierungen verlustfrei',
        'Breite Unterstützung in Excel, Google Sheets, Apple Numbers und LibreOffice',
      ],
      cons: [
        'Direkte Verarbeitung in Datenbanken oder Skripten erfordert spezielle XML-/ZIP-Parser',
        'Viele Import-Schnittstellen, SQL-Systeme und Datenpipelines bevorzugen schlankes CSV',
      ],
    },
  },

  CSV: {
    ru: {
      name: 'CSV',
      fullName: 'Comma-Separated Values',
      developer: 'IETF / Индустриальный текстовый стандарт',
      year: '1972',
      definition: 'Формат CSV (Comma-Separated Values) — фундаментальный текстовый формат представления табличных данных, где каждая строка файла соответствует записи таблицы, а поля внутри строки разделяются запятой, точкой с запятой или символом табуляции. Благодаря предельной простоте и человекочитаемости CSV стал главным универсальным языком обмена базами данных и таблицами между любыми программами.',
      applications: 'Широко используется для импорта и экспорта баз данных (PostgreSQL, MySQL, SQLite), загрузки товаров в CMS и маркетплейсы (1С-Битрикс, Shopify, Wildberries, Ozon), анализа больших массивов данных в Python (Pandas), R и системах Machine Learning.',
      technicalSpecs: {
        compression: 'Несжатый плоский текст (Plain Text), кодировка UTF-8 / UTF-8 BOM или Windows-1251',
        bitDepthOrColor: 'Текстовое представление строк без стилей, шрифтов и цветовых заливок',
        sampleRateOrResolution: 'Неограниченное количество строк и столбцов (поддержка потокового чтения)',
        channelsOrAlpha: 'Одна плоская таблица; экранирование разделителей и переносов двойными кавычками',
        standards: 'IETF RFC 4180 (Common Format and MIME Type for CSV Files)',
      },
      pros: [
        '100% универсальность: открывается Блокнотом, Excel, Google Sheets, 1С и любым языком программирования',
        'Минимальный размер файла и сверхбыстрый потоковый парсинг миллионных таблиц',
        'Отсутствие проприетарной привязки и полная прозрачность содержимого в виде текста',
      ],
      cons: [
        'Не сохраняет формулы, цвета ячеек, ширину столбцов и дополнительные листы (только значения)',
        'Возможны расхождения в разделителях (, или ;) и кодировке кириллицы без UTF-8 BOM в старом Excel',
      ],
    },
    en: {
      name: 'CSV',
      fullName: 'Comma-Separated Values',
      developer: 'IETF / Open Text Standard',
      year: '1972',
      definition: 'CSV (Comma-Separated Values) is a lightweight, plain-text file format for storing tabular records where each line represents a row and individual fields are delimited by commas or semicolons. Its minimal syntax and complete independence from proprietary software make it the universal bridge between spreadsheets, relational databases, and data science tools.',
      applications: 'Essential for SQL database imports/exports, e-commerce product feeds (Shopify, Amazon, WooCommerce), CRM contact migrations, telemetry logs, and machine learning pipelines in Python (Pandas) and R.',
      technicalSpecs: {
        compression: 'Uncompressed plain text (UTF-8 / UTF-8 with BOM / ASCII)',
        bitDepthOrColor: 'Raw text values only (no typography, colors, or cell borders)',
        sampleRateOrResolution: 'Virtually unlimited rows and columns via line-by-line streaming parsers',
        channelsOrAlpha: 'Single flat 2D table; RFC 4180 double-quote escaping for embedded delimiters',
        standards: 'IETF RFC 4180 (text/csv MIME Specification)',
      },
      pros: [
        'Universally readable in text editors, Excel, Google Sheets, SQL engines, and every coding language',
        'Compact footprint and blazingly fast streaming ingestion for multi-million-row datasets',
        'Future-proof open format free of vendor lock-in or binary corruption',
      ],
      cons: [
        'Cannot store multiple worksheets, live spreadsheet formulas, charts, or visual styling',
        'Regional delimiter differences (comma vs. semicolon) and encoding mismatches can require normalization',
      ],
    },
    zh: {
      name: 'CSV',
      fullName: 'Comma-Separated Values',
      developer: 'IETF / 通用文本数据标准',
      year: '1972',
      definition: 'CSV（逗号分隔值）是一种以纯文本形式存储二维表格数据的经典格式。文件中的每一行代表一条数据记录，各列字段通常使用英文逗号、分号或制表符分隔。凭借极度简洁的结构与跨平台可读性，CSV 已成为数据库、电子表格与数据分析脚本之间最通用的数据交换桥梁。',
      applications: '广泛用于 MySQL / PostgreSQL 数据库导入导出、跨境电商商品批量上架、CRM 客户名单迁移、日志记录，以及 Python（Pandas）、R 语言和机器学习数据预处理。',
      technicalSpecs: {
        compression: '未压缩纯文本（推荐 UTF-8 或带 BOM 的 UTF-8 编码）',
        bitDepthOrColor: '仅保留纯文本与数值，不含字体、颜色或边框样式',
        sampleRateOrResolution: '支持流式逐行读取，行数与列数几乎无固定上限',
        channelsOrAlpha: '单张二维扁平表格，遵循 RFC 4180 双引号转义规范',
        standards: 'IETF RFC 4180 (Common Format and MIME Type for CSV)',
      },
      pros: [
        '极佳的通用性：可用记事本、Excel、数据库及任意编程语言直接读写',
        '文件体积精简，支持百万级行数据的超高速流式解析',
        '完全开放透明，不存在私有软件绑定或二进制格式过时风险',
      ],
      cons: [
        '无法保存多工作表标签、计算公式、合并单元格或视觉排版样式',
        '不同地区对分隔符（逗号或分号）及中文 UTF-8 BOM 编码的兼容需留意',
      ],
    },
    es: {
      name: 'CSV',
      fullName: 'Comma-Separated Values',
      developer: 'IETF / Estándar Abierto de Texto',
      year: '1972',
      definition: 'CSV (Comma-Separated Values) es un formato de texto plano universal para almacenar datos tabulares donde cada línea representa una fila y las columnas se separan mediante comas o puntos y comas. Su sencillez lo convierte en el estándar por excelencia para intercambiar registros entre hojas de cálculo y bases de datos.',
      applications: 'Muy utilizado en migraciones SQL, catálogos masivos de comercio electrónico (Shopify, WooCommerce), listas de contactos CRM y ciencia de datos con Python (Pandas) o R.',
      technicalSpecs: {
        compression: 'Texto plano sin compresión (codificación UTF-8, UTF-8 BOM o ASCII)',
        bitDepthOrColor: 'Solo datos textuales y numéricos sin estilos ni colores de celda',
        sampleRateOrResolution: 'Cantidad ilimitada de filas mediante lectura secuencial por flujo',
        channelsOrAlpha: 'Tabla plana única; escape con comillas dobles según RFC 4180',
        standards: 'IETF RFC 4180 (Tipo MIME text/csv)',
      },
      pros: [
        'Compatibilidad absoluta con editores de texto, Excel, Google Sheets y bases de datos',
        'Tamaño reducido y procesamiento ultrarrápido para grandes volúmenes de registros',
        'Formato abierto independiente de proveedores y legible por humanos',
      ],
      cons: [
        'No conserva fórmulas matemáticas, varias hojas, gráficos ni formato visual',
        'Posibles variaciones regionales en delimitadores (coma frente a punto y coma)',
      ],
    },
    de: {
      name: 'CSV',
      fullName: 'Comma-Separated Values',
      developer: 'IETF / Offener Textstandard',
      year: '1972',
      definition: 'CSV (Comma-Separated Values) ist ein einfaches Klartextformat zur Speicherung tabellarischer Daten, bei dem jede Zeile einen Datensatz bildet und Spalten durch Kommas oder Semikolons getrennt sind. Dank seiner offenen, leicht lesbaren Struktur fungiert CSV als universelles Austauschformat zwischen Tabellenkalkulationen, Datenbanken und Analysesoftware.',
      applications: 'Weit verbreitet für SQL-Datenbankimporte, Produktfeeds im E-Commerce (Shopify, Shopware), CRM-Exporte, Messwertprotokolle sowie Data-Science-Workflows mit Python (Pandas) und R.',
      technicalSpecs: {
        compression: 'Unkomprimierter Klartext (UTF-8, UTF-8 BOM oder ISO-8859)',
        bitDepthOrColor: 'Reine Text- und Zahlenwerte ohne Farben, Schriften oder Rahmen',
        sampleRateOrResolution: 'Praktisch unbegrenzte Zeilen- und Spaltenzahl via Streaming-Parser',
        channelsOrAlpha: 'Einzelne flache 2D-Tabelle; Anführungszeichen-Escaping nach RFC 4180',
        standards: 'IETF RFC 4180 (MIME-Typ text/csv)',
      },
      pros: [
        'Universell lesbar in Texteditoren, Excel, Datenbanken und jeder Programmiersprache',
        'Geringer Speicherbedarf und extrem schnelles Einlesen von Millionen Datensätzen',
        'Zukunftssicherer offener Standard ohne proprietäre Softwarebindung',
      ],
      cons: [
        'Speichert keine Formeln, Diagramme, Formatierungen oder mehrere Arbeitsblätter',
        'Länderspezifische Trennzeichen (Komma vs. Semikolon) können Anpassung erfordern',
      ],
    },
  },

  JSON: {
    ru: {
      name: 'JSON',
      fullName: 'JavaScript Object Notation',
      developer: 'Douglas Crockford / IETF & ECMA',
      year: '2001',
      definition: 'Формат JSON (JavaScript Object Notation) — легкий текстовый формат структурированного обмена данными, основанный на синтаксисе объектов JavaScript, но полностью независимый от языка программирования. Он организует данные в пары «ключ–значение» и вложенные массивы, оставаясь одинаково удобным как для чтения человеком, так и для мгновенного парсинга машинами.',
      applications: 'Абсолютный стандарт для REST и GraphQL API, микросервисов, NoSQL баз данных (MongoDB, Firebase, PostgreSQL JSONB), конфигурационных файлов веб-проектов (package.json, tsconfig.json), экспорта телеметрии и логов веб-сервисов.',
      technicalSpecs: {
        compression: 'Текстовый UTF-8 формат (поддерживает Gzip/Brotli сжатие при передаче по HTTP)',
        bitDepthOrColor: 'Строгая типизация значений: строки, числа, boolean, null, массивы и объекты',
        sampleRateOrResolution: 'Иерархическая древовидная структура произвольной глубины вложенности',
        channelsOrAlpha: 'Идеально подходит для преобразования массивов однотипных объектов в таблицы CSV',
        standards: 'IETF RFC 8259 / ECMA-404 (JSON Data Interchange Format)',
      },
      pros: [
        'Предельно компактный и понятный синтаксис по сравнению с громоздким XML',
        'Нативная поддержка во всех современных языках (JS/TS, Python, Go, Rust, Java, PHP)',
        'Гибкая древовидная структура для сложных вложенных объектов и массивов записей',
      ],
      cons: [
        'Неудобен для просмотра и финансового анализа обычными пользователями без конвертации в CSV/Excel',
        'Стандарт RFC 8259 запрещает комментарии и висячие запятые, а также не хранит бинарные блобы напрямую',
      ],
    },
    en: {
      name: 'JSON',
      fullName: 'JavaScript Object Notation',
      developer: 'Douglas Crockford / IETF & ECMA',
      year: '2001',
      definition: 'JSON (JavaScript Object Notation) is a lightweight, language-independent text format for structured data interchange. Representing information via key–value pairs and ordered arrays, it provides an intuitive human-readable syntax alongside effortless native parsing across virtually every modern programming runtime.',
      applications: 'The backbone of REST and GraphQL web APIs, cloud NoSQL databases (MongoDB, Firestore), software configuration manifests (package.json), analytics event exports, and browser storage.',
      technicalSpecs: {
        compression: 'UTF-8 plain text (commonly paired with Gzip or Brotli transport compression)',
        bitDepthOrColor: 'Typed primitives: String, Number, Boolean, Null, Array, and Nested Object',
        sampleRateOrResolution: 'Arbitrary hierarchical nesting for structured payloads and datasets',
        channelsOrAlpha: 'Easily flattened from object arrays into tabular CSV rows for business reporting',
        standards: 'IETF RFC 8259 / ECMA-404 (application/json)',
      },
      pros: [
        'Far lighter and cleaner to parse than verbose XML schemas',
        'Built-in standard library support across JavaScript, Python, Go, Java, C#, and SQL engines',
        'Supports nested hierarchies and heterogeneous arrays natively',
      ],
      cons: [
        'Hard for non-technical analysts to inspect or filter compared to flat CSV/Excel spreadsheets',
        'Strict syntax (no comments or trailing commas) and inefficient for large binary payloads',
      ],
    },
    zh: {
      name: 'JSON',
      fullName: 'JavaScript Object Notation',
      developer: 'Douglas Crockford / IETF & ECMA',
      year: '2001',
      definition: 'JSON（JavaScript 对象表示法）是一种轻量级、独立于编程语言的文本数据交换格式。它采用直观的“键值对”对象与有序数组结构来表达复杂信息，既便于开发者直接阅读调试，又能被各类程序以极高效率解析与生成。',
      applications: '广泛应用于 REST / GraphQL Web API 通信、云端 NoSQL 数据库（MongoDB、Firestore）、项目配置文件（package.json）、数据分析导出及前后端状态存储。',
      technicalSpecs: {
        compression: 'UTF-8 纯文本格式（网络传输通常配合 Gzip / Brotli 压缩）',
        bitDepthOrColor: '明确的数据类型：字符串、数值、布尔值、null、数组与嵌套对象',
        sampleRateOrResolution: '支持任意深度的树形嵌套结构及记录集合',
        channelsOrAlpha: '对象数组可便捷展平并转换为 CSV 报表供业务人员分析',
        standards: 'IETF RFC 8259 / ECMA-404 (application/json)',
      },
      pros: [
        '语法比 XML 更加精简紧凑，解析速度更快且带宽占用低',
        'JavaScript、Python、Go、Java、PHP 等主流语言均原生内置标准解析器',
        '天然支持多层嵌套对象与复杂树形数据模型',
      ],
      cons: [
        '对于非技术业务人员而言，不如 Excel 或 CSV 表格直观易筛选',
        '严格标准不支持注释语法与尾随逗号，且不适合直接存放大型二进制数据',
      ],
    },
    es: {
      name: 'JSON',
      fullName: 'JavaScript Object Notation',
      developer: 'Douglas Crockford / IETF & ECMA',
      year: '2001',
      definition: 'JSON (JavaScript Object Notation) es un formato ligero de intercambio de datos estructurados en texto plano, independiente del lenguaje de programación. Organiza la información mediante pares clave–valor y arreglos ordenados, combinando legibilidad humana con un análisis sintáctico ultrarrápido.',
      applications: 'Estándar dominante en APIs REST y GraphQL, bases de datos NoSQL (MongoDB, Firestore), archivos de configuración (package.json), exportación de telemetría y aplicaciones web.',
      technicalSpecs: {
        compression: 'Texto plano UTF-8 (habitualmente comprimido con Gzip o Brotli en red)',
        bitDepthOrColor: 'Tipos nativos: cadena, número, booleano, null, arreglo y objeto',
        sampleRateOrResolution: 'Estructura jerárquica flexible con anidamiento arbitrario',
        channelsOrAlpha: 'Aplanamiento directo de colecciones de objetos hacia tablas CSV',
        standards: 'IETF RFC 8259 / ECMA-404 (application/json)',
      },
      pros: [
        'Mucho más compacto y rápido de procesar que formatos verbosos como XML',
        'Soporte nativo integrado en prácticamente todos los lenguajes modernos',
        'Modela con naturalidad estructuras jerárquicas y arreglos complejos',
      ],
      cons: [
        'Poco práctico para revisión manual en oficina frente a hojas de cálculo CSV o Excel',
        'La especificación estricta no permite comentarios ni comas finales',
      ],
    },
    de: {
      name: 'JSON',
      fullName: 'JavaScript Object Notation',
      developer: 'Douglas Crockford / IETF & ECMA',
      year: '2001',
      definition: 'JSON (JavaScript Object Notation) ist ein schlankes, programmiersprachenunabhängiges Textformat für den strukturierten Datenaustausch. Es bildet Daten über Schlüssel-Wert-Paare und geordnete Arrays ab und verbindet hohe Lesbarkeit für Menschen mit extrem schnellem maschinellem Parsing.',
      applications: 'Weltweiter Standard für REST- und GraphQL-APIs, NoSQL-Datenbanken (MongoDB, Firestore), Konfigurationsdateien (package.json), Log-Exporte und Webanwendungen.',
      technicalSpecs: {
        compression: 'UTF-8-Klartext (bei HTTP-Übertragung meist Gzip- oder Brotli-komprimiert)',
        bitDepthOrColor: 'Klare Datentypen: String, Number, Boolean, Null, Array und Objekt',
        sampleRateOrResolution: 'Beliebig tief verschachtelte hierarchische Datenbäume',
        channelsOrAlpha: 'Objekt-Arrays lassen sich direkt in flache CSV-Tabellen überführen',
        standards: 'IETF RFC 8259 / ECMA-404 (MIME-Typ application/json)',
      },
      pros: [
        'Deutlich kompakter und performanter zu parsen als komplexes XML',
        'Native Standardbibliotheken in JavaScript, Python, Go, Java, C# und SQL',
        'Ideal für verschachtelte Objektstrukturen und API-Antworten',
      ],
      cons: [
        'Für kaufmännische Auswertungen weniger übersichtlich als eine CSV- oder Excel-Tabelle',
        'Strenge Syntax ohne Kommentarfunktion und nicht für große Binärdaten geeignet',
      ],
    },
  },

  TXT: {
    ru: {
      name: 'TXT',
      fullName: 'Plain Text Document',
      developer: 'Базовый стандарт вычислительной техники (ASCII / Unicode)',
      year: '1963',
      definition: 'Формат TXT (Plain Text) — старейший и наиболее универсальный формат электронных документов, содержащий исключительно неформатированную последовательность текстовых символов без скрытой разметки, шрифтов, стилей и бинарных заголовков. Он гарантирует стопроцентную читаемость текста на любой операционной системе и оборудовании спустя десятилетия.',
      applications: 'Применяется для извлечения чистого текста из PDF и отчетов для индексации, подготовки корпусов данных для ИИ/LLM и NLP, ведения системных логов, инструкций README, заметок программистов, скриптов и субтитров.',
      technicalSpecs: {
        compression: 'Отсутствует (чистый поток символов); минимально возможный вес файла',
        bitDepthOrColor: 'Кодировки UTF-8 (Unicode для всех языков мира), UTF-16 или базовый 7-bit ASCII',
        sampleRateOrResolution: 'Разделение строк через LF (Unix/macOS \\n) или CRLF (Windows \\r\\n)',
        channelsOrAlpha: 'Отсутствуют визуальное оформление, таблицы, изображения и гиперссылки',
        standards: 'Unicode Standard (UTF-8 / RFC 3629), ANSI X3.4 (ASCII), MIME text/plain',
      },
      pros: [
        'Абсолютная вечная совместимость: открывается на любом ПК, смартфоне, сервере и терминале без спецпрограмм',
        'Сверхмалый объем файла и мгновенный поиск, копирование и индексация содержимого',
        'Полная безопасность: не может содержать исполняемых макросов или вредоносных скриптов',
      ],
      cons: [
        'Не сохраняет жирный шрифт, заголовки, таблицы, формулы и встроенные иллюстрации',
        'При конвертации из многоколоночных PDF теряет исходное визуальное расположение блоков',
      ],
    },
    en: {
      name: 'TXT',
      fullName: 'Plain Text Document',
      developer: 'Computing Standards (ASCII / Unicode Consortium)',
      year: '1963',
      definition: 'TXT (Plain Text) is the oldest and most universal digital document format, consisting purely of readable character sequences without proprietary binary headers, embedded fonts, or layout markup. Backed by UTF-8 Unicode encoding, a plain text file remains effortlessly readable across every operating system, server terminal, and archival environment.',
      applications: 'Ideal for extracting clean searchable copy from PDF documents, preparing training corpora for NLP and AI workflows, server logs, README documentation, coding notes, and quick editing.',
      technicalSpecs: {
        compression: 'Uncompressed character stream with near-zero file overhead',
        bitDepthOrColor: 'UTF-8 / UTF-16 Unicode (global scripts) or legacy 7-bit ASCII',
        sampleRateOrResolution: 'Line endings delimited via LF (Unix/macOS) or CRLF (Windows)',
        channelsOrAlpha: 'Zero styling, tables, font definitions, or embedded media',
        standards: 'IETF RFC 3629 (UTF-8) / ANSI X3.4 (ASCII) / MIME text/plain',
      },
      pros: [
        '100% universal compatibility across every OS, mobile device, code editor, and CLI tool',
        'Tiny file size and instantaneous full-text indexing, grep searching, and diff comparison',
        'Inherently safe format incapable of hiding executable office macros or scripts',
      ],
      cons: [
        'Strips typography, bold/italic formatting, visual tables, and embedded images',
        'Complex multi-column PDF layouts are flattened into sequential text lines',
      ],
    },
    zh: {
      name: 'TXT',
      fullName: 'Plain Text Document',
      developer: '国际字符编码标准 (ASCII / Unicode 联盟)',
      year: '1963',
      definition: 'TXT（纯文本文档）是计算机领域历史最悠久、兼容性最广的基础文档格式。它仅记录纯粹的字符编码序列，不包含任何私有二进制文件头、字体样式、排版标签或多媒体附件，确保内容在任何时代与操作系统下都能被无障碍读取。',
      applications: '常用于从 PDF 文档提取纯净文字内容、大模型训练语料与自然语言处理（NLP）清洗、服务器运行日志、软件 README 说明、轻量笔记与代码片段保存。',
      technicalSpecs: {
        compression: '无压缩纯字符流，几乎零格式开销，体积极其小巧',
        bitDepthOrColor: '支持 UTF-8 / UTF-16（涵盖全球多语言文字）及传统 ASCII',
        sampleRateOrResolution: '通过 LF（Unix/macOS）或 CRLF（Windows）标识换行分段',
        channelsOrAlpha: '不含字体颜色、表格边框、图片或超链接等富文本属性',
        standards: 'IETF RFC 3629 (UTF-8) / Unicode Standard / MIME text/plain',
      },
      pros: [
        '全平台绝对兼容，任何手机、电脑、浏览器与命令行工具都能秒开编辑',
        '文件极度轻量，便于全文检索、正则匹配与版本差异对比（Diff）',
        '天然安全可靠，绝不会携带恶意宏病毒或可执行脚本',
      ],
      cons: [
        '无法保留粗体/斜体、标题层级、复杂表格结构及插图',
        '将多栏排版的 PDF 转为 TXT 时，版面空间位置信息会被扁平化为线性段落',
      ],
    },
    es: {
      name: 'TXT',
      fullName: 'Plain Text Document',
      developer: 'Estándares Informáticos (ASCII / Unicode)',
      year: '1963',
      definition: 'TXT (Texto Plano) es el formato de documento digital más antiguo y universal, compuesto únicamente por secuencias legibles de caracteres sin encabezados binarios propietarios, fuentes incrustadas ni etiquetas de estilo. Con codificación UTF-8 garantiza legibilidad intacta en cualquier sistema operativo presente o futuro.',
      applications: 'Muy empleado para extraer texto limpio desde archivos PDF, preparar corpus para IA y NLP, registros de servidor, documentación README, notas rápidas y guiones.',
      technicalSpecs: {
        compression: 'Flujo de caracteres sin comprimir con peso mínimo de almacenamiento',
        bitDepthOrColor: 'Codificación UTF-8 / UTF-16 Unicode multilingüe o ASCII clásico',
        sampleRateOrResolution: 'Saltos de línea estándar LF (Unix/macOS) o CRLF (Windows)',
        channelsOrAlpha: 'Sin formato tipográfico, tablas visuales, colores ni imágenes incrustadas',
        standards: 'IETF RFC 3629 (UTF-8) / ANSI X3.4 (ASCII) / MIME text/plain',
      },
      pros: [
        'Compatibilidad del 100% en cualquier ordenador, móvil, terminal o editor de código',
        'Tamaño mínimo y máxima velocidad para búsquedas, copias e indexación',
        'Formato completamente seguro, libre de macros ejecutables o código oculto',
      ],
      cons: [
        'No conserva negritas, encabezados, tablas gráficas ni ilustraciones',
        'Al extraer texto de PDF complejos con columnas se pierde la maquetación original',
      ],
    },
    de: {
      name: 'TXT',
      fullName: 'Plain Text Document',
      developer: 'Computerstandards (ASCII / Unicode Consortium)',
      year: '1963',
      definition: 'TXT (Plain Text) ist das älteste und universellste Dokumentenformat der Informationstechnik. Es speichert ausschließlich unformatierte Zeichenfolgen ohne binäre Steuerblöcke, eingebettete Schriftarten oder Layout-Tags und bleibt dank UTF-8-Unicode auf jedem Betriebssystem dauerhaft lesbar.',
      applications: 'Ideal zur reinen Textextraktion aus PDF-Dateien, für KI-/NLP-Textkorpora, Systemprotokolle (Logs), README-Dateien, schnelle Notizen und Quellcode-Entwürfe.',
      technicalSpecs: {
        compression: 'Unkomprimierter Zeichenstrom mit minimalem Speicherbedarf',
        bitDepthOrColor: 'UTF-8 / UTF-16 Unicode (weltweite Zeichensätze) oder 7-Bit-ASCII',
        sampleRateOrResolution: 'Zeilenumbrüche über LF (Unix/macOS) oder CRLF (Windows)',
        channelsOrAlpha: 'Keine Schriftstile, Tabellenstrukturen, Farben oder eingebetteten Bilder',
        standards: 'IETF RFC 3629 (UTF-8) / ANSI X3.4 (ASCII) / MIME text/plain',
      },
      pros: [
        'Nahezu ewige Kompatibilität auf jedem PC, Smartphone, Server und Terminal',
        'Extrem kompakte Dateigröße und blitzschnelle Volltextsuche bzw. Indexierung',
        'Vollkommen sicher, da keine ausführbaren Office-Makros eingebettet werden können',
      ],
      cons: [
        'Verliert Formatierungen wie Fett/Kursiv, Überschriften, Tabellen und Grafiken',
        'Mehrspaltige PDF-Layouts werden bei der Konvertierung in fortlaufenden Text aufgelöst',
      ],
    },
  },
};

/**
 * Fallback dynamic dossier generator for any format pair not explicitly cached.
 */
function generateDynamicProfile(format: string, category: ConversionCategory, lang: string): FormatProfile {
  const f = format.toUpperCase();
  const isLossless = ['PNG', 'WAV', 'FLAC', 'BMP', 'TIFF', 'TXT', 'CSV', 'JSON', 'DOCX'].includes(f);
  
  const translations: Record<string, FormatProfile> = {
    ru: {
      name: f,
      fullName: `${f} Data Format Specification`,
      developer: 'Международные стандарты медиаданных',
      year: 'Индустриальный стандарт',
      definition: `Формат ${f} представляет собой признанный стандарт кодирования цифровых данных для категории «${category}». Он разработан для надежного хранения и обмена информацией между различными программными комплексами и операционными системами.`,
      applications: `Применяется в потребительской электронике, веб-сервисах, мобильных приложениях и настольном программном обеспечении.`,
      technicalSpecs: {
        compression: isLossless ? 'Сжатие без потерь (Lossless) / Структурированное представление' : 'Оптимизированное сжатие с потерями (Lossy)',
        bitDepthOrColor: 'Стандартная разрядность согласно спецификации формата',
        sampleRateOrResolution: 'Поддержка типовых параметров для целевой категории',
        channelsOrAlpha: 'Соответствие отраслевому стандарту кодирования',
        standards: `Спецификация ${f}`,
      },
      pros: [
        `Высокая совместимость с современными устройствами и программами`,
        isLossless ? 'Сохранение всех исходных данных без деградации качества' : 'Оптимальный баланс между качеством и компактным размером файла',
        'Удобство для долговременного хранения и передачи по сети',
      ],
      cons: [
        isLossless ? 'Больший размер файла по сравнению с узкоспециализированными форматами' : 'Некоторая потеря микродеталей при алгоритмическом сжатии',
      ],
    },
    en: {
      name: f,
      fullName: `${f} Data Format Specification`,
      developer: 'International Media Standards Group',
      year: 'Industry Standard',
      definition: `The ${f} format is an established digital encoding standard within the ${category} category. It is engineered for robust digital data transmission, cross-platform playback, and reliable software integration.`,
      applications: `Commonly utilized across consumer mobile devices, web streaming platforms, multimedia applications, and desktop software.`,
      technicalSpecs: {
        compression: isLossless ? 'Lossless representation / Structured storage' : 'Optimized lossy compression algorithm',
        bitDepthOrColor: 'Standard bit depth per format specification',
        sampleRateOrResolution: 'Native support for industry resolution/sampling rates',
        channelsOrAlpha: 'Standard channel allocation matching format profile',
        standards: `${f} Specification standard`,
      },
      pros: [
        `Broad multi-platform compatibility across operating systems`,
        isLossless ? 'Complete preservation of raw data fidelity' : 'Balanced compression efficiency for rapid transmission',
        'Supported by standard operating system frameworks',
      ],
      cons: [
        isLossless ? 'Requires larger storage overhead' : 'Minor fidelity discard inherent to lossy encoding',
      ],
    },
    zh: {
      name: f,
      fullName: `${f} 数字格式规范`,
      developer: '国际多媒体标准组织',
      year: '通用工业标准',
      definition: `${f} 格式是属于 ${category} 领域的标准化数字编码格式，旨在为不同操作系统和软件环境提供稳定可靠的数据存储与传输能力。`,
      applications: `广泛应用于移动智能设备、网络平台、流媒体及桌面应用软件。`,
      technicalSpecs: {
        compression: isLossless ? '无损数据压缩 / 结构化存储' : '高效有损压缩算法',
        bitDepthOrColor: '遵循格式规范的标准位深度',
        sampleRateOrResolution: '支持行业通用采样率与分辨率',
        channelsOrAlpha: '标准声道与通道支持',
        standards: `${f} 行业技术标准`,
      },
      pros: [
        `在现代操作系统与主流设备上拥有优良兼容性`,
        isLossless ? '完整保留原始数据细节无损失' : '在保证画质/音质的前提下大幅节省存储体积',
        '适合日常流媒体传输与存储',
      ],
      cons: [
        isLossless ? '文件存储占用空间相对较大' : '有损算法会去除部分微小细节',
      ],
    },
    es: {
      name: f,
      fullName: `Especificación de formato ${f}`,
      developer: 'Estándar Internacional Multimedia',
      year: 'Estándar de la industria',
      definition: `El formato ${f} es un estándar establecido para la categoría ${category}. Proporciona compatibilidad multiplataforma y almacenamiento confiable de datos multimedia.`,
      applications: `Dispositivos móviles, plataformas web y software de escritorio.`,
      technicalSpecs: {
        compression: isLossless ? 'Sin pérdidas (Lossless)' : 'Compresión con pérdidas (Lossy)',
        bitDepthOrColor: 'Profundidad de bits estándar',
        sampleRateOrResolution: 'Resolución y frecuencias estándar',
        channelsOrAlpha: 'Canales según especificación',
        standards: `Norma técnica ${f}`,
      },
      pros: [
        `Excelente compatibilidad en sistemas modernos`,
        isLossless ? 'Preservación total de datos' : 'Ahorro eficiente de espacio',
        'Fácil distribución digital',
      ],
      cons: [
        isLossless ? 'Mayor tamaño de almacenamiento' : 'Pérdida sutil por compresión',
      ],
    },
    de: {
      name: f,
      fullName: `${f} Format-Spezifikation`,
      developer: 'Internationaler Medienstandard',
      year: 'Industriestandard',
      definition: `Das ${f}-Format ist ein digitaler Standard für die Kategorie ${category}. Es garantiert plattformübergreifende Datenübertragung und breite Software-Kompatibilität.`,
      applications: `Verbrauchergeräte, Webplattformen und Desktop-Software.`,
      technicalSpecs: {
        compression: isLossless ? 'Verlustfrei (Lossless)' : 'Verlustbehaftet (Lossy)',
        bitDepthOrColor: 'Standardspezifikation',
        sampleRateOrResolution: 'Branchenübliche Auflösungen/Abtastraten',
        channelsOrAlpha: 'Standardkanäle',
        standards: `${f}-Spezifikation`,
      },
      pros: [
        `Breite Unterstützung auf modernen Plattformen`,
        isLossless ? 'Vollständiger Datenerhalt' : 'Effiziente Dateigrößenreduktion',
        'Schnelle Verarbeitung',
      ],
      cons: [
        isLossless ? 'Höherer Speicherbedarf' : 'Leichter Informationsverlust durch Kompression',
      ],
    },
  };

  return translations[lang] || translations.en;
}

/**
 * Generates tailored, in-depth 4-5 FAQ items addressing:
 * 1. Difference between Source & Target
 * 2. Quality Loss considerations
 * 3. Optimal configuration / bitrates / settings
 * 4. Hardware and player compatibility
 * 5. Privacy and browser processing safety
 */
function generateFormatPairFAQs(
  from: string,
  to: string,
  category: ConversionCategory,
  lang: string
): { q: string; a: string }[] {
  const fromUpper = from.toUpperCase();
  const toUpper = to.toUpperCase();

  const videoFormats = ['MP4', 'MOV', 'AVI', 'MKV', 'WEBM'];
  const audioFormats = ['MP3', 'WAV', 'OGG', 'FLAC', 'AAC', 'M4A', 'OPUS', 'AIFF'];
  const imageFormats = ['JPG', 'JPEG', 'PNG', 'WEBP', 'AVIF', 'HEIC', 'HEIF', 'ICO', 'TIFF', 'BMP', 'SVG'];
  const docFormats = ['PDF', 'DOCX', 'XLSX', 'XLS', 'CSV', 'TXT', 'JSON', 'XML', 'HTML', 'MD', 'EPUB'];

  const isAudioTarget = audioFormats.includes(toUpper) || (category === 'audio' && !videoFormats.includes(toUpper) && !imageFormats.includes(toUpper) && !docFormats.includes(toUpper));
  const isVideoTarget = videoFormats.includes(toUpper) || (category === 'video' && !isAudioTarget && !imageFormats.includes(toUpper));
  const isImageTarget = imageFormats.includes(toUpper) || (category === 'image' && !isAudioTarget && !isVideoTarget && !docFormats.includes(toUpper));
  const isDocTarget = docFormats.includes(toUpper) || (!isAudioTarget && !isVideoTarget && !isImageTarget);
  const isVideoToAudio = videoFormats.includes(fromUpper) && isAudioTarget;

  if (lang === 'ru') {
    const diffQ = `В чем принципиальная разница между ${fromUpper} и ${toUpper}?`;
    let diffA = '';
    if (isVideoToAudio && toUpper === 'MP3') {
      diffA = `${fromUpper} — это видеоконтейнер, объединяющий видеопоток, аудиодорожки и служебные метаданные, из-за чего файл занимает много места. MP3 хранит только компактный звуковой поток с психоакустическим сжатием, позволяя извлечь речь или музыку в 10–20 раз меньшего объема для прослушивания в фоне на любом устройстве.`;
    } else if (fromUpper === 'WAV' && toUpper === 'MP3') {
      diffA = 'WAV — это несжатый студийный аудиоформат без потерь (Lossless), хранящий оригинальную волну PCM со 100% точностью, но занимающий огромный объем (~10 МБ на минуту). MP3 — это сжатый формат (Lossy), который устраняет неслышимые для человека частоты и уменьшает размер файла в 10–12 раз при сохранении универсальной совместимости.';
    } else if (fromUpper === 'FLAC' && toUpper === 'MP3') {
      diffA = 'FLAC сжимает звук без единой потери (Lossless), сохраняя архивное качество CD/Hi-Res, но поддерживается не всеми автомагнитолами и портативными плеерами. MP3 уменьшает вес трека в 3–5 раз и гарантированно воспроизводится на любом телефоне, компьютере и медиасистеме.';
    } else if ((fromUpper === 'M4A' || fromUpper === 'AAC' || fromUpper === 'OGG') && toUpper === 'MP3') {
      diffA = `${fromUpper} широко применяется в диктофонах Apple, стриминге и мессенджерах, но ряд старых программ и бытовых устройств работает только с MP3. Перевод в MP3 обеспечивает максимальную совместимость без потери разборчивости речи и музыкальных деталей.`;
    } else if (fromUpper === 'MOV' && toUpper === 'MP4') {
      diffA = 'MOV — фирменный контейнер Apple QuickTime, созданный для экосистемы macOS и iOS, который нередко не открывается в стандартных проигрывателях Windows и веб-сервисах. MP4 (H.264/AAC) — мировой стандарт потокового видео, совместимый практически со всеми браузерами, смартфонами и Smart TV.';
    } else if ((fromUpper === 'HEIC' || fromUpper === 'HEIF') && (toUpper === 'JPG' || toUpper === 'JPEG')) {
      diffA = 'HEIC — современный высокоэффективный контейнер от Apple на базе кодека HEVC (H.265), который весит вдвое меньше JPEG, но часто не открывается на Windows, маркетплейсах и в старых редакторах. Конвертация в JPG гарантирует мгновенный просмотр и загрузку снимков с iPhone на любом сайте и устройстве.';
    } else if (fromUpper === 'AVIF' && toUpper === 'JPG') {
      diffA = 'AVIF — новейший веб-формат на базе видеокодека AV1 с максимальной степенью сжатия, но ограниченной поддержкой в настольных редакторах (Photoshop до 2022 года, офисные пакеты) и формах загрузки. JPG — универсальный стандарт, который открывается абсолютно везде без дополнительных кодеков.';
    } else if (fromUpper === 'WEBP' && (toUpper === 'JPG' || toUpper === 'PNG')) {
      diffA = `WebP создан Google специально для быстрой загрузки картинок в вебе, поэтому часть программ для верстки, презентаций и печати его не распознаёт. Конвертация в ${toUpper} переводит изображение в привычный стандарт${toUpper === 'PNG' ? ' с сохранением прозрачного фона и сжатием без потерь' : ' с универсальной поддержкой во всех фоторедакторах и ОС'}.`;
    } else if (fromUpper === 'JPG' && toUpper === 'PNG') {
      diffA = 'JPG использует сжатие с потерями и не поддерживает прозрачность, из-за чего при повторном редактировании могут появляться артефакты. PNG применяет сжатие без потерь (Lossless), что удобно для дальнейшей работы со слоями, графикой и добавлением прозрачного фона в редакторах.';
    } else if (fromUpper === 'JPG' && toUpper === 'WEBP') {
      diffA = 'Классический JPG при одинаковом визуальном качестве весит на 25–45% больше, чем современный формат WebP. Переход с JPG на WebP ускоряет загрузку страниц сайта, экономит трафик и улучшает показатели Core Web Vitals / Google PageSpeed.';
    } else if (fromUpper === 'PNG' && toUpper === 'ICO') {
      diffA = 'PNG — это растровое изображение, которое браузеры и ОС не всегда принимают напрямую как системный значок или классический favicon.ico. Контейнер ICO специально предназначен для иконок Windows и веб-сайтов, позволяя корректно встроить значок в интерфейс ОС или корень домена.';
    } else if (fromUpper === 'PDF' && (toUpper === 'JPG' || toUpper === 'PNG')) {
      diffA = `PDF — многостраничный векторно-текстовый документ с фиксированной версткой, который нельзя вставить в чат или фотогалерею как обычную картинку. Преобразование в ${toUpper} рендерит каждую страницу в самостоятельный растровый снимок${toUpper === 'PNG' ? ' с максимальной четкостью шрифтов и схем без артефактов сжатия' : ', удобный для быстрой пересылки и просмотра'}.`;
    } else if (fromUpper === 'PDF' && toUpper === 'TXT') {
      diffA = 'PDF хранит визуальный макет страницы (шрифты, координаты блоков, векторные элементы), что мешает прямому анализу или копированию большого объема текста. TXT содержит только чистый текст в кодировке UTF-8 без лишнего оформления и весит в десятки раз меньше.';
    } else if (fromUpper === 'PDF' && toUpper.includes('DOCX')) {
      diffA = 'PDF — это фиксированный формат «электронной бумаги» для чтения и печати, в котором неудобно править текст. DOCX — редактируемый документ Microsoft Word, позволяющий свободно изменять абзацы, таблицы, стили и вести совместную работу.';
    } else if (fromUpper === 'XLSX' && toUpper === 'CSV') {
      diffA = 'XLSX — бинарный формат книг Excel (ZIP-архив с XML), поддерживающий несколько листов, формулы и стили ячеек, но требующий табличного процессора. CSV — плоский текстовый формат с разделителями, который мгновенно импортируется в базы данных, CRM, 1С и скрипты Python/SQL.';
    } else if (fromUpper === 'JSON' && toUpper === 'CSV') {
      diffA = 'JSON — древовидный формат обмена данными из веб-API и приложений, который сложно просматривать глазами без специальных программ. CSV разворачивает записи в плоскую двумерную таблицу со строками и столбцами, готовую для мгновенного анализа в Excel или Google Таблицах.';
    } else {
      diffA = `${fromUpper} и ${toUpper} созданы под разные задачи: ${fromUpper} ориентирован на исходную среду записи или хранения, а ${toUpper} обеспечивает лучшую совместимость, удобную структуру и предсказуемое открытие в целевых программах.`;
    }

    const lossQ = `Теряется ли качество или структура данных при конвертации ${fromUpper} в ${toUpper}?`;
    let lossA = '';
    if (toUpper === 'MP3') {
      lossA = 'При переходе в MP3 применяется психоакустическое сжатие. При выборе битрейта 256 или 320 kbps потеря деталей практически неразличима даже в хороших наушниках, а для речи и подкастов оптимально 128–192 kbps.';
    } else if (['PNG', 'WAV', 'FLAC'].includes(toUpper)) {
      lossA = `Нет, формат ${toUpper} использует кодирование без потерь (Lossless). Все визуальные или звуковые детали исходного файла ${fromUpper} переносятся с полной математической точностью без артефактов.`;
    } else if (toUpper === 'JPG' || toUpper === 'JPEG' || toUpper === 'WEBP') {
      lossA = `Формат ${toUpper} использует эффективное сжатие с потерями. В AllConvert по умолчанию применяются высокие профили качества, сохраняющие четкость контуров, градиенты и цветопередачу оригинала.`;
    } else if (toUpper === 'MP4') {
      lossA = 'Перекодирование в MP4 (H.264) выполняется с высоким битрейтом и сохранением исходного разрешения и частоты кадров, благодаря чему картинка остается четкой без заметного «мыла».';
    } else if (toUpper === 'ICO') {
      lossA = 'Иконка формируется в четком растровом виде с сохранением прозрачного фона PNG. Чтобы избежать смазывания при масштабировании, рекомендуется загружать исходник не менее 256×256 пикселей.';
    } else if (toUpper === 'CSV' || toUpper === 'TXT') {
      lossA = `Текстовые и числовые значения из ${fromUpper} переносятся в кодировке UTF-8 со 100% точностью. Форматирование ячеек, формулы, шрифты и декоративные стили при этом не сохраняются, так как ${toUpper} хранит только чистые данные.`;
    } else if (toUpper === 'DOCX') {
      lossA = 'Текстовый слой и базовая логика абзацев из PDF переносятся точно; при этом сложная многоколоночная верстка или декоративные векторные элементы могут потребовать минимальной правки в текстовом редакторе.';
    } else {
      lossA = `AllConvert выполняет преобразование из ${fromUpper} в ${toUpper} с оптимальными параметрами, максимально сохраняя исходную детализацию и корректность структуры файла.`;
    }

    const optQ = `Каковы оптимальные настройки для конвертации в ${toUpper}?`;
    let optA = '';
    if (isAudioTarget) {
      optA = 'Для музыкальных треков рекомендуем битрейт 320 kbps и частоту дискретизации 44.1 или 48 kHz. Для голосовых заметок, лекций и подкастов достаточно 128–192 kbps — это дополнительно сократит вес файла без потери разборчивости.';
    } else if (isVideoTarget) {
      optA = 'Оптимально использовать стандартный видеокодек H.264 (AVC) со звуком AAC в контейнере MP4 и сохранением оригинального разрешения — это гарантирует плавное воспроизведение в браузерах и на любых устройствах.';
    } else if (toUpper === 'ICO') {
      optA = 'Используйте квадратное изображение PNG с прозрачным фоном и разрешением 256×256 или 512×512 пикселей — так иконка будет выглядеть резко и на вкладках браузера, и на экранах с высоким DPI.';
    } else if (isImageTarget) {
      optA = fromUpper === 'PDF'
        ? `Для четкого чтения мелкого текста со страниц PDF выбирайте высокое качество рендеринга${toUpper === 'PNG' ? ' (PNG сохранит резкость линий и таблиц без JPEG-артефактов)' : ' (85–100% в JPG для компактного размера)'}.`
        : 'Для фотографий в JPG оптимально качество 90–100%, для веба в WebP — 80–85%. Если нужно сохранить прозрачный фон или четкий текст на скриншотах и логотипах, выбирайте PNG.';
    } else if (toUpper === 'CSV') {
      optA = 'Используйте кодировку UTF-8 для корректного отображения кириллицы в Excel, CRM и базах данных. Для многостраничных таблиц Excel (XLSX) проверьте выбор нужного листа перед экспортом.';
    } else if (toUpper === 'TXT') {
      optA = 'Убедитесь, что исходный PDF содержит текстовый слой (выделяемый текст). Извлечение проходит в стандартной кодировке UTF-8, которая корректно открывается в любом редакторе.';
    } else {
      optA = `Стандартный профиль конвертации в ${toUpper} настроен на точный перенос содержимого в кодировке UTF-8 с сохранением совместимости со всеми популярными офисными пакетами.`;
    }

    let devQ = '';
    let devA = '';
    if (isAudioTarget) {
      devQ = `На каких устройствах и плеерах откроется полученный файл ${toUpper}?`;
      devA = `Аудиофайл ${toUpper} поддерживается абсолютно всеми современными и классическими системами: Windows, macOS, Linux, Android, iOS, любыми встроенными плеерами, браузерами, автомагнитолами и Smart TV.`;
    } else if (isVideoTarget) {
      devQ = `На каких устройствах и видеоплеерах воспроизведется файл ${toUpper}?`;
      devA = `Видео ${toUpper} воспроизводится без установки дополнительных кодеков на Windows, macOS, iPhone/iPad, Android, в веб-браузерах (Chrome, Safari, Firefox, Edge), мессенджерах и на телевизорах Smart TV.`;
    } else if (isImageTarget) {
      devQ = `В каких программах и на каких устройствах откроется изображение ${toUpper}?`;
      devA = toUpper === 'ICO'
        ? 'Файл ICO нативно поддерживается операционной системой Windows для значков программ и ярлыков, а также всеми браузерами (Chrome, Safari, Firefox, Edge) в качестве favicon сайта.'
        : `Изображение ${toUpper} открывается стандартными просмотрщиками Windows, macOS, iOS и Android, всеми браузерами, графическими редакторами (Photoshop, Figma, GIMP), офисными пакетами и принимается любыми сайтами и маркетплейсами.`;
    } else {
      devQ = `В каких программах откроется полученный файл ${toUpper}?`;
      if (toUpper === 'CSV') {
        devA = 'Файл CSV открывается в Microsoft Excel, LibreOffice Calc, Google Таблицах, Блокноте/VS Code, а также без проблем импортируется в 1С, CRM-системы, SQL-базы и скрипты анализа данных (Python, R).';
      } else if (toUpper === 'TXT') {
        devA = 'Обычный текстовый файл TXT открывается любым устройством и программой без исключений: Блокнот (Windows), TextEdit (macOS), VS Code, мобильные заметки и все веб-браузеры.';
      } else {
        devA = `Документ ${toUpper} открывается в Microsoft Office (Word), LibreOffice Writer, Google Документах, «МойОфис» и встроенных просмотрщиках на Windows, macOS, iOS и Android.`;
      }
    }

    const privQ = `Безопасно ли конвертировать конфиденциальные файлы на AllConvert?`;
    const privA = `Да, на 100% безопасно. Сервис AllConvert работает по принципу Zero-Server: вся обработка происходит исключительно в оперативной памяти вашего браузера с помощью WebAssembly. Ваши файлы никогда не отправляются на удаленные серверы и не покидают ваше устройство.`;

    return [
      { q: diffQ, a: diffA },
      { q: lossQ, a: lossA },
      { q: optQ, a: optA },
      { q: devQ, a: devA },
      { q: privQ, a: privA },
    ];
  }

  if (lang === 'en') {
    const diffA = isVideoToAudio
      ? `${fromUpper} is a full video container combining video frames and audio tracks, resulting in large files. Extracting to ${toUpper} isolates just the audio stream, cutting file size by 10–20x for convenient listening anywhere.`
      : isDocTarget
      ? `${fromUpper} and ${toUpper} serve distinct data workflows: ${fromUpper} preserves original layout or nested structures, while ${toUpper} provides clean, portable access in spreadsheets, editors, and analytics tools.`
      : isImageTarget
      ? `${fromUpper} and ${toUpper} are designed for different graphic pipelines: ${fromUpper} prioritizes source capture, web compression, or fixed page layout, whereas ${toUpper} guarantees universal compatibility across editors and platforms.`
      : `${fromUpper} and ${toUpper} target different playback environments: converting ${fromUpper} to ${toUpper} maximizes cross-platform compatibility, compression efficiency, and instant opening on modern devices.`;

    const lossA = ['PNG', 'WAV', 'FLAC'].includes(toUpper)
      ? `No, ${toUpper} uses lossless encoding, preserving 100% of the visual or acoustic fidelity present in the ${fromUpper} source.`
      : toUpper === 'CSV' || toUpper === 'TXT'
      ? `All text and tabular values from ${fromUpper} are extracted accurately in UTF-8. Decorative formatting, fonts, and formulas are omitted because ${toUpper} stores pure plain data.`
      : `AllConvert uses high-quality encoding profiles by default so ${toUpper} outputs retain crisp clarity and natural fidelity with minimal perceptual difference.`;

    const optA = isAudioTarget
      ? 'For music, 256–320 kbps at 44.1/48 kHz preserves studio detail. For voice recordings, lectures, and podcasts, 128–192 kbps gives clear speech with much smaller file sizes.'
      : isVideoTarget
      ? 'Use the default H.264/MP4 profile with original resolution and AAC audio for universal playback in web browsers, mobile devices, and desktop media players.'
      : isImageTarget
      ? (toUpper === 'ICO'
        ? 'Upload a square transparent PNG (256×256 or 512×512 px) so your favicon or Windows icon stays sharp on high-DPI displays.'
        : 'A 90%–100% quality setting is ideal for JPG photos, 80%–85% for web-ready WebP, and PNG when lossless edges or transparency are required.')
      : 'Use standard UTF-8 export defaults for reliable character encoding in Excel, Google Sheets, databases, and text editors without garbled symbols.';

    const devQ = isDocTarget
      ? `Which apps and systems can open the converted ${toUpper} file?`
      : isImageTarget
      ? `Which programs and devices support the converted ${toUpper} image?`
      : `Which devices and media players will open the converted ${toUpper} file?`;

    const devA = isDocTarget
      ? `The resulting ${toUpper} file opens seamlessly in Microsoft Office, Excel, LibreOffice, Google Docs/Sheets, VS Code, standard text editors, and data pipelines on Windows, macOS, Linux, iOS, and Android.`
      : isImageTarget
      ? `The converted ${toUpper} file opens natively in built-in photo viewers on Windows, macOS, iOS, and Android, all modern web browsers, and graphic editors such as Photoshop, Figma, and GIMP.`
      : `The resulting ${toUpper} file plays natively across Windows, macOS, iOS (iPhone/iPad), Android, Linux, modern browsers, in-car multimedia systems, and smart TVs.`;

    return [
      { q: `What is the key difference between ${fromUpper} and ${toUpper}?`, a: diffA },
      { q: `Is there any quality or data loss when converting ${fromUpper} to ${toUpper}?`, a: lossA },
      { q: `What are the recommended settings for converting to ${toUpper}?`, a: optA },
      { q: devQ, a: devA },
      {
        q: 'Is my personal data safe during this conversion?',
        a: "Absolutely 100% secure. AllConvert runs client-side via WebAssembly. Your files stay inside your browser's local RAM and are never uploaded or stored on any external servers.",
      },
    ];
  }

  if (lang === 'zh') {
    const diffA = isVideoToAudio
      ? `${fromUpper} 是包含画面与音轨的视频容器，文件体积较大；转换为 ${toUpper} 可直接提取纯净音频流，将体积缩小 10–20 倍，方便随时收听。`
      : isDocTarget
      ? `${fromUpper} 与 ${toUpper} 服务于不同的办公与数据处理场景：${fromUpper} 侧重原始排版或嵌套结构，而 ${toUpper} 便于在表格软件、文本编辑器及分析脚本中直接编辑与导入。`
      : isImageTarget
      ? `${fromUpper} 与 ${toUpper} 面向不同的图像应用：${fromUpper} 多用于原始拍摄、网页高压缩或固定文档页面，而 ${toUpper} 在各类操作系统、设计软件和网站上传中具有极佳兼容性。`
      : `${fromUpper} 与 ${toUpper} 针对不同播放环境设计，转换为 ${toUpper} 可获得更广泛的设备兼容性和更理想的压缩效率。`;

    const lossA = ['PNG', 'WAV', 'FLAC'].includes(toUpper)
      ? `不会。${toUpper} 采用无损编码，可 100% 精准保留 ${fromUpper} 原文件中的全部画质或音质细节。`
      : toUpper === 'CSV' || toUpper === 'TXT'
      ? `${fromUpper} 中的文本和表格数据会以 UTF-8 编码精准提取；由于 ${toUpper} 仅保存纯数据，字体样式、颜色及公式不会被保留。`
      : `AllConvert 默认采用高保真配置进行转换，确保生成的 ${toUpper} 文件保持清晰锐利，日常使用几乎察觉不到画质或音质损失。`;

    const optA = isAudioTarget
      ? '音乐建议选择 256–320 kbps 比特率；语音、讲座与播客选择 128–192 kbps 即可兼顾清晰人声与小巧体积。'
      : isVideoTarget
      ? '建议使用默认的 H.264/MP4 编码并保持原始分辨率，以确保在浏览器、手机和电脑上流畅兼容播放。'
      : isImageTarget
      ? (toUpper === 'ICO'
        ? '推荐使用 256×256 或 512×512 像素的方形透明 PNG 原图，在高分屏下也能保持图标边缘锐利。'
        : '照片转为 JPG 建议设为 90%–100% 质量，网页 WebP 建议 80%–85%，需要透明背景或无损清晰度时请选择 PNG。')
      : '保持默认的 UTF-8 编码导出即可在 Excel、WPS、Google 表格与各类代码编辑器中正确显示中文，避免乱码。';

    const devQ = isDocTarget
      ? `转换生成的 ${toUpper} 文件可以在哪些软件中打开？`
      : isImageTarget
      ? `转换生成的 ${toUpper} 图片支持哪些程序和设备？`
      : `转换生成的 ${toUpper} 文件可以在哪些设备和播放器上播放？`;

    const devA = isDocTarget
      ? `生成的 ${toUpper} 文件可在 Microsoft Office、Excel、WPS、LibreOffice、Google 文档/表格、VS Code 以及 Windows、macOS、iOS 和 Android 系统的默认编辑器中直接打开。`
      : isImageTarget
      ? `生成的 ${toUpper} 图像可直接通过 Windows、macOS、iOS 和 Android 自带看图工具、主流浏览器及 Photoshop、Figma 等设计软件原生打开。`
      : `生成的 ${toUpper} 文件可在 Windows、macOS、iOS (iPhone/iPad)、Android、Linux 设备以及浏览器、车载系统和智能电视上原生播放。`;

    return [
      { q: `${fromUpper} 与 ${toUpper} 之间有什么本质区别？`, a: diffA },
      { q: `从 ${fromUpper} 转换为 ${toUpper} 会损失画质、音质或数据吗？`, a: lossA },
      { q: `转换为 ${toUpper} 时的最佳推荐参数是什么？`, a: optA },
      { q: devQ, a: devA },
      {
        q: '在 AllConvert 上转换私人或商务文件安全吗？',
        a: '100% 绝对安全。AllConvert 完全基于浏览器端 WebAssembly 技术本地运行，文件仅在您设备的内存中处理，绝不会上传至任何云端服务器。',
      },
    ];
  }

  if (lang === 'es') {
    const diffA = isVideoToAudio
      ? `${fromUpper} es un contenedor de vídeo completo con pista visual y sonido; extraerlo a ${toUpper} conserva únicamente el audio, reduciendo el tamaño entre 10 y 20 veces.`
      : isDocTarget
      ? `${fromUpper} y ${toUpper} cumplen distintos flujos de trabajo: ${fromUpper} conserva el diseño fijo o estructuras anidadas, mientras que ${toUpper} facilita la edición en hojas de cálculo, editores de texto e importación de datos.`
      : isImageTarget
      ? `${fromUpper} y ${toUpper} están orientados a diferentes usos gráficos: ${fromUpper} prioriza captura móvil, compresión web o página de documento, mientras que ${toUpper} garantiza compatibilidad universal.`
      : `${fromUpper} y ${toUpper} responden a distintos entornos: convertir a ${toUpper} maximiza la compatibilidad, ligereza y reproducción inmediata en dispositivos actuales.`;

    const lossA = ['PNG', 'WAV', 'FLAC'].includes(toUpper)
      ? `No, ${toUpper} emplea compresión sin pérdidas (Lossless), preservando el 100% de los detalles del archivo ${fromUpper} original.`
      : toUpper === 'CSV' || toUpper === 'TXT'
      ? `Todos los valores de texto y tabla de ${fromUpper} se extraen con precisión en UTF-8; los estilos visuales y fórmulas se omiten porque ${toUpper} almacena datos puros.`
      : `AllConvert utiliza perfiles de alta fidelidad de forma predeterminada para mantener la máxima nitidez y calidad en el archivo ${toUpper} resultante.`;

    const optA = isAudioTarget
      ? 'Para música recomendamos 256–320 kbps; para voz, clases y podcasts basta con 128–192 kbps para obtener audio nítido con un tamaño reducido.'
      : isVideoTarget
      ? 'Mantenga el perfil estándar H.264/MP4 con la resolución original para asegurar una reproducción fluida en navegadores, móviles y televisores.'
      : isImageTarget
      ? (toUpper === 'ICO'
        ? 'Utilice una imagen PNG cuadrada transparente (256×256 o 512×512 px) para que su favicon o icono de Windows se vea nítido.'
        : 'Un ajuste de calidad del 90%–100% es ideal para fotos JPG, 80%–85% para WebP web y PNG si necesita transparencia o bordes nítidos.')
      : 'Use la exportación estándar en UTF-8 para abrir sus datos sin errores de caracteres en Excel, Google Sheets o bases de datos.';

    const devQ = isDocTarget
      ? `¿En qué programas se abrirá el archivo ${toUpper} convertido?`
      : isImageTarget
      ? `¿En qué programas y dispositivos se abrirá la imagen ${toUpper}?`
      : `¿En qué dispositivos y reproductores se abrirá el archivo ${toUpper}?`;

    const devA = isDocTarget
      ? `El archivo ${toUpper} se abre sin problemas en Microsoft Office, Excel, LibreOffice, Documentos/Hojas de cálculo de Google, editores de texto y herramientas de análisis en Windows, Mac, Linux, iOS y Android.`
      : isImageTarget
      ? `La imagen ${toUpper} es compatible con los visores nativos de Windows, macOS, Android e iPhone, todos los navegadores web y editores gráficos como Photoshop o Figma.`
      : `El archivo ${toUpper} es compatible con ordenadores Windows y Mac, teléfonos Android e iPhone, navegadores web, sistemas multimedia para automóviles y televisores inteligentes.`;

    return [
      { q: `¿Cuál es la diferencia fundamental entre ${fromUpper} y ${toUpper}?`, a: diffA },
      { q: `¿Se pierde calidad o información al convertir de ${fromUpper} a ${toUpper}?`, a: lossA },
      { q: `¿Cuáles son los ajustes óptimos para convertir a ${toUpper}?`, a: optA },
      { q: devQ, a: devA },
      {
        q: '¿Es seguro procesar archivos confidenciales en AllConvert?',
        a: 'Totalmente seguro. AllConvert funciona mediante WebAssembly en el navegador de su dispositivo: ningún archivo se carga en servidores remotos ni abandona su equipo.',
      },
    ];
  }

  // German
  const diffA = isVideoToAudio
    ? `${fromUpper} ist ein vollständiger Videocontainer mit Bild- und Tonspur; die Extraktion nach ${toUpper} speichert nur das Audiosignal und reduziert die Dateigröße um das 10- bis 20-Fache.`
    : isDocTarget
    ? `${fromUpper} und ${toUpper} erfüllen unterschiedliche Aufgaben: Während ${fromUpper} festes Layout oder verschachtelte Strukturen bewahrt, ermöglicht ${toUpper} die direkte Bearbeitung in Tabellen, Texteditoren und Datenpipelines.`
    : isImageTarget
    ? `${fromUpper} und ${toUpper} sind für verschiedene Grafik-Workflows gedacht: ${fromUpper} fokussiert mobile Aufnahme, Web-Kompression oder Dokumentseiten, während ${toUpper} maximale Kompatibilität in allen Programmen bietet.`
    : `${fromUpper} und ${toUpper} sind für verschiedene Plattformen optimiert: Die Konvertierung in ${toUpper} sorgt für maximale Interoperabilität und flüssige Wiedergabe.`;

  const lossA = ['PNG', 'WAV', 'FLAC'].includes(toUpper)
    ? `Nein, ${toUpper} nutzt verlustfreie Kompression (Lossless) und bewahrt 100% der Details der ${fromUpper}-Quelldatei.`
    : toUpper === 'CSV' || toUpper === 'TXT'
    ? `Alle Text- und Tabellenwerte aus ${fromUpper} werden exakt in UTF-8 übertragen. Formatierungen, Schriftarten und Formeln entfallen, da ${toUpper} reine Rohdaten speichert.`
    : `AllConvert nutzt standardmäßig hochwertige Kodierungsprofile, sodass die ${toUpper}-Ausgabe gestochen scharf und detailgetreu bleibt.`;

  const optA = isAudioTarget
    ? 'Für Musik empfehlen wir 256–320 kbps; für Sprachaufnahmen und Podcasts reichen 128–192 kbps bei deutlich kleinerer Dateigröße.'
    : isVideoTarget
    ? 'Verwenden Sie das Standardprofil H.264/MP4 bei Originalauflösung für optimale Wiedergabe in Browsern, auf Smartphones und Desktops.'
    : isImageTarget
    ? (toUpper === 'ICO'
      ? 'Verwenden Sie ein quadratisches transparentes PNG (256×256 oder 512×512 Pixel), damit das Favicon bzw. Windows-Symbol gestochen scharf bleibt.'
      : 'Eine Qualität von 90%–100% eignet sich ideal für JPG-Fotos, 80%–85% für WebP und PNG bei Bedarf an Transparenz oder verlustfreien Kanten.')
    : 'Die Standard-UTF-8-Ausgabe sorgt für fehlerfreie Umlaute und Sonderzeichen in Excel, LibreOffice, Google Tabellen und Texteditoren.';

  const devQ = isDocTarget
    ? `In welchen Programmen lässt sich die konvertierte ${toUpper}-Datei öffnen?`
    : isImageTarget
    ? `Auf welchen Geräten und in welchen Programmen öffnet sich das ${toUpper}-Bild?`
    : `Auf welchen Geräten und Playern lässt sich die konvertierte ${toUpper}-Datei abspielen?`;

  const devA = isDocTarget
    ? `Die fertige ${toUpper}-Datei öffnet sich problemlos in Microsoft Office, Excel, LibreOffice, Google Docs/Tabellen, Texteditoren und Datenanalyse-Tools auf Windows, macOS, Linux, iOS und Android.`
    : isImageTarget
    ? `Das ${toUpper}-Bild wird nativ von Bildbetrachtern unter Windows, macOS, iOS und Android, allen Webbrowsern sowie Grafikprogrammen wie Photoshop, Figma und GIMP unterstützt.`
    : `Die fertige ${toUpper}-Datei kann auf Windows, macOS, Android, iPhone/iPad, Linux sowie in Webbrowsern, Autoradios und auf Smart-TVs direkt wiedergegeben werden.`;

  return [
    { q: `Was ist der grundlegende Unterschied zwischen ${fromUpper} und ${toUpper}?`, a: diffA },
    { q: `Geht bei der Konvertierung von ${fromUpper} in ${toUpper} Qualität oder Inhalt verloren?`, a: lossA },
    { q: `Was sind die optimalen Einstellungen für die Konvertierung in ${toUpper}?`, a: optA },
    { q: devQ, a: devA },
    {
      q: 'Sind meine vertraulichen Dateien bei AllConvert sicher?',
      a: 'Ja, zu 100%. AllConvert arbeitet lokal im Arbeitsspeicher Ihres Browsers mittels WebAssembly. Es werden keinerlei Dateien an externe Server übertragen.',
    },
  ];
}

/**
 * Returns comprehensive, deeply articulated format profile and comparison FAQs
 * meeting all criteria of the technical specification.
 */
export function getDetailedConversionDossier(
  fromFormat: string,
  toFormat: string,
  category: ConversionCategory,
  lang: string = 'ru'
): DetailedConversionDossier {
  const supportedLangs = ['ru', 'en', 'zh', 'es', 'de'];
  const effectiveLang = supportedLangs.includes(lang) ? lang : 'ru';

  const normalizeKey = (raw: string): string => {
    const key = (raw || '').toUpperCase().trim();
    if (key === 'HEIF') return 'HEIC';
    if (key === 'JPEG') return 'JPG';
    if (key.includes('DOCX') || key.includes('WORD')) return 'DOCX';
    return key;
  };

  const fromUpper = normalizeKey(fromFormat);
  const toUpper = normalizeKey(toFormat);

  const fromProfile =
    FORMAT_DATA[fromUpper]?.[effectiveLang] ||
    generateDynamicProfile(fromUpper || 'SOURCE', category, effectiveLang);

  const toProfile =
    FORMAT_DATA[toUpper]?.[effectiveLang] ||
    generateDynamicProfile(toUpper || 'TARGET', category, effectiveLang);

  const faqs = generateFormatPairFAQs(fromUpper, toUpper, category, effectiveLang);

  return {
    fromProfile,
    toProfile,
    faqs,
  };
}
