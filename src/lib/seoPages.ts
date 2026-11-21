import { ConversionCategory } from '../types/converter';

export interface SeoConversionRoute {
  slug: string; // e.g. "heic-to-jpg"
  fromFormat: string; // e.g. "HEIC"
  toFormat: string; // e.g. "JPG"
  category: ConversionCategory;
  title: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  descriptionParagraphs: string[];
  steps: { step: number; title: string; text: string }[];
  features: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  translations?: Record<string, Partial<Omit<SeoConversionRoute, 'slug' | 'fromFormat' | 'toFormat' | 'category' | 'translations'>>>;
}

export const POPULAR_SEO_ROUTES: Record<string, SeoConversionRoute> = {
  'heic-to-jpg': {
    slug: 'heic-to-jpg',
    fromFormat: 'HEIC',
    toFormat: 'JPG',
    category: 'image',
    title: 'Конвертер HEIC в JPG онлайн — быстро и бесплатно | AllConvert',
    metaDescription: 'Бесплатный онлайн конвертер HEIC в JPG. Преобразуйте фото с iPhone и iPad в формат JPG прямо в браузере без потери качества и загрузки на сервер.',
    h1: 'Бесплатный онлайн конвертер HEIC в JPG',
    subtitle: 'Мгновенное декодирование фотографий Apple iOS в качественные файлы JPG без отправки на сервер',
    descriptionParagraphs: [
      'Формат HEIC (High Efficiency Image Container) используется по умолчанию на устройствах Apple iPhone и iPad для экономии места. Однако многие операционные системы, Windows, веб-сайты и старые программы не могут открывать файлы HEIC.',
      'AllConvert позволяет сгенерировать классический файл JPG прямо на вашем устройстве с помощью технологий WebAssembly. Ваши личные фотографии не передаются на сторонние серверы, что гарантирует 100% конфиденциальность и молниеносную скорость.'
    ],
    steps: [
      { step: 1, title: 'Выберите файлы HEIC / HEIF', text: 'Перетащите ваши снимки с iPhone в область загрузки или нажмите кнопку выбор файлов.' },
      { step: 2, title: 'Настройте качество (опционально)', text: 'Укажите желаемый уровень сжатия в настройках или оставьте 100% максимальное качество.' },
      { step: 3, title: 'Скачайте готовые JPG', text: 'Запустите процесс и мгновенно сохраните готовые изображения JPG по отдельности или единым ZIP-архивом.' }
    ],
    features: [
      { title: '🔒 Полная приватность', text: 'Декодирование происходит локально в вашем браузере. Файлы не покидают ваше устройство.' },
      { title: '⚡ Быстрое пакетное сжатие', text: 'Конвертируйте десятки фотографий одновременно без ограничений на размер или количество.' },
      { title: '🌈 Сохранение цветов', text: 'Сохраняем максимальную детализацию и точную цветопередачу исходных кадров.' }
    ],
    faqs: [
      { q: 'Почему файлы с iPhone сохраняются в HEIC?', a: 'Apple использует формат HEIC, так как он обеспечивает вдвое меньший размер файла при сохранении высокого качества по сравнению с устаревшим JPG.' },
      { q: 'Безопасно ли конвертировать личные снимки в AllConvert?', a: 'Абсолютно! Обработка HEIC выполняется локально в вашем браузере с помощью WebAssembly, файлы не загружаются ни на какие серверы.' },
      { q: 'Можно ли конвертировать несколько HEIC файлов сразу?', a: 'Да, AllConvert поддерживает пакетную загрузку и конвертацию неограниченного числа файлов с последующей выгрузкой в ZIP.' }
    ],
    translations: {
      en: {
        title: 'HEIC to JPG Converter Online Free — Fast & Private | AllConvert',
        metaDescription: 'Convert Apple iPhone HEIC and HEIF photos to JPG directly in your browser. Zero server uploads, batch ZIP export, and full color fidelity.',
        h1: 'Free Online HEIC to JPG Converter',
        subtitle: 'Decode Apple iOS HEIC photos into universally compatible JPG images locally in your browser without uploading private pictures',
        descriptionParagraphs: [
          'Apple uses the HEIC (High Efficiency Image Container) format by default on iPhone and iPad to save storage space using HEVC compression. Unfortunately, Windows apps, older Mac software, web forms, and many editors still fail to open .heic photos natively.',
          'AllConvert decodes your HEIC and HEIF shots directly inside your browser RAM via WebAssembly and exports crisp JPG files. Because nothing leaves your computer or phone, personal photos stay 100% private with no upload waiting time.'
        ],
        steps: [
          { step: 1, title: 'Add HEIC / HEIF photos', text: 'Drag and drop your iPhone photos into the upload zone or click "Choose Files" to select a batch.' },
          { step: 2, title: 'Adjust JPEG quality (optional)', text: 'Keep the default 100% quality for maximum sharpness or fine-tune compression in settings.' },
          { step: 3, title: 'Download your JPGs', text: 'Run conversion and save individual JPG photos or bundle the entire batch into a single ZIP archive.' }
        ],
        features: [
          { title: '🔒 100% Private Photo Processing', text: 'HEIC decoding runs strictly inside browser memory — your camera roll never touches external servers.' },
          { title: '⚡ Batch iPhone Photo Export', text: 'Convert dozens or hundreds of HEIC images together and download them all as one ZIP.' },
          { title: '🌈 True Color & Detail Retention', text: 'Maintains original sRGB color tones and fine sharpness without harsh compression artifacts.' }
        ],
        faqs: [
          { q: 'Why do iPhone photos save as .HEIC files?', a: 'Apple adopted HEIC because it cuts photo file size roughly in half compared to JPG while preserving high detail and 16-bit color depth.' },
          { q: 'Are my personal iPhone photos uploaded to a cloud server?', a: 'Never. AllConvert decodes HEIC frames locally on your own device via WebAssembly, ensuring complete privacy.' },
          { q: 'Can I convert a whole folder of HEIC images at once?', a: 'Yes. Select multiple HEIC or HEIF files together, convert the batch in one click, and download everything in a ZIP archive.' }
        ]
      },
      zh: {
        title: '免费在线 HEIC 转 JPG 转换器 — 安全私密 | AllConvert',
        metaDescription: '直接在浏览器中将苹果 iPhone HEIC/HEIF 照片转换为通用 JPG。无需上传服务器，支持批量转换与 ZIP 打包下载。',
        h1: '免费在线 HEIC 转 JPG 转换器',
        subtitle: '在浏览器本地即时解码苹果 iOS HEIC 照片并导出高质量 JPG，个人照片绝不上传云端',
        descriptionParagraphs: [
          'Apple 在 iPhone 和 iPad 上默认采用基于 HEVC 编码的 HEIC 格式来节省手机空间。但许多 Windows 程序、办公软件以及网页上传表单仍无法直接打开 .heic 图片。',
          'AllConvert 利用 WebAssembly 在您的设备内存中直接将 HEIC 和 HEIF 解码为标准 JPG。照片全程不离开您的电脑或手机，既保护个人隐私，又省去上传等待时间。'
        ],
        steps: [
          { step: 1, title: '选择 HEIC / HEIF 照片', text: '将 iPhone 照片拖入上传区，或点击“选择文件”批量添加多张图片。' },
          { step: 2, title: '设置压缩质量（可选）', text: '默认采用 100% 最高画质输出，您也可以在设置中微调 JPEG 压缩率。' },
          { step: 3, title: '下载 JPG 文件', text: '开始转换后，即可单独保存 JPG 照片或一键打包下载为 ZIP 压缩包。' }
        ],
        features: [
          { title: '🔒 100% 本地隐私保护', text: '所有 HEIC 解码完全在浏览器内存中完成，私人照片绝不上传至任何服务器。' },
          { title: '⚡ 批量处理相册', text: '支持一次性拖入数十张甚至上百张苹果照片，完成后一键打包导出 ZIP。' },
          { title: '🌈 精准色彩还原', text: '完整保留原图色彩层次与细节锐度，避免画面发灰或出现压缩块。' }
        ],
        faqs: [
          { q: '为什么 iPhone 拍的照片是 HEIC 格式？', a: 'HEIC 基于高效的 HEVC 编码，在保持同样画质的同时，体积大约只有传统 JPG 的一半，有助于节省手机存储空间。' },
          { q: '转换私人照片安全吗？会上传到服务器吗？', a: '绝对安全。AllConvert 通过 WebAssembly 在您本机浏览器中直接处理图像，文件不会发送到任何外部服务器。' },
          { q: '可以一次性批量转换多张 HEIC 吗？', a: '可以，您可以同时添加大量 HEIC/HEIF 文件进行批量转换，并一键下载全部结果的 ZIP 压缩包。' }
        ]
      },
      es: {
        title: 'Convertidor de HEIC a JPG en línea gratis — Rápido y privado | AllConvert',
        metaDescription: 'Convierta fotos HEIC y HEIF de iPhone e iPad a formato JPG directamente en su navegador sin subir archivos a servidores.',
        h1: 'Convertidor gratuito de HEIC a JPG en línea',
        subtitle: 'Decodifique fotos HEIC de Apple iOS a imágenes JPG universales en su navegador con total privacidad',
        descriptionParagraphs: [
          'Apple utiliza el formato HEIC por defecto en iPhone e iPad porque reduce a la mitad el peso de las fotos gracias al códec HEVC. Sin embargo, muchos equipos con Windows, plataformas web y editores tradicionales no abren archivos .heic.',
          'AllConvert convierte sus imágenes HEIC y HEIF a JPG clásico directamente en la memoria RAM de su navegador mediante WebAssembly. Sus fotos personales nunca salen de su dispositivo.'
        ],
        steps: [
          { step: 1, title: 'Añada fotos HEIC / HEIF', text: 'Arrastre sus imágenes de iPhone a la zona de carga o haga clic en "Elegir Archivos".' },
          { step: 2, title: 'Ajuste la calidad (opcional)', text: 'Mantenga la calidad predeterminada al 100% o ajuste el nivel JPEG según sus necesidades.' },
          { step: 3, title: 'Descargue los JPG listos', text: 'Inicie la conversión y guarde cada foto JPG por separado o todas juntas en un archivo ZIP.' }
        ],
        features: [
          { title: '🔒 Privacidad total en el navegador', text: 'La decodificación ocurre localmente sin enviar ni almacenar sus fotos en servidores externos.' },
          { title: '⚡ Conversión por lotes rápida', text: 'Procese decenas de fotos de iPhone a la vez y descárguelas en un único archivo ZIP.' },
          { title: '🌈 Fidelidad de color y nitidez', text: 'Conserva los detalles finos y la reproducción cromática original de cada toma.' }
        ],
        faqs: [
          { q: '¿Por qué el iPhone guarda las fotos en HEIC?', a: 'Apple usa HEIC porque ofrece el doble de eficiencia de compresión que JPG manteniendo una gran calidad visual.' },
          { q: '¿Es seguro convertir fotos privadas en AllConvert?', a: 'Totalmente seguro. Todo el proceso se ejecuta localmente en su dispositivo con WebAssembly, sin subidas a la nube.' },
          { q: '¿Puedo convertir varias fotos HEIC al mismo tiempo?', a: 'Sí, puede cargar múltiples archivos HEIC a la vez y descargar todos los JPG convertidos en un solo ZIP.' }
        ]
      },
      de: {
        title: 'HEIC in JPG konvertieren kostenlos online — Schnell & Privat | AllConvert',
        metaDescription: 'Wandeln Sie Apple iPhone HEIC- und HEIF-Fotos direkt im Browser in JPG um. Ohne Server-Upload, mit Stapelverarbeitung und ZIP-Export.',
        h1: 'Kostenloser Online HEIC zu JPG Konverter',
        subtitle: 'Dekodieren Sie Apple iOS HEIC-Bilder direkt im Browser in kompatible JPG-Dateien — ohne Cloud-Upload',
        descriptionParagraphs: [
          'Apple speichert Fotos auf iPhone und iPad standardmäßig im platzsparenden HEIC-Format auf Basis von HEVC. Viele Windows-Programme, ältere Bildbearbeiter und Upload-Portale unterstützen .heic-Dateien jedoch bis heute nicht.',
          'AllConvert dekodiert Ihre HEIC- und HEIF-Aufnahmen lokal über WebAssembly direkt im Arbeitsspeicher Ihres Browsers in klassische JPGs. Ihre privaten Bilder verlassen niemals Ihr Gerät.'
        ],
        steps: [
          { step: 1, title: 'HEIC- / HEIF-Dateien auswählen', text: 'Ziehen Sie Ihre iPhone-Fotos in das Upload-Feld oder wählen Sie mehrere Dateien über den Button.' },
          { step: 2, title: 'JPEG-Qualität festlegen (optional)', text: 'Nutzen Sie standardmäßig 100% Maximalqualität oder passen Sie die Komprimierung in den Einstellungen an.' },
          { step: 3, title: 'Fertige JPGs herunterladen', text: 'Starten Sie die Konvertierung und laden Sie einzelne JPG-Bilder oder alle zusammen als ZIP-Archiv herunter.' }
        ],
        features: [
          { title: '🔒 100% Privatsphäre im Browser', text: 'Lokale Dekodierung ohne Übertragung persönlicher Aufnahmen an fremde Server.' },
          { title: '⚡ Schnelle Stapelverarbeitung', text: 'Konvertieren Sie Dutzende iPhone-Fotos gleichzeitig und exportieren Sie alles bequem als ZIP.' },
          { title: '🌈 Detail- und Farbtreue', text: 'Erhält Schärfe, Kontrast und natürliche sRGB-Farbtöne ohne störende Artefakte.' }
        ],
        faqs: [
          { q: 'Warum speichert das iPhone Bilder im HEIC-Format?', a: 'HEIC halbiert den Speicherbedarf gegenüber klassischem JPG bei gleicher Bildqualität und spart so wertvollen Speicherplatz.' },
          { q: 'Werden meine privaten Bilder auf einen Server hochgeladen?', a: 'Nein. AllConvert verarbeitet HEIC-Dateien ausschließlich lokal per WebAssembly im Speicher Ihres eigenen Browsers.' },
          { q: 'Kann ich mehrere HEIC-Dateien auf einmal umwandeln?', a: 'Ja, die Stapelverarbeitung unterstützt beliebig viele Bilder gleichzeitig inklusive praktischem ZIP-Download.' }
        ]
      }
    }
  },
  'png-to-jpg': {
    slug: 'png-to-jpg',
    fromFormat: 'PNG',
    toFormat: 'JPG',
    category: 'image',
    title: 'Конвертер PNG в JPG онлайн бесплатно | AllConvert',
    metaDescription: 'Конвертируйте изображения PNG в формат JPG онлайн. Уменьшайте размер файлов без потери качества. Быстро, бесплатно и без регистрации.',
    h1: 'Онлайн конвертер PNG в JPG',
    subtitle: 'Уменьшайте размер файлов PNG и оптимизируйте изображения для веб-сайтов и публикаций',
    descriptionParagraphs: [
      'Файлы PNG обеспечивают отличное качество и прозрачность, но часто имеют большой вес. Преобразование PNG в JPG помогает существенно сократить размер файлов для быстрой загрузки страниц и отправки по почте.',
      'Наш сервис позволяет конвертировать прозрачный фоновый цвет в белый и сжимать снимки с выбранным уровнем качества прямо в браузере.'
    ],
    steps: [
      { step: 1, title: 'Загрузите PNG', text: 'Перетащите ваши файлы PNG в конвертер.' },
      { step: 2, title: 'Запустите конвертацию', text: 'Нажмите кнопку «Конвертировать все» или настройте параметры сжатия.' },
      { step: 3, title: 'Сохраните результат', text: 'Скачайте сжатые JPG файлы на ваш ПК или телефон.' }
    ],
    features: [
      { title: '📉 Экономия места', text: 'Сокращайте объем занимаемой памяти до 80% за счет сжатия JPEG.' },
      { title: '🚀 Мгновенно в браузере', text: 'Без ожидания загрузки на сервер и без очередей.' }
    ],
    faqs: [
      { q: 'Что происходит с прозрачным фоном PNG при сохранении в JPG?', a: 'Так как формат JPG не поддерживает альфа-канал прозрачности, прозрачные области автоматически заменяются на чистый белый цвет.' },
      { q: 'Теряется ли качество при конвертации?', a: 'Вы можете установить slider качества на 100% для максимальной четкости деталей.' }
    ],
    translations: {
      en: {
        title: 'PNG to JPG Converter Online Free — Reduce File Size | AllConvert',
        metaDescription: 'Convert PNG images to lightweight JPG format online right in your browser. Automatically fills transparency with white and shrinks file size up to 80%.',
        h1: 'Online PNG to JPG Converter',
        subtitle: 'Shrink heavy PNG graphics into fast-loading JPG photos locally in your browser without server uploads',
        descriptionParagraphs: [
          'PNG files use lossless compression and alpha transparency, which makes screenshots, product photos, and scanned documents unnecessarily large for email attachments, web pages, and social uploads.',
          'AllConvert re-encodes PNG images into compact JPG files directly on your device using browser Canvas and WebAssembly. Transparent pixels cleanly convert to a solid white background, while you keep full control over JPEG compression quality.'
        ],
        steps: [
          { step: 1, title: 'Upload PNG files', text: 'Drag and drop one or multiple PNG images into the converter zone or paste directly from clipboard.' },
          { step: 2, title: 'Pick quality & convert', text: 'Leave quality at 100% or adjust compression in settings, then click "Convert".' },
          { step: 3, title: 'Save your JPG files', text: 'Download optimized JPG images individually or export the entire batch as a ZIP file.' }
        ],
        features: [
          { title: '📉 Up to 80% Smaller Files', text: 'Dramatically reduce oversized PNG screenshots and photos for faster web and email sharing.' },
          { title: '⬜ Clean White Alpha Flatten', text: 'Transparent PNG backgrounds are automatically rendered onto crisp white rather than black.' },
          { title: '🔒 Zero Server Transfers', text: 'Everything runs offline-capable inside your browser with complete file privacy.' }
        ],
        faqs: [
          { q: 'What happens to a transparent PNG background when converting to JPG?', a: 'Since the JPG standard does not support an alpha transparency channel, transparent areas are automatically filled with a clean solid white background.' },
          { q: 'Will my image look blurry after converting PNG to JPG?', a: 'Not if you use high quality settings. Our default 100% profile keeps crisp details and smooth gradients while still reducing file size on photographic content.' },
          { q: 'Can I batch convert dozens of PNG images to JPG?', a: 'Yes, you can add as many PNG files as you need, convert them all together, and download them in one ZIP archive.' }
        ]
      },
      zh: {
        title: '免费在线 PNG 转 JPG 转换器 — 压缩图片体积 | AllConvert',
        metaDescription: '直接在浏览器中将高体积 PNG 图片转换为轻巧的 JPG 格式。自动将透明背景填充为纯白，本地极速处理，无需上传服务器。',
        h1: '免费在线 PNG 转 JPG 转换器',
        subtitle: '大幅缩小 PNG 截图与图片体积，适配网页发布、邮件发送与快速分享，100% 浏览器本地完成',
        descriptionParagraphs: [
          'PNG 采用无损压缩并包含透明通道，导致高清截图、商品图或扫描件的体积动辄数 MB，在网页加载、邮件发送或社交平台上传时显得过于臃肿。',
          'AllConvert 通过浏览器内置引擎在本地将 PNG 重新编码为紧凑的 JPG 文件。透明区域会自动替换为干净的纯白背景，您还可以自由调整压缩质量滑块以平衡体积与清晰度。'
        ],
        steps: [
          { step: 1, title: '添加 PNG 图片', text: '将一张或多张 PNG 图片拖放到上传区域，或使用 Ctrl+V 直接从剪贴板粘贴。' },
          { step: 2, title: '调整质量并转换', text: '可保留默认 100% 画质或在设置中调整压缩比例，然后点击“转换”。' },
          { step: 3, title: '下载 JPG 文件', text: '单独保存优化后的 JPG 图片，或一键打包下载为 ZIP 压缩包。' }
        ],
        features: [
          { title: '📉 显著缩减文件大小', text: '借助高效 JPEG 压缩算法，将大型 PNG 体积最高缩减 80%。' },
          { title: '⬜ 纯白背景自动填充', text: '智能将 PNG 透明区域转换为干净的白色背景，避免出现黑底问题。' },
          { title: '🔒 零上传隐私保护', text: '图像仅在您设备的浏览器内存中处理，绝不发送到任何远程服务器。' }
        ],
        faqs: [
          { q: 'PNG 图片的透明背景转为 JPG 后会变成什么？', a: '由于 JPG 格式不支持透明通道，透明像素在转换过程中会自动填充为干净的纯白色背景。' },
          { q: 'PNG 转 JPG 后画质会明显下降吗？', a: '使用默认的 100% 或 90% 高画质设置时，照片和图像的锐度与色彩过渡都能得到很好保留。' },
          { q: '支持同时将多个 PNG 转为 JPG 吗？', a: '支持。您可以批量拖入大量 PNG 文件一键转换，并直接打包下载为 ZIP。' }
        ]
      },
      es: {
        title: 'Convertidor de PNG a JPG en línea gratis — Reducir peso | AllConvert',
        metaDescription: 'Convierta imágenes PNG pesadas en archivos JPG ligeros directamente en su navegador. Relleno automático en blanco para transparencias y cero envíos a servidores.',
        h1: 'Convertidor en línea de PNG a JPG',
        subtitle: 'Reduzca drásticamente el tamaño de sus archivos PNG para web, correo y formularios directamente en su navegador',
        descriptionParagraphs: [
          'El formato PNG ofrece calidad sin pérdidas y canal alfa, pero genera archivos muy pesados en capturas de pantalla, fotografías y documentos escaneados que ralentizan las páginas web o superan los límites de correo electrónico.',
          'AllConvert convierte sus PNG a JPG localmente en la memoria de su dispositivo. Los fondos transparentes se rellenan automáticamente en blanco puro y puede ajustar el nivel de compresión JPEG a su gusto.'
        ],
        steps: [
          { step: 1, title: 'Suba sus imágenes PNG', text: 'Arrastre archivos PNG a la zona de carga o péguelos directamente desde el portapapeles.' },
          { step: 2, title: 'Ajuste la calidad y convierta', text: 'Conserve el 100% de calidad o elija menor peso en ajustes y pulse "Convertir".' },
          { step: 3, title: 'Descargue los JPG', text: 'Guarde cada imagen JPG individualmente o descargue todo el lote en un archivo ZIP.' }
        ],
        features: [
          { title: '📉 Hasta un 80% menos de peso', text: 'Optimice capturas y fotos PNG pesadas para webs rápidas y envíos ligeros.' },
          { title: '⬜ Fondo blanco automático', text: 'Las áreas transparentes se sustituyen por un fondo blanco limpio en lugar de negro.' },
          { title: '🔒 Procesamiento 100% local', text: 'Sin colas ni cargas a servidores remotos: privacidad total en su navegador.' }
        ],
        faqs: [
          { q: '¿Qué ocurre con el fondo transparente del PNG al pasar a JPG?', a: 'Como JPG no soporta transparencia alfa, las zonas transparentes se rellenan automáticamente con color blanco sólido.' },
          { q: '¿Se pierde mucha nitidez al convertir PNG a JPG?', a: 'Con nuestro perfil predeterminado al 100% (o 90% para web), los detalles y colores se mantienen muy nítidos.' },
          { q: '¿Puedo convertir varios PNG a JPG de una sola vez?', a: 'Sí, añada tantos archivos PNG como quiera, conviértalos en lote y descárguelos juntos en un ZIP.' }
        ]
      },
      de: {
        title: 'PNG in JPG umwandeln kostenlos online — Dateigröße reduzieren | AllConvert',
        metaDescription: 'Konvertieren Sie große PNG-Bilder direkt im Browser in kompakte JPG-Dateien. Transparenzen werden sauber weiß hinterlegt — ohne Server-Upload.',
        h1: 'Online PNG zu JPG Konverter',
        subtitle: 'Verkleinern Sie schwere PNG-Grafiken lokal im Browser in schlanke, überall kompatible JPG-Fotos',
        descriptionParagraphs: [
          'PNG speichert Bilder verlustfrei inklusive Alphakanal, wodurch Screenshots, Scans und Fotos oft unnötig groß werden und E-Mail-Anhänge oder Webseiten ausbremsen.',
          'AllConvert wandelt Ihre PNG-Dateien direkt im Arbeitsspeicher Ihres Browsers in kompakte JPGs um. Transparente Bereiche werden automatisch auf reines Weiß gelegt, während Sie die Kompressionsstufe frei bestimmen.'
        ],
        steps: [
          { step: 1, title: 'PNG-Dateien laden', text: 'Ziehen Sie Ihre PNG-Bilder per Drag & Drop in den Konverter oder fügen Sie sie per Strg+V ein.' },
          { step: 2, title: 'Qualität wählen & starten', text: 'Behalten Sie 100% Qualität bei oder regeln Sie die Kompression und klicken Sie auf "Konvertieren".' },
          { step: 3, title: 'Fertige JPGs speichern', text: 'Laden Sie die komprimierten JPG-Dateien einzeln oder gesammelt im ZIP-Archiv herunter.' }
        ],
        features: [
          { title: '📉 Bis zu 80% kleinere Dateien', text: 'Reduziert übergroße PNG-Dateien spürbar für schnelleren Versand und Upload.' },
          { title: '⬜ Sauberer weißer Hintergrund', text: 'Transparente Flächen werden zuverlässig mit Weiß statt Schwarz gefüllt.' },
          { title: '🔒 100% lokal im Browser', text: 'Kein Hochladen auf fremde Server — alle Bilder bleiben auf Ihrem Gerät.' }
        ],
        faqs: [
          { q: 'Was passiert mit einem transparenten PNG-Hintergrund bei JPG?', a: 'Da JPG keine Transparenz unterstützt, werden durchsichtige Bereiche automatisch durch einen reinen weißen Hintergrund ersetzt.' },
          { q: 'Geht beim Umwandeln von PNG in JPG sichtbare Qualität verloren?', a: 'Mit den standardmäßigen 100% oder 90% JPEG-Qualität bleiben Kanten und Farben bei Fotos gestochen scharf.' },
          { q: 'Kann ich mehrere PNG-Dateien gleichzeitig konvertieren?', a: 'Ja, Sie können ganze Stapel an PNGs hinzufügen und die fertigen JPGs bequem als ZIP herunterladen.' }
        ]
      }
    }
  },
  'jpg-to-png': {
    slug: 'jpg-to-png',
    fromFormat: 'JPG',
    toFormat: 'PNG',
    category: 'image',
    title: 'Конвертер JPG в PNG онлайн бесплатно | AllConvert',
    metaDescription: 'Преобразуйте картинки и фото JPG в формат PNG с поддержкой высокой четкости и без потерь. Бесплатный удобный инструмент.',
    h1: 'Конвертер JPG в PNG онлайн',
    subtitle: 'Преобразуйте ваши снимки и графику в несжатый формат PNG',
    descriptionParagraphs: [
      'Формат PNG идеально подходит для графического дизайна, логотипов и скетчей, так как использует сжатие без потерь (Lossless). Конвертация JPG в PNG сохраняет четкость текста и элементов дизайна.'
    ],
    steps: [
      { step: 1, title: 'Добавьте JPG файлы', text: 'Выберите файлы на диске или перетащите их в область загрузки.' },
      { step: 2, title: 'Запустите конвертацию', text: 'Убедитесь, что выбран формат PNG, и нажмите кнопку «Конвертировать».' },
      { step: 3, title: 'Скачайте готовые PNG', text: 'Сохраните полученные PNG файлы без потерь по отдельности или единым ZIP-архивом.' }
    ],
    features: [
      { title: '✨ Без потерь качества', text: 'Сохраняем четкие контуры графики и текста.' }
    ],
    faqs: [
      { q: 'Станет ли фото прозрачным при конвертации из JPG в PNG?', a: 'Исходный JPG не содержит прозрачности, поэтому изображения останутся сплошными, но получат формат PNG.' }
    ],
    translations: {
      en: {
        title: 'JPG to PNG Converter Online Free — Lossless Format | AllConvert',
        metaDescription: 'Convert JPG and JPEG photos to lossless PNG format right in your browser. Ideal for editing text, logos, and layered graphics with zero server uploads.',
        h1: 'Free Online JPG to PNG Converter',
        subtitle: 'Transform JPEG photos and graphics into lossless PNG files directly inside your browser for crisp editing',
        descriptionParagraphs: [
          'Every time you re-save a JPG image during design or document work, lossy JPEG compression introduces extra blur and block artifacts around text and sharp edges. Switching to PNG stops further degradation immediately.',
          'AllConvert converts JPG/JPEG images into lossless 24-bit/32-bit PNG files directly on your device without server transfers. It prepares clean graphics ready for Photoshop, Figma, Canva, presentations, and alpha masking.'
        ],
        steps: [
          { step: 1, title: 'Select JPG / JPEG images', text: 'Drop your JPG files into the upload area or pick them directly from disk.' },
          { step: 2, title: 'Verify PNG target & convert', text: 'Ensure PNG is selected as output and click "Convert" for lossless encoding.' },
          { step: 3, title: 'Download PNG files', text: 'Save your lossless PNG graphics one by one or export them all in a single ZIP.' }
        ],
        features: [
          { title: '✨ Lossless Re-encoding', text: 'Prevents new JPEG compression artifacts during repeated editing and layout work.' },
          { title: '🎨 Ready for Design Tools', text: 'Outputs standard PNG files ready for background removal, overlays, and vector placement.' },
          { title: '🔒 100% In-Browser Privacy', text: 'Local RAM processing keeps personal or client graphics strictly on your machine.' }
        ],
        faqs: [
          { q: 'Will converting JPG to PNG automatically make the background transparent?', a: 'No. Because JPG files carry no transparency data, the resulting PNG keeps its existing solid background, ready for you to edit or mask in a graphics editor.' },
          { q: 'Why is the converted PNG larger than the original JPG?', a: 'PNG uses lossless DEFLATE compression that stores exact pixel values without discarding data, which naturally produces larger files than lossy JPEG.' },
          { q: 'Can I convert JPEG and JPG extensions together?', a: 'Yes, both .jpg and .jpeg files are recognized automatically and converted into standard PNG.' }
        ]
      },
      zh: {
        title: '免费在线 JPG 转 PNG 转换器 — 无损编码输出 | AllConvert',
        metaDescription: '在浏览器本地直接将 JPG/JPEG 图片转换为无损 PNG 格式。适合设计修图、文字排版与抠图预处理，零服务器上传。',
        h1: '免费在线 JPG 转 PNG 转换器',
        subtitle: '将 JPG 照片与图像瞬间转换为无损 PNG 格式，方便进一步设计编辑与高清保留',
        descriptionParagraphs: [
          '在设计排版或多次保存过程中，反复导出 JPG 会因为有损压缩导致文字边缘和图形轮廓出现模糊与马赛克伪影。将其转换为无损 PNG 可以立即停止画质二次劣化。',
          'AllConvert 直接在浏览器内存中把 JPG/JPEG 转换为标准无损 PNG，无需上传文件到外部服务器。输出文件可直接导入 Photoshop、Figma 或 PPT 进行抠图与图层合成。'
        ],
        steps: [
          { step: 1, title: '选择 JPG / JPEG 图片', text: '将您的 JPG 文件拖入上传区域，或点击按钮从本地文件夹批量选择。' },
          { step: 2, title: '确认 PNG 并开始转换', text: '确认目标格式为 PNG 后点击“转换”，立即执行本地无损封装。' },
          { step: 3, title: '下载无损 PNG', text: '单独保存转换好的 PNG 图片，或一键打包下载全部结果的 ZIP 压缩包。' }
        ],
        features: [
          { title: '✨ 无损存储防劣化', text: '避免后续修图或反复保存时继续产生新的 JPEG 压缩噪点。' },
          { title: '🎨 适配设计与抠图流程', text: '生成标准 PNG 文件，便于直接在修图软件中添加透明通道或叠加图层。' },
          { title: '🔒 本地安全无上传', text: '设计稿与个人图片全程停留在本地设备内存中，绝不外泄。' }
        ],
        faqs: [
          { q: 'JPG 转成 PNG 后背景会自动变透明吗？', a: '不会。原始 JPG 不包含透明通道信息，转成 PNG 后会保持原有纯色背景，但您可以更方便地在设计软件中对其进行抠图透明化处理。' },
          { q: '为什么转换后的 PNG 文件比原 JPG 更大？', a: 'PNG 采用无损压缩以精准记录每个像素，因此文件体积通常会比采用有损压缩的 JPG 更大。' },
          { q: '是否同时支持 .jpg 和 .jpeg 后缀文件？', a: '是的，系统通过文件头自动识别两种后缀并统一转换为标准 PNG。' }
        ]
      },
      es: {
        title: 'Convertidor de JPG a PNG en línea gratis — Sin pérdidas | AllConvert',
        metaDescription: 'Transforme fotos JPG y JPEG a formato PNG sin pérdidas en su navegador. Perfecto para diseño gráfico, textos nítidos y edición sin subir archivos.',
        h1: 'Convertidor en línea de JPG a PNG',
        subtitle: 'Convierta sus imágenes JPEG al formato PNG sin pérdidas directamente en el navegador para editar con máxima nitidez',
        descriptionParagraphs: [
          'Cada vez que vuelve a guardar una imagen JPG al editarla, la compresión con pérdidas añade artefactos y borrosidad alrededor de textos y logotipos. Pasar a PNG detiene esa pérdida de calidad de inmediato.',
          'AllConvert convierte sus archivos JPG y JPEG en PNG sin pérdidas directamente en su navegador sin subir nada a servidores. Obtenga archivos listos para Photoshop, Figma, presentaciones o recorte de fondos.'
        ],
        steps: [
          { step: 1, title: 'Añada archivos JPG / JPEG', text: 'Arrastre sus imágenes JPG a la zona de carga o selecciónelas desde su equipo.' },
          { step: 2, title: 'Confirme PNG y convierta', text: 'Verifique que PNG esté seleccionado como destino y haga clic en "Convertir".' },
          { step: 3, title: 'Descargue los PNG', text: 'Guarde las imágenes PNG sin pérdidas una por una o todas juntas en un archivo ZIP.' }
        ],
        features: [
          { title: '✨ Guardado sin pérdidas', text: 'Evita nuevos artefactos JPEG cuando necesita seguir editando una imagen.' },
          { title: '🎨 Listo para editores gráficos', text: 'Formato ideal para superposiciones, textos nítidos y posterior edición con transparencia.' },
          { title: '🔒 100% Privado en el navegador', text: 'Sus diseños e imágenes se procesan localmente sin salir de su ordenador.' }
        ],
        faqs: [
          { q: '¿La imagen JPG se volverá transparente al convertirla a PNG?', a: 'No, porque el JPG original no contiene canal alfa; el archivo PNG resultante conserva el fondo actual listo para editarlo en un programa gráfico.' },
          { q: '¿Por qué el archivo PNG pesa más que el JPG original?', a: 'PNG utiliza compresión sin pérdidas (Lossless) que guarda cada píxel con exactitud, ocupando normalmente más espacio que JPEG.' },
          { q: '¿Admite archivos con extensión .jpeg además de .jpg?', a: 'Sí, ambos formatos se detectan automáticamente y se convierten a PNG estándar.' }
        ]
      },
      de: {
        title: 'JPG in PNG umwandeln kostenlos online — Verlustfreies Format | AllConvert',
        metaDescription: 'Konvertieren Sie JPG- und JPEG-Bilder direkt im Browser verlustfrei in PNG. Ideal für Grafikbearbeitung, Logos und scharfe Konturen ohne Server-Upload.',
        h1: 'Online JPG zu PNG Konverter',
        subtitle: 'Wandeln Sie JPEG-Fotos direkt im Browser in verlustfreie PNG-Dateien für die Weiterbearbeitung um',
        descriptionParagraphs: [
          'Jedes erneute Speichern als JPG verursacht bei der Bearbeitung neue Kompressionsartefakte an Schriftzügen und harten Kanten. Der Wechsel zu PNG stoppt diesen Qualitätsverlust sofort.',
          'AllConvert konvertiert JPG- und JPEG-Dateien direkt lokal im Arbeitsspeicher Ihres Browsers in verlustfreie PNG-Grafiken — ideal für Photoshop, Figma, Präsentationen und spätere Freisteller.'
        ],
        steps: [
          { step: 1, title: 'JPG- / JPEG-Dateien wählen', text: 'Ziehen Sie Ihre JPG-Bilder in den Upload-Bereich oder wählen Sie sie lokal aus.' },
          { step: 2, title: 'PNG bestätigen & konvertieren', text: 'Stellen Sie sicher, dass PNG als Zielformat gewählt ist, und klicken Sie auf "Konvertieren".' },
          { step: 3, title: 'PNG-Dateien herunterladen', text: 'Laden Sie die verlustfreien PNG-Bilder einzeln oder gesammelt als ZIP-Archiv herunter.' }
        ],
        features: [
          { title: '✨ Verlustfreie Speicherung', text: 'Verhindert weitere JPEG-Artefakte bei mehrfacher Bearbeitung.' },
          { title: '🎨 Ideal für Grafikdesign', text: 'Standard-PNGs bereit für Ebenenbearbeitung, Overlays und Freistellung.' },
          { title: '🔒 100% Datenschutz im Browser', text: 'Lokale Verarbeitung ohne Übertragung Ihrer Dateien auf fremde Server.' }
        ],
        faqs: [
          { q: 'Wird ein Foto beim Umwandeln von JPG in PNG automatisch transparent?', a: 'Nein. Da JPG keinen Alphakanal speichert, bleibt der vorhandene Hintergrund im PNG erhalten und kann anschließend im Grafikprogramm freigestellt werden.' },
          { q: 'Warum ist die PNG-Datei größer als das ursprüngliche JPG?', a: 'PNG komprimiert verlustfrei und speichert exakte Pixelwerte statt verlustbehafteter JPEG-Blöcke, was mehr Speicherplatz erfordert.' },
          { q: 'Werden sowohl .jpg als auch .jpeg Dateien unterstützt?', a: 'Ja, beide Dateiendungen werden automatisch erkannt und sauber in PNG umgewandelt.' }
        ]
      }
    }
  },
  'webp-to-jpg': {
    slug: 'webp-to-jpg',
    fromFormat: 'WEBP',
    toFormat: 'JPG',
    category: 'image',
    title: 'Конвертер WEBP в JPG онлайн бесплатно | AllConvert',
    metaDescription: 'Быстрый перевод файлов WEBP в привычный формат JPG. Открывайте сохраненные из интернета WEBP картинки в любых редакторах.',
    h1: 'Конвертер WEBP в JPG онлайн',
    subtitle: 'Преобразуйте современные изображения WEBP из интернета в универсальный формат JPG',
    descriptionParagraphs: [
      'Многие сайты отдают изображения в формате WebP. Однако их трудно открыть в старых графических редакторах или встроить в презентации. AllConvert вернет картинкам универсальный формат JPG.'
    ],
    steps: [
      { step: 1, title: 'Загрузите WEBP', text: 'Перетащите WEBP файлы в область загрузки или выберите их на устройстве.' },
      { step: 2, title: 'Настройте параметры', text: 'Выберите желаемое качество сжатия JPEG (до 100%) и запустите обработку.' },
      { step: 3, title: 'Скачайте JPG', text: 'Сохраните совместимые файлы JPG на ПК или смартфон за пару секунд.' }
    ],
    features: [
      { title: '🌐 Совместимость со всеми ПК', text: 'Файлы JPG открываются на любых устройствах и во всех программах.' }
    ],
    faqs: [
      { q: 'Почему файлы из интернета скачиваются в формате WEBP?', a: 'WebP используется веб-сайтами для ускорения загрузки страниц, но JPG остается самым совместимым форматом.' }
    ],
    translations: {
      en: {
        title: 'WEBP to JPG Converter Online Free — Universal Compatibility | AllConvert',
        metaDescription: 'Convert Google WebP images saved from websites into standard JPG format right in your browser. Open web graphics in Photoshop, Office, and any viewer.',
        h1: 'Free Online WEBP to JPG Converter',
        subtitle: 'Turn modern WebP images downloaded from the web into universally accepted JPG files in seconds',
        descriptionParagraphs: [
          'Most modern websites deliver pictures in Google’s WebP format to speed up page loading. However, when you save those images to your computer, older photo viewers, Microsoft PowerPoint/Word, marketplace forms, and legacy editors frequently refuse to recognize .webp files.',
          'AllConvert converts WebP files to standard JPG directly inside your browser memory without uploading anything online. Animated or static WebP frames are cleanly decoded into crisp JPG images compatible with every operating system and app.'
        ],
        steps: [
          { step: 1, title: 'Drop WEBP images', text: 'Drag saved .webp files from your Downloads folder into the browser converter.' },
          { step: 2, title: 'Choose JPEG quality', text: 'Keep 100% maximum quality or adjust the slider in settings, then start conversion.' },
          { step: 3, title: 'Save compatible JPGs', text: 'Download ready-to-use JPG pictures individually or grab the whole batch as a ZIP.' }
        ],
        features: [
          { title: '🌐 Works on Every Device', text: 'Turns web-only .webp images into classic JPGs accepted by every editor and website.' },
          { title: '⚡ Instant Browser Decoding', text: 'No file queue or server upload wait — files convert in milliseconds in RAM.' },
          { title: '📦 Batch ZIP Export', text: 'Convert dozens of WebP downloads at once and save them in a single ZIP archive.' }
        ],
        faqs: [
          { q: 'Why do images downloaded from websites save as .webp instead of .jpg?', a: 'Websites serve WebP to reduce bandwidth and improve page speed, even though many desktop apps still expect JPG or PNG.' },
          { q: 'What happens if my WebP image has a transparent background?', a: 'Because JPG does not support transparency, transparent pixels convert to solid white. If you need to keep transparency, choose WEBP to PNG instead.' },
          { q: 'Is my image quality preserved when converting WEBP to JPG?', a: 'Yes — with our default 100% JPEG quality profile, sharpness and color details remain virtually indistinguishable from the source.' }
        ]
      },
      zh: {
        title: '免费在线 WEBP 转 JPG 转换器 — 通用兼容格式 | AllConvert',
        metaDescription: '在浏览器本地直接将网页保存的 WEBP 图片转换为通用 JPG 格式。轻松解决 Office、旧版看图软件和电商后台打不开 WEBP 的问题。',
        h1: '免费在线 WEBP 转 JPG 转换器',
        subtitle: '将从网页下载的现代 WEBP 图像快速转为随处可打开的通用 JPG 图片',
        descriptionParagraphs: [
          '如今许多网站会下发 Google 开发的 WebP 格式图片以加快网页打开速度。但保存下来后，很多桌面看图工具、Word/PPT 办公套件、旧版 Photoshop 以及各类上传表单却无法识别 .webp 文件。',
          'AllConvert 直接在您本地浏览器内存中将 WebP 解码并保存为标准 JPG，无需将图片上传到外部服务器，几毫秒即可恢复全平台兼容的图片格式。'
        ],
        steps: [
          { step: 1, title: '上传 WEBP 图片', text: '把从网页保存的 .webp 文件直接拖放到转换区域，或点击按钮批量选择。' },
          { step: 2, title: '设置导出质量', text: '默认以 100% 最高品质转换，如有体积要求可在设置中调节压缩滑块。' },
          { step: 3, title: '下载通用 JPG', text: '立即保存标准 JPG 图像，或将批量转换的结果打包下载为 ZIP。' }
        ],
        features: [
          { title: '🌐 全软件通用兼容', text: '轻松解决网页图片无法插入办公文档或无法上传网站的问题。' },
          { title: '⚡ 本地极速解码', text: '无需排队上传，浏览器内存直接毫秒级完成格式转换。' },
          { title: '📦 支持批量打包', text: '可一次性转换几十张网页 WEBP 下载图并导出为单个 ZIP 压缩包。' }
        ],
        faqs: [
          { q: '为什么从网站另存的图片常常变成 .webp 格式？', a: '网站为了加快加载速度普遍采用高压缩的 WebP 格式，但桌面办公和编辑软件仍最广泛支持 JPG。' },
          { q: '如果原 WEBP 图片带有透明背景怎么办？', a: '由于 JPG 不支持透明通道，透明背景会被自动填充为纯白色；如需保留透明背景，建议转换为 PNG。' },
          { q: 'WEBP 转 JPG 会损失清晰度吗？', a: '在默认 100% 画质配置下，图像边缘细节和色彩能够得到高保真还原，肉眼几乎看不出差异。' }
        ]
      },
      es: {
        title: 'Convertidor de WEBP a JPG en línea gratis — Compatibilidad total | AllConvert',
        metaDescription: 'Convierta imágenes WEBP descargadas de internet a formato JPG universal directamente en el navegador, sin subir archivos a servidores.',
        h1: 'Convertidor en línea de WEBP a JPG',
        subtitle: 'Transforme imágenes modernas WebP de internet en archivos JPG compatibles con cualquier editor y dispositivo',
        descriptionParagraphs: [
          'Muchas páginas web sirven las imágenes en formato WebP de Google para cargar más rápido. Sin embargo, al guardarlas en el ordenador, programas antiguos, presentaciones de PowerPoint, formularios y ciertos editores no admiten archivos .webp.',
          'AllConvert convierte archivos WebP a JPG clásico localmente en la memoria de su navegador, sin enviar sus imágenes a servidores externos. Obtenga JPG listos para usar en segundos.'
        ],
        steps: [
          { step: 1, title: 'Cargue archivos WEBP', text: 'Arrastre sus imágenes .webp descargadas a la zona de carga del navegador.' },
          { step: 2, title: 'Ajuste la calidad JPEG', text: 'Conserve el 100% por defecto o elija otra compresión y pulse "Convertir".' },
          { step: 3, title: 'Descargue sus JPG', text: 'Guarde las imágenes JPG compatibles por separado o todas en un único archivo ZIP.' }
        ],
        features: [
          { title: '🌐 Compatible con todo', text: 'Abra sus imágenes en Windows, Mac, Office, móviles y editores clásicos sin errores.' },
          { title: '⚡ Conversión instantánea', text: 'Procesamiento en memoria RAM sin esperas de subida a la nube.' },
          { title: '📦 Lotes en ZIP', text: 'Convierta decenas de descargas WebP juntas en un solo clic.' }
        ],
        faqs: [
          { q: '¿Por qué muchas imágenes de internet se descargan como .webp?', a: 'Las webs usan WebP para ahorrar ancho de banda y cargar más rápido, pero JPG sigue siendo el estándar universal en escritorio.' },
          { q: '¿Qué pasa si la imagen WEBP tiene fondo transparente?', a: 'El formato JPG sustituye las áreas transparentes por blanco sólido. Si necesita mantener la transparencia, convierta de WEBP a PNG.' },
          { q: '¿Se mantiene la calidad visual al pasar de WEBP a JPG?', a: 'Sí, con nuestra configuración predeterminada al 100%, la nitidez y los colores se conservan fielmente.' }
        ]
      },
      de: {
        title: 'WEBP in JPG umwandeln kostenlos online — Universell lesbar | AllConvert',
        metaDescription: 'Konvertieren Sie aus dem Internet gespeicherte WEBP-Bilder direkt im Browser in klassisches JPG — ohne Upload auf fremde Server.',
        h1: 'Online WEBP zu JPG Konverter',
        subtitle: 'Wandeln Sie moderne WebP-Bilder aus dem Web blitzschnell in überall abrufbare JPG-Dateien um',
        descriptionParagraphs: [
          'Viele Websites liefern Bilder im Google-Format WebP aus, um Ladezeiten zu verkürzen. Nach dem Herunterladen verweigern jedoch ältere Bildbetrachter, Office-Programme oder Upload-Portale häufig das Öffnen von .webp-Dateien.',
          'AllConvert wandelt WebP-Grafiken direkt im Arbeitsspeicher Ihres Browsers in universelle JPG-Dateien um — völlig ohne Server-Übertragung und in wenigen Sekunden.'
        ],
        steps: [
          { step: 1, title: 'WEBP-Dateien hochladen', text: 'Ziehen Sie gespeicherte .webp-Dateien einfach per Drag & Drop in den Konverter.' },
          { step: 2, title: 'JPEG-Qualität wählen', text: 'Belassen Sie den Regler auf 100% oder passen Sie ihn an und starten Sie die Umwandlung.' },
          { step: 3, title: 'Kompatible JPGs laden', text: 'Speichern Sie Ihre fertigen JPG-Bilder einzeln oder gesammelt als ZIP-Paket.' }
        ],
        features: [
          { title: '🌐 Überall kompatibel', text: 'Funktioniert in jedem Bildprogramm, Office-Paket und auf jedem Endgerät.' },
          { title: '⚡ Sofort im Browser', text: 'Lokale Verarbeitung im RAM ohne lästige Upload-Wartezeiten.' },
          { title: '📦 Stapel-Download als ZIP', text: 'Verarbeiten Sie ganze Sammlungen an WebP-Downloads gleichzeitig.' }
        ],
        faqs: [
          { q: 'Warum speichern Browser Web-Bilder heute oft als .webp?', a: 'Websites nutzen WebP wegen kleinerer Dateigrößen für schnelleres Laden, während lokale Software häufig weiterhin JPG erwartet.' },
          { q: 'Was passiert mit Transparenz bei WEBP zu JPG?', a: 'Da JPG keinen Alphakanal kennt, werden transparente Flächen weiß gefüllt. Für erhaltene Transparenz wählen Sie besser WEBP zu PNG.' },
          { q: 'Bleibt die Bildqualität beim Konvertieren erhalten?', a: 'Ja, mit der Standardeinstellung von 100% bleiben Details und Farben gestochen scharf.' }
        ]
      }
    }
  },
  'pdf-to-jpg': {
    slug: 'pdf-to-jpg',
    fromFormat: 'PDF',
    toFormat: 'JPG',
    category: 'document',
    title: 'Конвертер PDF в JPG онлайн — извлечение страниц | AllConvert',
    metaDescription: 'Конвертируйте страницы PDF документов в картинки JPG высокого разрешения онлайн. Безопасная обработка в вашем браузере.',
    h1: 'Конвертер PDF в JPG онлайн',
    subtitle: 'Преобразуйте страницы документов PDF в четкие растровые изображения JPG',
    descriptionParagraphs: [
      'Вам нужно переслать страницу договора или скан документа в виде картинки? Наш сервис отрендерит страницы PDF в файлы JPG высокого качества.'
    ],
    steps: [
      { step: 1, title: 'Выберите PDF документ', text: 'Загрузите PDF файл прямо в браузер без отправки на сервер.' },
      { step: 2, title: 'Выберите параметры рендеринга', text: 'При необходимости настройте качество и запустите конвертацию страниц.' },
      { step: 3, title: 'Скачайте изображения JPG', text: 'Каждая страница сохранится в отдельный JPG файл, который можно скачать сразу или в ZIP.' }
    ],
    features: [
      { title: '📄 Поддержка всех страниц', text: 'Быстрый рендеринг страниц векторных документов в растровые снимки.' }
    ],
    faqs: [
      { q: 'Безопасно ли загружать документы PDF?', a: 'Документы рендерятся локально на вашем компьютере с помощью браузерных библиотек PDF, конфиденциальные данные не уходят в сеть.' }
    ],
    translations: {
      en: {
        title: 'PDF to JPG Converter Online Free — Extract Pages | AllConvert',
        metaDescription: 'Convert PDF pages into crisp, high-resolution JPG images directly inside your browser. Zero document uploads, per-page or ZIP export.',
        h1: 'Free Online PDF to JPG Converter',
        subtitle: 'Render multi-page PDF documents into sharp JPG images locally in your browser without uploading sensitive files',
        descriptionParagraphs: [
          'Need to share a single contract page, invoice, presentation slide, or scanned certificate as a standard picture? Converting PDF pages to JPG makes them easy to view on any phone, messenger, or website.',
          'AllConvert renders every PDF page locally inside your browser using PDF.js — meaning contracts, IDs, and confidential reports never touch remote servers.'
        ],
        steps: [
          { step: 1, title: 'Select PDF documents', text: 'Drag and drop one or multiple PDF files directly into the browser converter.' },
          { step: 2, title: 'Adjust quality or pages', text: 'Configure JPEG quality or select specific page ranges in settings, then click "Convert".' },
          { step: 3, title: 'Download JPG pages', text: 'Save each rendered page as a separate JPG image or download the whole document in one ZIP.' }
        ],
        features: [
          { title: '🔒 Private Document Rendering', text: 'Contracts, scans, and bank statements render offline-capable in browser RAM.' },
          { title: '📄 Multi-Page & Selective Export', text: 'Convert every page or pick specific page numbers and export cleanly as ZIP.' },
          { title: '🖼️ High-DPI Crisp Text', text: 'High-resolution rasterization keeps fonts, signatures, and charts sharp.' }
        ],
        faqs: [
          { q: 'Is it safe to convert private PDF contracts or IDs to JPG here?', a: 'Yes, completely safe. AllConvert uses client-side PDF.js rendering inside your own device memory — nothing is uploaded over the internet.' },
          { q: 'Will every page of a multi-page PDF become a separate JPG?', a: 'Yes. Each PDF page is exported as its own numbered JPG image, and you can download them individually or together as a ZIP archive.' },
          { q: 'Can I choose which PDF pages to convert to JPG?', a: 'Yes, multi-page settings let you render all pages or specify custom page ranges before converting.' }
        ]
      },
      zh: {
        title: '免费在线 PDF 转 JPG 转换器 — 高清逐页导出 | AllConvert',
        metaDescription: '直接在浏览器中将 PDF 文档每一页渲染为高清 JPG 图片。合同与私密文件绝不上传服务器，支持单页保存与 ZIP 打包下载。',
        h1: '免费在线 PDF 转 JPG 转换器',
        subtitle: '在浏览器本地将多页 PDF 文档高清晰度渲染为通用 JPG 图片，敏感文档零上传',
        descriptionParagraphs: [
          '需要将合同某一页、电子发票、PPT 讲义或扫描证明作为图片发送给同事或上传到系统表单时，把 PDF 转为 JPG 是最方便的解决方案。',
          'AllConvert 基于本地 PDF.js 引擎直接在您设备的内存中逐页渲染图片，合同、证件与财务报表全程不会离开您的电脑或手机。'
        ],
        steps: [
          { step: 1, title: '添加 PDF 文档', text: '将一个或多个 PDF 文件拖入上传区域，无需上传云端。' },
          { step: 2, title: '设置画质或页码范围', text: '按需调整 JPEG 质量或选择指定页码，点击“转换”。' },
          { step: 3, title: '下载 JPG 页面图片', text: '逐张保存高清页面图片，或一键打包下载整份文档的 ZIP。' }
        ],
        features: [
          { title: '🔒 本地渲染绝对保密', text: '合同、身份证件与财务 PDF 仅在本机浏览器内存中处理，绝不外传。' },
          { title: '📄 自动逐页拆分导出', text: '支持整份文档或指定页码范围转换为编号 JPG，方便批量下载。' },
          { title: '🖼️ 高清锐利文字', text: '高 DPI 渲染保留清晰字体、印章与图表细节。' }
        ],
        faqs: [
          { q: '在这里把含隐私的合同或证件 PDF 转成 JPG 安全吗？', a: '非常安全。AllConvert 在浏览器本地通过 PDF.js 完成渲染，文档不会发送至任何远程服务器。' },
          { q: '多页 PDF 转换后会变成多张 JPG 图片吗？', a: '是的，每一页都会生成独立的 JPG 图片，您可以单张保存或一键打包成 ZIP 下载。' },
          { q: '转换后图片上的文字和印章会模糊吗？', a: '引擎默认采用高分辨率渲染并保留 100% 色彩细节，文字与印章边缘清晰锐利。' }
        ]
      },
      es: {
        title: 'Convertidor de PDF a JPG en línea gratis — Extraer páginas | AllConvert',
        metaDescription: 'Convierta páginas PDF en imágenes JPG de alta resolución directamente en su navegador. Sin subir documentos privados y con descarga en ZIP.',
        h1: 'Convertidor en línea de PDF a JPG',
        subtitle: 'Renderice páginas de documentos PDF en imágenes JPG nítidas localmente sin subir archivos confidenciales',
        descriptionParagraphs: [
          '¿Necesita enviar una página de un contrato, una factura o una diapositiva como imagen estándar? Pasar PDF a JPG facilita compartir y publicar páginas en cualquier móvil, chat o web.',
          'AllConvert renderiza cada página localmente en su navegador mediante PDF.js, asegurando que contratos, nóminas o documentos privados nunca salgan de su equipo.'
        ],
        steps: [
          { step: 1, title: 'Cargue su documento PDF', text: 'Arrastre uno o varios archivos PDF al navegador sin envíos externos.' },
          { step: 2, title: 'Ajuste calidad y páginas', text: 'Configure el nivel JPEG o rango de páginas si lo desea y pulse "Convertir".' },
          { step: 3, title: 'Descargue sus imágenes JPG', text: 'Guarde cada página como JPG independiente o todo el lote en un ZIP.' }
        ],
        features: [
          { title: '🔒 Documentos 100% privados', text: 'Contratos, facturas y escaneos se procesan únicamente en la RAM del navegador.' },
          { title: '📄 Exportación página a página', text: 'Convierte cada hoja en un JPG separado o descarga el conjunto en ZIP.' },
          { title: '🖼️ Texto y gráficos nítidos', text: 'Renderizado de alta resolución para conservar tipografías y sellos claros.' }
        ],
        faqs: [
          { q: '¿Es seguro convertir documentos PDF confidenciales a JPG?', a: 'Totalmente seguro. El renderizado con PDF.js se ejecuta dentro de su propio dispositivo sin enviar documentos a servidores.' },
          { q: '¿Se guarda cada página del PDF en un archivo JPG distinto?', a: 'Sí, cada página genera su propia imagen JPG numerada, descargable suelta o en un archivo ZIP.' },
          { q: '¿Puedo elegir solo ciertas páginas del PDF?', a: 'Sí, las opciones multipágina permiten seleccionar páginas concretas antes de convertir.' }
        ]
      },
      de: {
        title: 'PDF in JPG konvertieren kostenlos online — Seiten als Bild | AllConvert',
        metaDescription: 'Wandeln Sie PDF-Seiten direkt im Browser in scharfe JPG-Bilder um. Ohne Server-Upload vertraulicher Dokumente, mit Einzel- oder ZIP-Export.',
        h1: 'Online PDF zu JPG Konverter',
        subtitle: 'Rendern Sie PDF-Seiten lokal im Browser als hochauflösende JPG-Bilder ohne Dokument-Upload',
        descriptionParagraphs: [
          'Möchten Sie einzelne Vertragsseiten, Rechnungen, Präsentationsfolien oder Urkunden als klassisches Bild verschicken? Die Umwandlung von PDF in JPG macht jede Seite sofort auf Smartphone, Messenger und Websites anzeigbar.',
          'AllConvert rendert jede Seite per PDF.js lokal in Ihrem Browser — Verträge, Ausweise und vertrauliche Berichte verlassen niemals Ihren Computer.'
        ],
        steps: [
          { step: 1, title: 'PDF-Datei auswählen', text: 'Ziehen Sie eine oder mehrere PDF-Dateien direkt in den Browser-Konverter.' },
          { step: 2, title: 'Qualität & Seiten festlegen', text: 'Passen Sie bei Bedarf die JPEG-Qualität oder den Seitenbereich an und starten Sie die Umwandlung.' },
          { step: 3, title: 'JPG-Bilder herunterladen', text: 'Speichern Sie jede gerenderte Seite einzeln als JPG oder alles zusammen als ZIP.' }
        ],
        features: [
          { title: '🔒 Lokale Dokument-Sicherheit', text: 'Verträge, Belege und Scans bleiben vollständig im Arbeitsspeicher Ihres Geräts.' },
          { title: '📄 Seitenweiser Export & ZIP', text: 'Jede PDF-Seite wird sauber als eigenes JPG gespeichert oder im ZIP gebündelt.' },
          { title: '🖼️ Gestochen scharfe Schriften', text: 'Hohe Render-Auflösung erhält feinen Text, Tabellen und Grafiken.' }
        ],
        faqs: [
          { q: 'Ist es sicher, vertrauliche PDF-Dokumente in JPG umzuwandeln?', a: 'Ja. AllConvert rendert PDFs ausschließlich lokal per PDF.js im Browser, ohne Daten über das Internet zu übertragen.' },
          { q: 'Wird jede PDF-Seite als eigene JPG-Datei gespeichert?', a: 'Ja, jede Seite ergibt ein eigenes nummeriertes JPG-Bild, das einzeln oder im ZIP heruntergeladen werden kann.' },
          { q: 'Kann ich nur bestimmte Seiten aus dem PDF exportieren?', a: 'Ja, über die Mehrseiten-Einstellungen lassen sich gezielte Seitenbereiche vor der Konvertierung auswählen.' }
        ]
      }
    }
  },
  'mp4-to-mp3': {
    slug: 'mp4-to-mp3',
    fromFormat: 'MP4',
    toFormat: 'MP3',
    category: 'video',
    title: 'Конвертер MP4 в MP3 онлайн — извлечение аудио | AllConvert',
    metaDescription: 'Быстрое извлечение звуковых дорожек и музыки из видео MP4 в формат MP3 онлайн. Бесплатно и прямо в браузере.',
    h1: 'Конвертер MP4 в MP3 онлайн',
    subtitle: 'Извлекайте аудиодорожки и музыку из ваших видеофайлов в популярный формат MP3',
    descriptionParagraphs: [
      'Превращайте лекции, видеоклипы, вебинары и подкасты MP4 в компактные аудиофайлы MP3 для удобного прослушивания на смартфоне или в плеере.'
    ],
    steps: [
      { step: 1, title: 'Загрузите видео MP4', text: 'Перетащите ролик или выберите файл на ПК.' },
      { step: 2, title: 'Выберите битрейт', text: 'Укажите желаемое качество MP3 (128k, 192k, 256k, 320k).' },
      { step: 3, title: 'Скачайте MP3', text: 'Извлеките чистый звук за считанные секунды.' }
    ],
    features: [
      { title: '🎧 Настройка битрейта', text: 'Выбирайте от 64 kbps до 320 kbps студийного качества.' }
    ],
    faqs: [
      { q: 'Какое качество аудио выбрать?', a: 'Для музыки рекомендуется выбирать битрейт 256k или 320k, для речевых записей и подкастов достаточно 128k или 192k.' }
    ],
    translations: {
      en: {
        title: 'MP4 to MP3 Converter Online Free — Extract Audio in Browser | AllConvert',
        metaDescription: 'Extract clean MP3 audio tracks from MP4 videos directly in your browser via FFmpeg.wasm. Choose bitrates up to 320 kbps with zero server uploads.',
        h1: 'Free Online MP4 to MP3 Converter',
        subtitle: 'Extract music, podcasts, and voice tracks from MP4 video files into portable MP3 audio locally in your browser',
        descriptionParagraphs: [
          'Need only the soundtrack, lecture voice, or interview audio from a large MP4 video file? Stripping away the heavy video stream shrinks a multi-hundred-megabyte clip into a compact MP3 file you can play anywhere with the screen off.',
          'AllConvert extracts and encodes audio right on your device using WebAssembly (FFmpeg.wasm), meaning even huge MP4 videos are processed locally without spending bandwidth uploading files to external servers.'
        ],
        steps: [
          { step: 1, title: 'Select MP4 video file', text: 'Drop one or more MP4 clips into the converter or choose them from your device.' },
          { step: 2, title: 'Choose MP3 bitrate', text: 'Pick 256k–320k for music or 128k–192k for speech and lectures, then start conversion.' },
          { step: 3, title: 'Download MP3 audio', text: 'Save the extracted MP3 track individually or download multiple tracks together as a ZIP.' }
        ],
        features: [
          { title: '🎧 Bitrates up to 320 kbps', text: 'Control audio fidelity from lightweight 64 kbps speech up to studio-grade 320 kbps MP3.' },
          { title: '🔒 No Heavy Video Uploads', text: 'Extraction runs locally in browser memory — no waiting to upload gigabytes of video.' },
          { title: '⚡ Multi-file Audio Ripping', text: 'Queue multiple MP4 lectures or music videos and convert them all in one batch.' }
        ],
        faqs: [
          { q: 'Which MP3 bitrate should I choose when extracting from MP4?', a: 'Select 256 kbps or 320 kbps for music concerts and clips, while 128 kbps or 192 kbps is ideal for podcasts, webinars, and spoken voice.' },
          { q: 'Can I extract MP3 from large MP4 videos without upload limits?', a: 'Yes. Because AllConvert runs FFmpeg.wasm locally in your browser RAM instead of uploading to a server, there are no artificial server size caps.' },
          { q: 'Does extracting MP3 change my original MP4 file?', a: 'No, your source MP4 video remains untouched on disk while a separate MP3 audio file is generated.' }
        ]
      },
      zh: {
        title: '免费在线 MP4 转 MP3 转换器 — 浏览器提取音频 | AllConvert',
        metaDescription: '通过浏览器本地 FFmpeg.wasm 引擎直接从 MP4 视频提取纯净 MP3 音频。支持最高 320 kbps 比特率，大视频无需上传服务器。',
        h1: '免费在线 MP4 转 MP3 转换器',
        subtitle: '直接在浏览器本地从 MP4 视频中提取音乐、网课语音或播客，生成轻巧通用的 MP3 音频文件',
        descriptionParagraphs: [
          '只需要 MP4 视频里的背景音乐、课程讲解或会议录音？剥离庞大的视频画面只保留音轨，可以将几百 MB 的视频瞬间变成几 MB 的 MP3，方便在手机息屏或车载音响中随时收听。',
          'AllConvert 借助 WebAssembly (FFmpeg.wasm) 在您的本地浏览器内存中直接分离并编码音轨，哪怕是大型 MP4 视频也无需耗费流量上传至云端服务器。'
        ],
        steps: [
          { step: 1, title: '添加 MP4 视频', text: '将单个或多个 MP4 视频拖放到上传区域，或点击选择本地文件。' },
          { step: 2, title: '选择 MP3 比特率', text: '音乐推荐 256k–320k，人声课程推荐 128k–192k，确认后点击转换。' },
          { step: 3, title: '下载 MP3 音频', text: '几秒内即可保存纯净 MP3 音轨，多文件支持一键打包下载 ZIP。' }
        ],
        features: [
          { title: '🎧 最高 320 kbps 音质', text: '支持从 64 kbps 语音压缩到 320 kbps 接近 CD 级的高清 MP3 比特率。' },
          { title: '🔒 无需上传大型视频', text: '本地内存直接提取音频，彻底省去漫长的视频上传等待。' },
          { title: '⚡ 批量多视频提音', text: '可一次导入一整套网课或 MV 视频，一键全部提取为 MP3。' }
        ],
        faqs: [
          { q: '从 MP4 提取 MP3 时选择多少比特率比较好？', a: '音乐类视频建议选择 256 kbps 或 320 kbps；会议录音、网课和人声播客选择 128–192 kbps 即可兼顾清晰度与小体积。' },
          { q: '转换大型 MP4 视频会有上传限制吗？', a: 'AllConvert 在您设备本地运行 FFmpeg.wasm，不经过服务器传输，因此没有服务器端的文件大小限制。' },
          { q: '提取音频会影响我原来的 MP4 视频文件吗？', a: '完全不会。原始 MP4 文件保持不变，系统只会额外生成一个独立的 MP3 音频文件供您下载。' }
        ]
      },
      es: {
        title: 'Convertidor de MP4 a MP3 en línea gratis — Extraer audio | AllConvert',
        metaDescription: 'Extraiga pistas de audio MP3 de vídeos MP4 directamente en su navegador con FFmpeg.wasm. Bitrates de hasta 320 kbps y cero envíos a servidores.',
        h1: 'Convertidor en línea de MP4 a MP3',
        subtitle: 'Extraiga música, clases y audio limpio de cualquier vídeo MP4 a formato MP3 localmente en su navegador',
        descriptionParagraphs: [
          'Si solo necesita la música, una conferencia o el audio de un vídeo MP4 pesado, eliminar la pista visual reduce archivos de cientos de megabytes a un ligero MP3 fácil de escuchar en el móvil con la pantalla apagada o en el coche.',
          'AllConvert procesa el audio en su dispositivo mediante WebAssembly (FFmpeg.wasm), por lo que no pierde tiempo ni datos subiendo vídeos grandes a servidores externos.'
        ],
        steps: [
          { step: 1, title: 'Cargue su vídeo MP4', text: 'Arrastre uno o varios archivos MP4 al convertidor desde su ordenador o teléfono.' },
          { step: 2, title: 'Elija el bitrate de MP3', text: 'Seleccione 256k–320k para música o 128k–192k para voz e inicie la extracción.' },
          { step: 3, title: 'Descargue el audio MP3', text: 'Guarde la pista MP3 extraída al instante o descargue todo el lote en un archivo ZIP.' }
        ],
        features: [
          { title: '🎧 Calidad hasta 320 kbps', text: 'Elija desde voz compacta de 64 kbps hasta audio musical de alta fidelidad a 320 kbps.' },
          { title: '🔒 Sin subir vídeos pesados', text: 'La extracción ocurre localmente en la RAM del navegador sin transferencias en la nube.' },
          { title: '⚡ Extracción por lotes', text: 'Convierta múltiples clips MP4 a MP3 en una sola cola de trabajo.' }
        ],
        faqs: [
          { q: '¿Qué bitrate MP3 es mejor al convertir desde MP4?', a: 'Para música recomendamos 256k o 320k; para clases, entrevistas y podcasts basta con 128k o 192k.' },
          { q: '¿Hay límite de tamaño para extraer audio de un MP4 grande?', a: 'No hay límites artificiales de servidor, ya que FFmpeg.wasm se ejecuta en su propio dispositivo sin subir el vídeo.' },
          { q: '¿Se modifica mi vídeo MP4 original?', a: 'No, su archivo MP4 original permanece intacto; simplemente descargará un nuevo archivo de audio MP3.' }
        ]
      },
      de: {
        title: 'MP4 in MP3 umwandeln kostenlos online — Audio extrahieren | AllConvert',
        metaDescription: 'Extrahieren Sie MP3-Audiospuren aus MP4-Videos direkt im Browser per FFmpeg.wasm. Bis zu 320 kbps Bitrate ohne Video-Upload auf Server.',
        h1: 'Online MP4 zu MP3 Konverter',
        subtitle: 'Extrahieren Sie Musik, Vorträge und Tonspuren aus MP4-Videos lokal im Browser als kompaktes MP3',
        descriptionParagraphs: [
          'Wenn Sie aus einem großen MP4-Video nur die Musik, ein Interview oder eine Vorlesung benötigen, schrumpft das Entfernen der Videospur riesige Dateien auf eine handliche MP3-Datei für Smartphone, Kopfhörer oder Autoradio.',
          'AllConvert trennt und kodiert die Audiospur per WebAssembly (FFmpeg.wasm) direkt auf Ihrem Gerät — so müssen Sie keine großen Videodateien zeitraubend ins Internet hochladen.'
        ],
        steps: [
          { step: 1, title: 'MP4-Video auswählen', text: 'Ziehen Sie ein oder mehrere MP4-Videos per Drag & Drop in den Konverter.' },
          { step: 2, title: 'MP3-Bitrate festlegen', text: 'Wählen Sie 256k–320k für Musik oder 128k–192k für Sprache und starten Sie den Vorgang.' },
          { step: 3, title: 'MP3-Datei herunterladen', text: 'Speichern Sie den extrahierten Ton einzeln oder alle Titel zusammen als ZIP-Archiv.' }
        ],
        features: [
          { title: '🎧 Bitraten bis 320 kbps', text: 'Flexible Audioqualität von sparsamen 64 kbps bis hin zu satten 320 kbps.' },
          { title: '🔒 Kein Video-Upload nötig', text: 'Die Extraktion läuft direkt im Browser-Speicher ohne Server-Übertragung.' },
          { title: '⚡ Stapelverarbeitung', text: 'Mehrere MP4-Videos gleichzeitig einreihen und gesammelt in MP3 umwandeln.' }
        ],
        faqs: [
          { q: 'Welche MP3-Bitrate empfiehlt sich beim Extrahieren aus MP4?', a: 'Für Musik empfehlen sich 256 oder 320 kbps; für Vorträge, Podcasts und Sprache genügen 128 bis 192 kbps.' },
          { q: 'Kann ich auch große MP4-Videos ohne Upload-Limit umwandeln?', a: 'Ja. Da FFmpeg.wasm lokal in Ihrem Browser arbeitet, gibt es keine serverseitigen Dateigrößen-Limits.' },
          { q: 'Bleibt meine ursprüngliche MP4-Datei unverändert?', a: 'Ja, das Quellvideo auf Ihrem Gerät bleibt unangetastet; es wird lediglich eine neue MP3-Datei erzeugt.' }
        ]
      }
    }
  },
  'mov-to-mp4': {
    slug: 'mov-to-mp4',
    fromFormat: 'MOV',
    toFormat: 'MP4',
    category: 'video',
    title: 'Конвертер MOV в MP4 онлайн бесплатно | AllConvert',
    metaDescription: 'Преобразуйте видеоролики QuickTime MOV с iPhone и Mac в универсальный формат MP4 (H.264). Быстрый конвертер онлайн.',
    h1: 'Конвертер MOV в MP4 онлайн',
    subtitle: 'Конвертируйте видео QuickTime с iPhone и Mac в стандартный формат MP4',
    descriptionParagraphs: [
      'Видеофайлы в формате MOV, записанные на технике Apple, могут не воспроизводиться на телевизорах, медиаплеерах и ПК под управлением Windows. Перевод в MP4 решает проблему совместимости.'
    ],
    steps: [
      { step: 1, title: 'Добавьте MOV видео', text: 'Выберите ролик MOV с iPhone или Mac или перетащите его в окно конвертера.' },
      { step: 2, title: 'Запустите конвертацию', text: 'Нажмите «Конвертировать» — видео перекодируется локально через FFmpeg.wasm.' },
      { step: 3, title: 'Скачайте видео MP4', text: 'Сохраните готовый файл MP4, совместимый с Windows, Android, браузерами и ТВ.' }
    ],
    features: [
      { title: '🎬 H.264 & WebAssembly', text: 'Стандартная кодировка для отличного качества и минимального размера.' }
    ],
    faqs: [
      { q: 'Почему видео MOV не воспроизводится в Windows?', a: 'MOV — проприетарный формат Apple. Для универсального воспроизведения лучше перекодировать файл в MP4.' }
    ],
    translations: {
      en: {
        title: 'MOV to MP4 Converter Online Free — Fast & Private | AllConvert',
        metaDescription: 'Convert Apple QuickTime MOV videos from iPhone and Mac to universal MP4 (H.264) directly in your browser via FFmpeg.wasm. No file uploads or size limits.',
        h1: 'Free Online MOV to MP4 Converter',
        subtitle: 'Transcode iPhone and Mac QuickTime MOV clips into universally playable MP4 video locally in your browser',
        descriptionParagraphs: [
          'Videos recorded on iPhone, iPad, or Mac QuickTime default to the .mov container, which often fails to play smoothly on Windows Media Player, Android devices, smart TVs, and web upload forms.',
          'AllConvert re-encodes MOV to standard H.264 MP4 directly inside your browser using FFmpeg.wasm. Large video clips never wait in cloud upload queues and stay completely private on your device.'
        ],
        steps: [
          { step: 1, title: 'Add MOV video files', text: 'Drag and drop one or more iPhone/Mac MOV clips into the upload zone.' },
          { step: 2, title: 'Start local transcoding', text: 'Verify MP4 as the target format and click "Convert" to run FFmpeg.wasm in browser RAM.' },
          { step: 3, title: 'Download MP4 video', text: 'Save your compatible MP4 clips individually or export the batch in a single ZIP archive.' }
        ],
        features: [
          { title: '🎬 Universal H.264 MP4', text: 'Plays reliably on Windows, Android, smart TVs, Chrome, Safari, and messaging apps.' },
          { title: '🔒 Zero Cloud Video Upload', text: 'Heavy MOV footage stays strictly on your computer or phone with no server transfer.' },
          { title: '⚡ Large File & Batch Support', text: 'Convert multiple MOV clips back-to-back without artificial cloud file-size caps.' }
        ],
        faqs: [
          { q: 'Why do iPhone MOV videos fail to open on Windows?', a: 'Apple MOV files often use QuickTime container flags or HEVC streams that older Windows players and web apps lack codecs for. Converting to H.264 MP4 resolves playback everywhere.' },
          { q: 'Is there a file size limit for MOV to MP4 conversion?', a: 'AllConvert sets no server upload limit because processing happens locally in your browser RAM. Practical size depends only on your device memory.' },
          { q: 'Will converting MOV to MP4 reduce video sharpness?', a: 'Our default encoding profile preserves high visual clarity while keeping file size balanced for smooth playback.' }
        ]
      },
      zh: {
        title: '免费在线 MOV 转 MP4 转换器 — 安全不限速 | AllConvert',
        metaDescription: '直接在浏览器中使用 FFmpeg.wasm 将苹果 iPhone/Mac QuickTime MOV 视频转换为通用 MP4 (H.264)。无需上传服务器，不限文件大小。',
        h1: '免费在线 MOV 转 MP4 转换器',
        subtitle: '在浏览器本地将 iPhone 与 Mac 录制的 QuickTime MOV 视频转换为全平台兼容的 MP4 格式',
        descriptionParagraphs: [
          '苹果设备（iPhone、iPad、Mac）录制的视频默认采用 .mov 封装格式，在 Windows 电脑、安卓手机、智能电视或各类网页上传表单中经常出现无法播放或画面黑屏的问题。',
          'AllConvert 通过浏览器内置的 FFmpeg.wasm 在本地将 MOV 转码为标准 H.264 MP4，大体积视频无需耗时上传云端，既保护个人隐私，又大幅节省等待时间。'
        ],
        steps: [
          { step: 1, title: '添加 MOV 视频', text: '将苹果设备导出的 MOV 文件拖入上传区域，或点击按钮选择多个视频。' },
          { step: 2, title: '开始本地转码', text: '确认目标格式为 MP4，点击“转换”即可在浏览器内存中调用 FFmpeg.wasm 处理。' },
          { step: 3, title: '下载 MP4 视频', text: '转换完成后直接保存兼容各设备的 MP4 文件，或一键打包导出为 ZIP。' }
        ],
        features: [
          { title: '🎬 通用 H.264 MP4 标准', text: '完美兼容 Windows、Android、智能电视及主流社交与视频平台。' },
          { title: '🔒 无需上传大型视频', text: '所有画面重编码均在本机浏览器完成，私人影像绝不外传。' },
          { title: '⚡ 支持大文件与批量处理', text: '没有云端服务器的大小封顶与排队限制，支持多段视频连续转码。' }
        ],
        faqs: [
          { q: '为什么 iPhone 拍的 MOV 视频在 Windows 上打不开？', a: '苹果 MOV 常采用 QuickTime 封装或 HEVC 编码，部分旧版 Windows 播放器缺乏对应解码器。转为标准 H.264 MP4 后即可在几乎所有设备正常播放。' },
          { q: 'MOV 转 MP4 有文件大小限制吗？', a: 'AllConvert 不设云端大小限制，处理速度与上限仅取决于您设备的可用内存。' },
          { q: '转换后会保留原来的视频清晰度吗？', a: '默认转码参数兼顾高清晰度与体积平衡，可稳定保留原有画面细节与音画同步。' }
        ]
      },
      es: {
        title: 'Convertidor de MOV a MP4 en línea gratis — Rápido y privado | AllConvert',
        metaDescription: 'Convierta vídeos QuickTime MOV de iPhone y Mac a MP4 (H.264) directamente en su navegador con FFmpeg.wasm. Sin subir vídeos a servidores.',
        h1: 'Convertidor en línea de MOV a MP4',
        subtitle: 'Transforme vídeos QuickTime MOV de iPhone y Mac en archivos MP4 universales localmente en su navegador',
        descriptionParagraphs: [
          'Los vídeos grabados con iPhone, iPad o Mac en formato MOV suelen dar errores de reproducción o incompatibilidad en ordenadores Windows, televisores Smart TV, teléfonos Android y plataformas web.',
          'AllConvert recodifica MOV a MP4 estándar (H.264) directamente en la memoria RAM de su navegador mediante FFmpeg.wasm, evitando esperas de subida para archivos pesados y protegiendo su privacidad.'
        ],
        steps: [
          { step: 1, title: 'Añada archivos MOV', text: 'Arrastre sus vídeos MOV desde iPhone o Mac a la zona de carga.' },
          { step: 2, title: 'Inicie la conversión local', text: 'Compruebe que MP4 está seleccionado y pulse "Convertir" para procesar con FFmpeg.wasm.' },
          { step: 3, title: 'Descargue su vídeo MP4', text: 'Guarde el archivo MP4 listo para cualquier reproductor o exporte el lote en ZIP.' }
        ],
        features: [
          { title: '🎬 Estándar MP4 H.264', text: 'Máxima compatibilidad con Windows, Android, navegadores y televisores.' },
          { title: '🔒 Sin subidas a la nube', text: 'Sus grabaciones personales nunca se envían ni almacenan en servidores externos.' },
          { title: '⚡ Apto para vídeos pesados', text: 'Sin límites artificiales de subida ni colas de espera en servidor.' }
        ],
        faqs: [
          { q: '¿Por qué los vídeos MOV del iPhone no se reproducen bien en Windows?', a: 'MOV es un contenedor propietario de Apple que a menudo usa códecs o metadatos que Windows o reproductores antiguos no reconocen. Pasarlo a MP4 soluciona la compatibilidad.' },
          { q: '¿Existe límite de tamaño al convertir MOV a MP4?', a: 'No imponemos límites de servidor porque todo se procesa localmente en su navegador, limitado únicamente por la memoria RAM disponible en su equipo.' },
          { q: '¿Se mantiene sincronizado el audio tras pasar a MP4?', a: 'Sí, FFmpeg.wasm mantiene la sincronización exacta entre pista de vídeo y audio.' }
        ]
      },
      de: {
        title: 'MOV in MP4 konvertieren kostenlos online — Schnell & Privat | AllConvert',
        metaDescription: 'Wandeln Sie Apple QuickTime MOV-Videos von iPhone und Mac direkt im Browser per FFmpeg.wasm in universelles MP4 (H.264) um. Ohne Server-Upload.',
        h1: 'Online MOV zu MP4 Konverter',
        subtitle: 'Konvertieren Sie iPhone- und Mac-QuickTime-Videos lokal im Browser in überall abspielbares MP4',
        descriptionParagraphs: [
          'Videos von iPhone, iPad oder Mac werden häufig im QuickTime-Container .mov gespeichert und bereiten unter Windows, auf Smart-TVs, Android-Geräten oder bei Web-Uploads oft Probleme.',
          'AllConvert kodiert MOV-Dateien direkt im Arbeitsspeicher Ihres Browsers via FFmpeg.wasm in standardkonformes H.264-MP4 um — ohne zeitraubenden Upload großer Videodateien auf fremde Server.'
        ],
        steps: [
          { step: 1, title: 'MOV-Video hinzufügen', text: 'Ziehen Sie einen oder mehrere MOV-Clips von iPhone oder Mac in das Upload-Feld.' },
          { step: 2, title: 'Lokale Konvertierung starten', text: 'Prüfen Sie das Zielformat MP4 und klicken Sie auf "Konvertieren".' },
          { step: 3, title: 'MP4-Datei herunterladen', text: 'Speichern Sie das kompatible MP4-Video einzeln oder mehrere Clips gesammelt als ZIP.' }
        ],
        features: [
          { title: '🎬 Universelles H.264 MP4', text: 'Läuft zuverlässig auf Windows, Android, Fernsehern und in jedem Browser.' },
          { title: '🔒 Kein Video-Upload', text: 'Private Aufnahmen bleiben vollständig lokal auf Ihrem eigenen Gerät.' },
          { title: '⚡ Große Clips & Stapel', text: 'Keine künstlichen Upload-Obergrenzen oder Warteschlangen im Netz.' }
        ],
        faqs: [
          { q: 'Warum lassen sich MOV-Videos vom iPhone unter Windows oft nicht abspielen?', a: 'MOV nutzt Apple-spezifische Container- und Codec-Varianten, die nicht jeder Windows-Player nativ dekodiert. MP4 (H.264) schafft universelle Abspielbarkeit.' },
          { q: 'Gibt es ein Größenlimit für MOV zu MP4?', a: 'Es existiert kein Server-Upload-Limit; die maximale Dateigröße hängt allein vom verfügbaren Arbeitsspeicher Ihres Geräts ab.' },
          { q: 'Bleiben Bildqualität und Tonsynchronität erhalten?', a: 'Ja, das Ausgabeprofil bewahrt hohe Bildschärfe und präzise Audio-Video-Synchronisation.' }
        ]
      }
    }
  },
  'mov-to-mp3': {
    slug: 'mov-to-mp3',
    fromFormat: 'MOV',
    toFormat: 'MP3',
    category: 'video',
    title: 'Конвертер MOV в MP3 онлайн — Извлечение аудио из MOV | AllConvert',
    metaDescription: 'Быстрое извлечение звука из роликов QuickTime MOV в формат MP3. Онлайн, бесплатно, без загрузки на сервер.',
    h1: 'Конвертер MOV в MP3 онлайн',
    subtitle: 'Извлекайте аудиодорожки и музыку из айфон-видео MOV в универсальный формат MP3',
    descriptionParagraphs: [
      'Файлы MOV с iPhone и Mac часто содержат ценные аудиозаписи, лекции или музыкальные треки. Перевод из MOV в MP3 позволяет слушать звук на любом устройстве.',
      'Обработка выполнятся локально с помощью WebAssembly FFmpeg без передач на сервер.'
    ],
    steps: [
      { step: 1, title: 'Загрузите MOV', text: 'Выберите или перетащите файл MOV с iPhone или Mac.' },
      { step: 2, title: 'Нажмите «Конвертировать»', text: 'Укажите нужный битрейт MP3 (до 320 kbps) и запустите локальное извлечение звука.' },
      { step: 3, title: 'Скачайте MP3', text: 'Сохраните чистую аудиодорожку в формате MP3 на своё устройство.' }
    ],
    features: [
      { title: '🎧 Чистый звук', text: 'Извлечение дорожки без сжатия или с желаемым битрейтом.' }
    ],
    faqs: [
      { q: 'Как извлечь звук из видео с iPhone?', a: 'Просто перетащите ваш MOV файл, формат MP3 выберется автоматически, и нажмите кнопку запуска.' }
    ],
    translations: {
      en: {
        title: 'MOV to MP3 Converter Online Free — Extract Audio | AllConvert',
        metaDescription: 'Extract clean MP3 audio from iPhone and Mac QuickTime MOV videos right in your browser. Choose 64k–320k bitrate with zero server uploads.',
        h1: 'Free Online MOV to MP3 Converter',
        subtitle: 'Strip music, voice, and soundtracks out of Apple MOV video recordings into compact MP3 audio locally',
        descriptionParagraphs: [
          'Recorded a concert clip, lecture, or voice note as a QuickTime MOV on your iPhone or Mac and only want the soundtrack? Extracting audio to MP3 shrinks huge video files by over 90% so you can listen anywhere.',
          'AllConvert runs FFmpeg.wasm inside your browser tab to separate and encode the audio track straight to MP3 (up to 320 kbps) without uploading your personal footage anywhere.'
        ],
        steps: [
          { step: 1, title: 'Drop MOV video files', text: 'Select or drag one or multiple MOV clips from your computer or iPhone.' },
          { step: 2, title: 'Pick MP3 bitrate & convert', text: 'Set your preferred bitrate (up to 320 kbps) in settings and click "Convert".' },
          { step: 3, title: 'Download MP3 audio', text: 'Save the extracted MP3 track or download multiple converted tracks in a single ZIP.' }
        ],
        features: [
          { title: '🎧 Studio Bitrate up to 320k', text: 'Choose 64k–128k for voice notes or 256k–320k for full music fidelity.' },
          { title: '🔒 No Video Uploads', text: 'Your MOV clips stay private in browser memory while audio is extracted locally.' },
          { title: '⚡ Batch Audio Extraction', text: 'Queue multiple MOV recordings and turn them into an MP3 folder in one pass.' }
        ],
        faqs: [
          { q: 'How do I extract audio from an iPhone MOV video without uploading it?', a: 'Drag the MOV file into AllConvert, keep MP3 selected, and click Convert. FFmpeg.wasm extracts the audio track directly on your device.' },
          { q: 'What MP3 bitrate should I pick for MOV soundtracks?', a: 'Choose 320 kbps or 256 kbps for music and concerts, and 128 kbps or 192 kbps for speeches, interviews, and lectures.' },
          { q: 'Does extracting MP3 delete or alter my MOV file?', a: 'No. Your original MOV video remains untouched on disk while a separate MP3 file is generated for download.' }
        ]
      },
      zh: {
        title: '免费在线 MOV 转 MP3 转换器 — 提取视频音频 | AllConvert',
        metaDescription: '直接在浏览器中从苹果 iPhone/Mac MOV 视频提取纯净 MP3 音频。支持最高 320 kbps 比特率，无需上传大型视频文件。',
        h1: '免费在线 MOV 转 MP3 转换器',
        subtitle: '在浏览器本地快速剥离苹果 MOV 视频中的音乐、人声与旁白，保存为轻量通用的 MP3 音频',
        descriptionParagraphs: [
          '用 iPhone 或 Mac 录制的 QuickTime MOV 视频如果只需要保留背景音乐、现场录音或课堂讲解，将其直接转换为 MP3 可缩减 90% 以上的存储空间，方便在耳机和播放器中随时收听。',
          'AllConvert 利用浏览器本地运行的 FFmpeg.wasm 直接分离音轨并编码为高达 320 kbps 的 MP3，无需把几百 MB 的视频上传到远程服务器。'
        ],
        steps: [
          { step: 1, title: '导入 MOV 视频', text: '将一个或多个 iPhone/Mac MOV 视频拖放到转换区域。' },
          { step: 2, title: '设置 MP3 比特率并转换', text: '在设置中选择所需音质（最高 320 kbps），点击“转换”开始本地提取。' },
          { step: 3, title: '保存 MP3 音频', text: '下载提取出的 MP3 音频，或将多首音轨一键打包为 ZIP 下载。' }
        ],
        features: [
          { title: '🎧 最高 320 kbps 音质', text: '支持 64k–320k 多档比特率调节，兼顾清晰音乐与紧凑语音。' },
          { title: '🔒 本地分离零上传', text: '视频全程留在本地设备内存中处理，不消耗上行带宽，隐私绝对安全。' },
          { title: '⚡ 批量提取音轨', text: '支持一次添加多段 MOV 录像，统一导出为标准 MP3 文件。' }
        ],
        faqs: [
          { q: '如何在不上传原视频的情况下从 iPhone MOV 提取声音？', a: '只需将 MOV 文件拖入 AllConvert 并点击转换，浏览器内的 FFmpeg.wasm 会直接在本地剥离音轨生成 MP3。' },
          { q: 'MOV 转 MP3 选择多少比特率比较合适？', a: '音乐、演唱会推荐选择 256k 或 320k；讲座、采访和语音记录使用 128k–192k 即可非常清晰。' },
          { q: '提取音频会影响原来的 MOV 视频文件吗？', a: '不会，原始 MOV 文件保持完整不变，系统只会生成一个新的 MP3 供您下载。' }
        ]
      },
      es: {
        title: 'Convertidor de MOV a MP3 en línea gratis — Extraer audio | AllConvert',
        metaDescription: 'Extraiga audio MP3 limpio de vídeos QuickTime MOV de iPhone y Mac directamente en su navegador. Bitrate hasta 320 kbps sin subir archivos.',
        h1: 'Convertidor en línea de MOV a MP3',
        subtitle: 'Extraiga música, voces y pistas de audio de vídeos MOV de Apple a formato MP3 de forma local y privada',
        descriptionParagraphs: [
          'Si grabó un concierto, una clase o una entrevista en formato QuickTime MOV con su iPhone o Mac y solo necesita el audio, extraer la pista a MP3 reduce el archivo más de un 90% para escucharlo en cualquier reproductor.',
          'AllConvert utiliza FFmpeg.wasm dentro de su navegador para separar y codificar el sonido directamente a MP3 (hasta 320 kbps) sin transferir vídeos pesados por la red.'
        ],
        steps: [
          { step: 1, title: 'Cargue sus vídeos MOV', text: 'Arrastre uno o varios archivos MOV desde su iPhone, Mac o PC.' },
          { step: 2, title: 'Elija el bitrate y convierta', text: 'Ajuste la calidad MP3 deseada (hasta 320 kbps) y pulse "Convertir".' },
          { step: 3, title: 'Descargue el audio MP3', text: 'Guarde cada pista MP3 extraída o descargue todo el lote en un archivo ZIP.' }
        ],
        features: [
          { title: '🎧 Bitrates de 64k a 320k', text: 'Calidad óptima tanto para notas de voz ligeras como para música en alta fidelidad.' },
          { title: '🔒 Cero envíos de vídeo', text: 'La extracción se realiza en la RAM de su navegador sin subir grabaciones privadas.' },
          { title: '⚡ Extracción por lotes', text: 'Convierta múltiples clips MOV a MP3 de una sola pasada.' }
        ],
        faqs: [
          { q: '¿Cómo extraigo el sonido de un vídeo MOV de iPhone?', a: 'Arrastre el archivo MOV a AllConvert, asegúrese de que MP3 esté seleccionado y pulse Convertir. Todo ocurre en su dispositivo.' },
          { q: '¿Qué bitrate MP3 conviene elegir?', a: 'Use 256k o 320k para música y conciertos; 128k o 192k es ideal para clases, podcasts y diálogos.' },
          { q: '¿Se altera mi vídeo MOV original?', a: 'No, su clip MOV original permanece intacto; únicamente se genera un nuevo MP3 descargable.' }
        ]
      },
      de: {
        title: 'MOV in MP3 konvertieren kostenlos online — Audio extrahieren | AllConvert',
        metaDescription: 'Extrahieren Sie MP3-Tonspuren aus Apple MOV-Videos direkt im Browser. Bis zu 320 kbps Bitrate per FFmpeg.wasm ohne Server-Upload.',
        h1: 'Online MOV zu MP3 Konverter',
        subtitle: 'Lösen Sie Musik, Sprache und Soundtracks aus iPhone- und Mac-MOV-Videos lokal als MP3 heraus',
        descriptionParagraphs: [
          'Wenn Sie von einem Konzertmitschnitt, Vortrag oder Video im QuickTime-MOV-Format nur die Tonspur benötigen, verkleinert der Export nach MP3 die Dateigröße um über 90% für Smartphone, Kopfhörer und Autoradio.',
          'AllConvert trennt die Audiospur per FFmpeg.wasm direkt in Ihrem Browser und kodiert sie mit bis zu 320 kbps als MP3 — völlig ohne zeitraubenden Video-Upload.'
        ],
        steps: [
          { step: 1, title: 'MOV-Dateien laden', text: 'Ziehen Sie eine oder mehrere MOV-Aufnahmen in das Browserfenster.' },
          { step: 2, title: 'MP3-Bitrate wählen & starten', text: 'Legen Sie in den Einstellungen bis zu 320 kbps fest und klicken Sie auf "Konvertieren".' },
          { step: 3, title: 'MP3 herunterladen', text: 'Speichern Sie die reine MP3-Audiodatei einzeln oder mehrere Tracks gebündelt als ZIP.' }
        ],
        features: [
          { title: '🎧 Bitraten bis 320 kbps', text: 'Passende Komprimierung für klare Sprache (128k) bis hin zu Musikqualität (320k).' },
          { title: '🔒 Ohne Video-Upload', text: 'Private Aufnahmen verlassen zu keinem Zeitpunkt Ihren Computer oder Ihr Smartphone.' },
          { title: '⚡ Stapelverarbeitung', text: 'Mehrere MOV-Videos nacheinander in einem Durchgang in MP3 umwandeln.' }
        ],
        faqs: [
          { q: 'Wie extrahiere ich den Ton aus einem iPhone-MOV-Video?', a: 'Ziehen Sie das MOV-Video einfach in AllConvert, lassen Sie MP3 als Zielformat aktiviert und starten Sie die lokale Konvertierung.' },
          { q: 'Welche Bitrate eignet sich für MOV zu MP3?', a: 'Für Musik empfehlen wir 256–320 kbps, für Vorlesungen, Interviews und Sprachnotizen reichen 128–192 kbps.' },
          { q: 'Wird mein originales MOV-Video verändert?', a: 'Nein, Ihre Quelldatei bleibt unverändert; es entsteht lediglich eine neue MP3-Audiodatei.' }
        ]
      }
    }
  },
  'avi-to-mp3': {
    slug: 'avi-to-mp3',
    fromFormat: 'AVI',
    toFormat: 'MP3',
    category: 'video',
    title: 'Конвертер AVI в MP3 онлайн — Извлечь звук из AVI | AllConvert',
    metaDescription: 'Извлекайте аудиодорожки из фильмов и клипов AVI в формат MP3 онлайн без потери качества.',
    h1: 'Конвертер AVI в MP3 онлайн',
    subtitle: 'Преобразуйте видеофайлы AVI в компактные аудиозаписи MP3',
    descriptionParagraphs: [
      'Старые видеозаписи и фильмы в формате AVI занимают много места. Перевод в MP3 экономит память и позволяет сохранить только звуковое сопровождение.'
    ],
    steps: [
      { step: 1, title: 'Выберите AVI файл', text: 'Загрузите AVI видео в окно конвертера.' },
      { step: 2, title: 'Настройте битрейт аудио', text: 'Выберите подходящий битрейт (128–320 kbps) и запустите обработку.' },
      { step: 3, title: 'Скачайте MP3', text: 'Сохраните готовый аудиофайл MP3 на ПК или телефон.' }
    ],
    features: [
      { title: '⚡ Быстрое извлечение', text: 'Локальное отключение видеопотока за секунды.' }
    ],
    faqs: [
      { q: 'Можно ли конвертировать большие AVI файлы?', a: 'Да, AllConvert работает локально в браузере и ограничен только оперативной памятью вашего устройства.' }
    ],
    translations: {
      en: {
        title: 'AVI to MP3 Converter Online Free — Extract Audio | AllConvert',
        metaDescription: 'Extract clean MP3 audio from AVI movies and camcorder clips right in your browser via FFmpeg.wasm. No uploads, no file limits, up to 320 kbps.',
        h1: 'Free Online AVI to MP3 Converter',
        subtitle: 'Turn heavy legacy AVI videos and home movies into lightweight, portable MP3 audio tracks locally',
        descriptionParagraphs: [
          'Legacy AVI movies, lectures, and camcorder recordings often take up hundreds of megabytes or gigabytes just to store a soundtrack or speech you want to listen to on the go.',
          'AllConvert separates the audio stream from AVI files locally in your browser using FFmpeg.wasm and saves compact MP3 tracks up to 320 kbps — without waiting to upload huge video files to a remote server.'
        ],
        steps: [
          { step: 1, title: 'Select AVI video files', text: 'Drag and drop one or several AVI clips into the converter window.' },
          { step: 2, title: 'Pick MP3 audio bitrate', text: 'Set 128k–192k for speech or 256k–320k for music, then click "Convert".' },
          { step: 3, title: 'Download your MP3s', text: 'Save extracted MP3 files individually or export the whole batch as a ZIP.' }
        ],
        features: [
          { title: '⚡ Instant Video Stream Strip', text: 'Extracts only the soundtrack locally in seconds without cloud queues.' },
          { title: '🔒 Large File Friendly', text: 'No artificial server upload limits — restricted only by available device RAM.' },
          { title: '🎧 Bitrate up to 320 kbps', text: 'Crystal-clear audio quality for movies, interviews, and archived concerts.' }
        ],
        faqs: [
          { q: 'Can I convert large AVI movie files to MP3 without waiting for uploads?', a: 'Yes! Because FFmpeg.wasm runs right inside your browser, even large AVI files are read locally from disk with zero upload time.' },
          { q: 'Which bitrate should I choose when extracting audio from AVI?', a: '128 kbps or 192 kbps works great for dialogue, lectures, and podcasts; choose 256k–320k for concerts and music soundtracks.' },
          { q: 'Will my original AVI video stay untouched?', a: 'Yes, the source AVI file on your device is never modified; you simply download a new MP3 track.' }
        ]
      },
      zh: {
        title: '免费在线 AVI 转 MP3 转换器 — 提取视频音轨 | AllConvert',
        metaDescription: '直接在浏览器中通过 FFmpeg.wasm 从 AVI 电影和录像提取 MP3 音频。大文件无需上传云端，最高支持 320 kbps 音质。',
        h1: '免费在线 AVI 转 MP3 转换器',
        subtitle: '在浏览器本地快速提取老式 AVI 视频与影片中的声音，保存为轻量 MP3 音频',
        descriptionParagraphs: [
          '传统的 AVI 格式影片、教学录像或老式摄像机文件体积庞大，如果只想提取其中的配乐、对白或讲座录音，上传到在线网站往往耗时极长。',
          'AllConvert 直接在您的浏览器本地调用 FFmpeg.wasm 剥离视频流并输出高音质 MP3（最高 320 kbps），大体积 AVI 无需等待网络上传，隐私完全由您掌控。'
        ],
        steps: [
          { step: 1, title: '添加 AVI 视频', text: '将一个或多个 AVI 视频文件拖入上传区域。' },
          { step: 2, title: '调整 MP3 比特率', text: '人声对白可选 128k–192k，音乐推荐 256k–320k，点击“转换”。' },
          { step: 3, title: '下载 MP3 音频', text: '保存提取后的 MP3 音轨，或一键打包下载为 ZIP 压缩包。' }
        ],
        features: [
          { title: '⚡ 极速剥离音频流', text: '本地跳过繁重视频重编码，数秒完成音轨提取。' },
          { title: '🔒 支持大体积 AVI', text: '不设服务器上传限制，处理能力仅取决于设备可用内存。' },
          { title: '🎧 最高 320 kbps 输出', text: '完整保留演唱会、电影原声与访谈录音的清晰度。' }
        ],
        faqs: [
          { q: '几百 MB 甚至更大的 AVI 文件也能转为 MP3 吗？', a: '可以。AllConvert 在您的本地浏览器内存中通过 FFmpeg.wasm 处理文件，无需上传服务器，不存在云端体积封顶。' },
          { q: '从 AVI 提取音频建议设置多少比特率？', a: '讲座、电影对白可选 128–192 kbps；如果提取音乐或演唱会伴奏，建议选择 256–320 kbps。' },
          { q: '转换后原来的 AVI 文件会丢失或被覆盖吗？', a: '不会，本地原始 AVI 视频保持原样，系统只会导出一个独立的 MP3 音频文件。' }
        ]
      },
      es: {
        title: 'Convertidor de AVI a MP3 en línea gratis — Extraer audio | AllConvert',
        metaDescription: 'Extraiga pistas de audio MP3 de películas y vídeos AVI directamente en su navegador con FFmpeg.wasm. Sin subir vídeos pesados ni límites.',
        h1: 'Convertidor en línea de AVI a MP3',
        subtitle: 'Convierta vídeos AVI pesados en pistas de audio MP3 ligeras y portátiles localmente en su navegador',
        descriptionParagraphs: [
          'Las películas antiguas, conferencias y grabaciones de videocámara en formato AVI ocupan cientos de megabytes cuando muchas veces solo necesita escuchar el audio en el móvil o reproductor.',
          'AllConvert separa la pista sonora de sus archivos AVI mediante FFmpeg.wasm directamente en su navegador hasta 320 kbps, evitando subir vídeos gigantes a servidores externos.'
        ],
        steps: [
          { step: 1, title: 'Cargue archivos AVI', text: 'Arrastre uno o varios vídeos AVI a la zona de carga del navegador.' },
          { step: 2, title: 'Configure el bitrate MP3', text: 'Elija 128k–192k para voz o 256k–320k para música y pulse "Convertir".' },
          { step: 3, title: 'Descargue los MP3', text: 'Guarde cada pista de audio MP3 extraída o descárguelas todas juntas en ZIP.' }
        ],
        features: [
          { title: '⚡ Extracción en segundos', text: 'Separa el audio localmente sin esperas de subida ni colas en la nube.' },
          { title: '🔒 Apto para archivos grandes', text: 'Sin límites artificiales de servidor; depende solo de la memoria RAM disponible.' },
          { title: '🎧 Calidad hasta 320 kbps', text: 'Sonido nítido para bandas sonoras, entrevistas y conciertos.' }
        ],
        faqs: [
          { q: '¿Puedo extraer audio de archivos AVI grandes sin subirlos?', a: 'Sí. FFmpeg.wasm lee el vídeo directamente en su dispositivo sin transmitir gigabytes por internet.' },
          { q: '¿Qué bitrate conviene usar de AVI a MP3?', a: 'Para diálogos y clases basta con 128k–192k; para música o conciertos elija 256k o 320k.' },
          { q: '¿Se modifica mi archivo AVI original?', a: 'No, el vídeo original permanece intacto en su equipo.' }
        ]
      },
      de: {
        title: 'AVI in MP3 konvertieren kostenlos online — Ton extrahieren | AllConvert',
        metaDescription: 'Extrahieren Sie MP3-Audiospuren aus AVI-Filmen und Clips direkt im Browser via FFmpeg.wasm. Ohne Upload großer Videodateien, bis 320 kbps.',
        h1: 'Online AVI zu MP3 Konverter',
        subtitle: 'Wandeln Sie große AVI-Videos lokal im Browser in kompakte MP3-Audiodateien um',
        descriptionParagraphs: [
          'Ältere Filme, Mitschnitte und Camcorder-Aufnahmen im AVI-Format belegen oft Hunderte Megabyte, obwohl Sie unterwegs nur die Tonspur, Musik oder Vorträge anhören möchten.',
          'AllConvert trennt den Audiostream direkt per FFmpeg.wasm in Ihrem Browser und speichert ihn als MP3 mit bis zu 320 kbps — ohne langsamen Server-Upload großer Videodateien.'
        ],
        steps: [
          { step: 1, title: 'AVI-Datei auswählen', text: 'Ziehen Sie ein oder mehrere AVI-Videos in das Browser-Uploadfeld.' },
          { step: 2, title: 'MP3-Bitrate einstellen', text: 'Wählen Sie 128k–192k für Sprache oder 256k–320k für Musik und starten Sie die Extraktion.' },
          { step: 3, title: 'MP3 herunterladen', text: 'Speichern Sie die fertigen MP3-Dateien einzeln oder gebündelt im ZIP-Archiv.' }
        ],
        features: [
          { title: '⚡ Blitzschnelle Extraktion', text: 'Löst die Audiospur lokal in Sekunden ohne Server-Warteschlange heraus.' },
          { title: '🔒 Ideal für große AVI-Dateien', text: 'Keine serverseitigen Dateigrößen-Limits — begrenzt nur durch den Geräte-RAM.' },
          { title: '🎧 Bis zu 320 kbps', text: 'Sauberer Klang für Film-Soundtracks, Konzerte und Interviews.' }
        ],
        faqs: [
          { q: 'Kann ich auch sehr große AVI-Videos zu MP3 umwandeln?', a: 'Ja. Da FFmpeg.wasm lokal in Ihrem Browser arbeitet, entfällt der Upload; das Limit richtet sich nur nach Ihrem Arbeitsspeicher.' },
          { q: 'Welche MP3-Bitrate ist für AVI-Tonspuren sinnvoll?', a: 'Für Sprache und Dialoge genügen 128–192 kbps, für Musik und Soundtracks empfehlen sich 256–320 kbps.' },
          { q: 'Bleibt die originale AVI-Datei unverändert?', a: 'Ja, Ihr Quellvideo bleibt unberührt auf Ihrem Gerät.' }
        ]
      }
    }
  },
  'mkv-to-mp3': {
    slug: 'mkv-to-mp3',
    fromFormat: 'MKV',
    toFormat: 'MP3',
    category: 'video',
    title: 'Конвертер MKV в MP3 онлайн | AllConvert',
    metaDescription: 'Извлечение аудио из MKV контейнеров в MP3 онлайн. Бесплатно и быстро.',
    h1: 'Конвертер MKV в MP3 онлайн',
    subtitle: 'Быстрое извлечение звука из MKV видеофайлов',
    descriptionParagraphs: [
      'MKV содержит качественные аудиодорожки. Наш конвертер отделит звук и сохранит его в формате MP3.'
    ],
    steps: [
      { step: 1, title: 'Загрузите MKV', text: 'Перетащите ваш видеофайл MKV в область загрузки.' },
      { step: 2, title: 'Выберите параметры MP3', text: 'Укажите битрейт аудиодорожки и нажмите «Конвертировать».' },
      { step: 3, title: 'Скачайте MP3', text: 'Сохраните извлечённый аудиотрек на устройство.' }
    ],
    features: [
      { title: '🔊 Поддержка битрейта', text: 'Выбор битрейта от 128k до 320k.' }
    ],
    faqs: [
      { q: 'Безопасно ли обрабатывать фильмовые MKV файлы?', a: 'Да, ваши файлы обрабатываются строго локально на вашем компьютере.' }
    ],
    translations: {
      en: {
        title: 'MKV to MP3 Converter Online Free — Extract Audio Track | AllConvert',
        metaDescription: 'Extract clean MP3 audio from Matroska MKV video containers directly in your browser. Zero uploads, up to 320 kbps bitrate via FFmpeg.wasm.',
        h1: 'Free Online MKV to MP3 Converter',
        subtitle: 'Extract crisp soundtracks, concerts, and speech from Matroska MKV containers into MP3 locally',
        descriptionParagraphs: [
          'Matroska (.mkv) containers commonly pack high-bitrate AC3, DTS, AAC, or FLAC audio alongside HD video — great for media players, but awkward when you only want the soundtrack or podcast track on your phone.',
          'AllConvert decodes the audio stream inside your browser via FFmpeg.wasm and exports universal MP3 files up to 320 kbps, keeping gigabyte-sized MKV videos strictly on your own hard drive.'
        ],
        steps: [
          { step: 1, title: 'Drop MKV video files', text: 'Add one or multiple .mkv video containers into the upload zone.' },
          { step: 2, title: 'Set MP3 quality', text: 'Choose a bitrate from 128k to 320k in settings and click "Convert".' },
          { step: 3, title: 'Save extracted MP3', text: 'Download the clean MP3 audio track individually or bundled as a ZIP.' }
        ],
        features: [
          { title: '🔊 Multi-Codec MKV Decode', text: 'Handles AAC, AC3, Vorbis, Opus, and FLAC audio streams inside MKV.' },
          { title: '🔒 Zero Server Transfers', text: 'Large Matroska files are read locally in browser RAM without uploading.' },
          { title: '🎚️ 128k–320k MP3 Export', text: 'Preserves rich musical detail in a lightweight, portable audio file.' }
        ],
        faqs: [
          { q: 'Is it private and safe to extract audio from personal MKV files here?', a: 'Yes. Everything executes locally on your device using WebAssembly — your MKV videos are never transmitted over the network.' },
          { q: 'What audio codecs inside MKV can be converted to MP3?', a: 'FFmpeg.wasm decodes AAC, AC3, DTS, FLAC, Vorbis, and Opus streams inside MKV containers and outputs standard MP3.' },
          { q: 'What bitrate should I select for MKV movie soundtracks?', a: 'Choose 256k or 320k for concerts and music scores, and 128k–192k for lectures or dialogue.' }
        ]
      },
      zh: {
        title: '免费在线 MKV 转 MP3 转换器 — 提取高清视频音轨 | AllConvert',
        metaDescription: '直接在浏览器中通过 FFmpeg.wasm 从 MKV 高清视频容器提取 MP3 音频。无需上传大文件，最高支持 320 kbps，兼容多种内嵌音轨。',
        h1: '免费在线 MKV 转 MP3 转换器',
        subtitle: '在浏览器本地从 Matroska MKV 高清影片与演唱会录像中快速提取 MP3 音轨',
        descriptionParagraphs: [
          'MKV（Matroska）封装常用于高清影片、演唱会实录和动画，内部往往包含高码率 AAC、AC3、DTS 或 FLAC 音轨。如果只想单独导出配乐或对白放到手机收听，直接转成 MP3 最省心。',
          'AllConvert 通过浏览器内运行的 FFmpeg.wasm 在本地直接解码并导出最高 320 kbps 的 MP3 音频，庞大的 MKV 视频全程无需上传到云端服务器。'
        ],
        steps: [
          { step: 1, title: '添加 MKV 视频', text: '将本地 MKV 视频文件拖入上传区，支持多个文件排队处理。' },
          { step: 2, title: '选择 MP3 参数', text: '在设置中挑选 128k–320k 比特率，点击“转换”开始本地提取。' },
          { step: 3, title: '保存 MP3 音频', text: '立即下载提取好的 MP3 音频，或将多首打包为 ZIP。' }
        ],
        features: [
          { title: '🔊 多编码音轨支持', text: '内置解码 MKV 常见的 AAC、AC3、FLAC、Opus 等音频流。' },
          { title: '🔒 本地读取不上传', text: '大体积 MKV 仅在您设备的浏览器内存中处理，安全且省流量。' },
          { title: '🎚️ 最高 320 kbps', text: '精准保留原声音乐与影视配乐的高清听感。' }
        ],
        faqs: [
          { q: '在这里提取电影 MKV 音轨安全吗？会上传原视频吗？', a: '非常安全。AllConvert 完全在您本地浏览器内存中处理 MKV 文件，视频绝不会上传至任何服务器。' },
          { q: 'MKV 里面包含哪些音频编码可以转为 MP3？', a: 'FFmpeg.wasm 支持直接解码 MKV 中封装的 AAC、AC3、DTS、FLAC、Vorbis 和 Opus 音轨并转为通用 MP3。' },
          { q: '提取出来的 MP3 选多少比特率好？', a: '音乐和演唱会建议选择 256k–320k，对话或讲座选择 128k–192k 即可。' }
        ]
      },
      es: {
        title: 'Convertidor de MKV a MP3 en línea gratis — Extraer audio | AllConvert',
        metaDescription: 'Extraiga pistas de audio MP3 desde contenedores Matroska MKV directamente en su navegador con FFmpeg.wasm. Sin subir vídeos y hasta 320 kbps.',
        h1: 'Convertidor en línea de MKV a MP3',
        subtitle: 'Extraiga bandas sonoras, conciertos y diálogos de archivos de vídeo MKV a MP3 localmente',
        descriptionParagraphs: [
          'Los contenedores Matroska (.mkv) suelen incluir pistas de audio de alta calidad (AAC, AC3, DTS o FLAC) junto a vídeo HD. Si solo quiere llevarse la música o una charla en su teléfono, convertirlo a MP3 reduce enormemente el tamaño.',
          'AllConvert procesa el flujo de audio dentro de su navegador mediante FFmpeg.wasm y lo exporta en MP3 hasta 320 kbps sin subir archivos MKV pesados a ningún servidor.'
        ],
        steps: [
          { step: 1, title: 'Añada archivos MKV', text: 'Arrastre uno o varios vídeos MKV a la zona de carga.' },
          { step: 2, title: 'Ajuste el bitrate MP3', text: 'Elija entre 128k y 320k según necesite voz o música y pulse "Convertir".' },
          { step: 3, title: 'Descargue sus MP3', text: 'Guarde cada pista MP3 extraída o descárguelas juntas en un ZIP.' }
        ],
        features: [
          { title: '🔊 Decodificación multicódec', text: 'Soporta flujos AAC, AC3, DTS, FLAC, Vorbis y Opus dentro de MKV.' },
          { title: '🔒 Sin envíos a servidores', text: 'Los archivos MKV pesados se procesan únicamente en la RAM de su navegador.' },
          { title: '🎚️ Hasta 320 kbps MP3', text: 'Conserva la riqueza sonora de conciertos y bandas sonoras.' }
        ],
        faqs: [
          { q: '¿Es seguro procesar archivos MKV personales en AllConvert?', a: 'Sí, la extracción ocurre estrictamente en su propio ordenador mediante WebAssembly sin transferencias a la nube.' },
          { q: '¿Qué códecs dentro de un MKV admite el convertidor?', a: 'FFmpeg.wasm decodifica pistas AAC, AC3, DTS, FLAC, Vorbis y Opus para convertirlas a MP3 estándar.' },
          { q: '¿Qué bitrate elegir para bandas sonoras MKV?', a: '256k o 320k para música y conciertos; 128k–192k para voz.' }
        ]
      },
      de: {
        title: 'MKV in MP3 konvertieren kostenlos online — Audio extrahieren | AllConvert',
        metaDescription: 'Extrahieren Sie MP3-Audiospuren aus Matroska-MKV-Containern direkt im Browser mit FFmpeg.wasm. Ohne Upload, bis 320 kbps.',
        h1: 'Online MKV zu MP3 Konverter',
        subtitle: 'Lösen Sie Soundtracks, Konzerte und Sprache lokal im Browser aus MKV-Videos als MP3 heraus',
        descriptionParagraphs: [
          'Matroska-Container (.mkv) bündeln neben HD-Video oft hochwertige AAC-, AC3-, DTS- oder FLAC-Tonspuren. Möchten Sie nur die Musik oder den Ton unterwegs hören, ist der Export nach MP3 die kompakteste Lösung.',
          'AllConvert dekodiert den Audiostrom direkt im Browser über FFmpeg.wasm bis 320 kbps als MP3 — ohne riesige MKV-Dateien über das Internet hochzuladen.'
        ],
        steps: [
          { step: 1, title: 'MKV-Video hinzufügen', text: 'Ziehen Sie eine oder mehrere MKV-Dateien per Drag & Drop hinein.' },
          { step: 2, title: 'MP3-Bitrate wählen', text: 'Stellen Sie 128k bis 320k ein und klicken Sie auf "Konvertieren".' },
          { step: 3, title: 'MP3-Track herunterladen', text: 'Laden Sie die extrahierte MP3-Datei einzeln oder im ZIP-Archiv herunter.' }
        ],
        features: [
          { title: '🔊 Breite Codec-Unterstützung', text: 'Verarbeitet AAC-, AC3-, DTS-, FLAC-, Vorbis- und Opus-Spuren aus MKV.' },
          { title: '🔒 Kein Video-Upload', text: 'Große MKV-Dateien verbleiben vollständig lokal in Ihrem Arbeitsspeicher.' },
          { title: '🎚️ Bis zu 320 kbps', text: 'Hohe Klangqualität für Filmmusik, Konzerte und Vorträge.' }
        ],
        faqs: [
          { q: 'Ist die Verarbeitung großer MKV-Dateien sicher?', a: 'Ja, alle Schritte laufen ausschließlich lokal auf Ihrem Computer über WebAssembly ab.' },
          { q: 'Welche Tonformate im MKV-Container werden unterstützt?', a: 'FFmpeg.wasm liest unter anderem AAC, AC3, DTS, FLAC, Vorbis und Opus und kodiert sie sauber in MP3.' },
          { q: 'Welche Bitrate empfiehlt sich für MKV zu MP3?', a: 'Für Konzerte und Musik 256–320 kbps, für reine Sprache 128–192 kbps.' }
        ]
      }
    }
  },
  'webm-to-mp3': {
    slug: 'webm-to-mp3',
    fromFormat: 'WEBM',
    toFormat: 'MP3',
    category: 'video',
    title: 'Конвертер WEBM в MP3 онлайн | AllConvert',
    metaDescription: 'Перевод видео WEBM в аудио MP3. Извлекайте музыку и речи из скачанных из веб видеороликов.',
    h1: 'Конвертер WEBM в MP3 онлайн',
    subtitle: 'Извлечение аудио из роликов WEBP / WEBM',
    descriptionParagraphs: [
      'Видеоролики из интернета в формате WEBM легко превращаются в MP3 аудиотреки для плееров.'
    ],
    steps: [
      { step: 1, title: 'Загрузите WEBM', text: 'Выберите ролик WEBM на устройстве или перетащите его в браузер.' },
      { step: 2, title: 'Запустите извлечение', text: 'Проверьте целевой формат MP3 и нажмите «Конвертировать».' },
      { step: 3, title: 'Сохраните MP3', text: 'Скачайте готовый аудиофайл MP3 за считанные секунды.' }
    ],
    features: [
      { title: '🎶 Отличное качество', text: 'Сохранение оригинальной частоты дискретизации.' }
    ],
    faqs: [
      { q: 'Сколько занимает конвертация WEBM в MP3?', a: 'Обычно от 1 до 5 секунд в зависимости от размера файла.' }
    ],
    translations: {
      en: {
        title: 'WEBM to MP3 Converter Online Free — Extract Web Audio | AllConvert',
        metaDescription: 'Convert downloaded WEBM web videos and recordings into compact MP3 audio directly in your browser. Fast FFmpeg.wasm processing with zero uploads.',
        h1: 'Free Online WEBM to MP3 Converter',
        subtitle: 'Extract music, podcasts, and voice from HTML5 WEBM videos into universal MP3 tracks locally',
        descriptionParagraphs: [
          'Videos downloaded from modern websites or recorded by browser extensions often save as .webm using VP8/VP9 video and Opus or Vorbis audio. Many portable MP3 players, car stereos, and older audio editors cannot open .webm files directly.',
          'AllConvert extracts the Opus/Vorbis audio stream from WEBM right inside your browser with FFmpeg.wasm and outputs standard MP3 files in seconds without sending anything to external servers.'
        ],
        steps: [
          { step: 1, title: 'Add WEBM files', text: 'Drag and drop one or several WEBM clips into the upload zone.' },
          { step: 2, title: 'Start MP3 extraction', text: 'Confirm MP3 as target format (adjust bitrate if needed) and click "Convert".' },
          { step: 3, title: 'Download MP3 audio', text: 'Save your converted MP3 file immediately or export the batch as a ZIP archive.' }
        ],
        features: [
          { title: '🎶 Opus & Vorbis Ready', text: 'Cleanly decodes modern WEBM audio streams into universal MP3.' },
          { title: '⚡ Done in Seconds', text: 'Typical web clips convert in 1–5 seconds inside local browser memory.' },
          { title: '🔒 100% Private Browser Engine', text: 'Zero cloud transfers — works directly on your computer or phone.' }
        ],
        faqs: [
          { q: 'How fast does WEBM to MP3 conversion take?', a: 'Most short web videos and screen recordings finish converting in 1 to 5 seconds directly inside browser RAM.' },
          { q: 'Does it support WEBM files encoded with Opus audio?', a: 'Yes! FFmpeg.wasm natively decodes both Opus and Vorbis tracks inside WEBM containers and converts them cleanly to MP3.' },
          { q: 'Can I batch convert multiple WEBM clips to MP3 at once?', a: 'Yes, add as many WEBM files as you like and download all MP3 outputs in one ZIP file.' }
        ]
      },
      zh: {
        title: '免费在线 WEBM 转 MP3 转换器 — 提取网页视频音频 | AllConvert',
        metaDescription: '直接在浏览器中将网页下载的 WEBM 视频与录屏快速转换为通用 MP3 音频。原生解码 Opus/Vorbis 音轨，数秒完成无需上传。',
        h1: '免费在线 WEBM 转 MP3 转换器',
        subtitle: '在浏览器本地将 HTML5 WEBM 网页视频中的音乐、播客和语音极速提取为 MP3',
        descriptionParagraphs: [
          '从网页下载的视频或浏览器录屏插件生成的文件常采用 .webm 格式（内含 Opus 或 Vorbis 音频）。车载音响、传统 MP3 播放器以及许多剪辑软件无法直接识别 .webm。',
          'AllConvert 利用内置 FFmpeg.wasm 在浏览器本地直接解码 WEBM 音频流并输出标准 MP3，一般几秒即可完成，无需上传任何文件。'
        ],
        steps: [
          { step: 1, title: '导入 WEBM 视频', text: '将一个或多个 WEBM 文件拖放到上传区域。' },
          { step: 2, title: '设置并开始提取', text: '确认输出为 MP3（可在设置调整比特率），点击“转换”。' },
          { step: 3, title: '下载 MP3 文件', text: '几秒内即可保存 MP3 音频，或将多个文件打包为 ZIP 下载。' }
        ],
        features: [
          { title: '🎶 原生支持 Opus / Vorbis', text: '无损解码现代 WEBM 容器中的主流网页音频编码。' },
          { title: '⚡ 数秒极速完成', text: '常规网页视频与录屏通常 1–5 秒即可本地转码完毕。' },
          { title: '🔒 纯浏览器本地处理', text: '全程零服务器传输，保护您的浏览与录屏隐私。' }
        ],
        faqs: [
          { q: 'WEBM 转 MP3 通常需要多长时间？', a: '取决于文件长度，普通网页短视频和录屏通常在 1 到 5 秒内即可完成。' },
          { q: '支持里面封装了 Opus 音频的 WEBM 文件吗？', a: '支持。FFmpeg.wasm 原生兼容 WEBM 中常见的 Opus 与 Vorbis 音轨，可稳定转为 MP3。' },
          { q: '可以批量将多个 WEBM 文件转成 MP3 吗？', a: '可以，一次性添加多个 WEBM 视频并一键导出全部 MP3 的 ZIP 压缩包。' }
        ]
      },
      es: {
        title: 'Convertidor de WEBM a MP3 en línea gratis — Extraer audio web | AllConvert',
        metaDescription: 'Convierta vídeos WEBM descargados de la web en audio MP3 universal directamente en su navegador. Decodifica Opus y Vorbis al instante sin subir nada.',
        h1: 'Convertidor en línea de WEBM a MP3',
        subtitle: 'Extraiga música, podcasts y voz de vídeos web WEBM a formato MP3 en segundos localmente',
        descriptionParagraphs: [
          'Los vídeos descargados de sitios web o grabados desde extensiones del navegador suelen guardarse como .webm con audio Opus o Vorbis, un formato que muchas radios de coche y editores antiguos no reconocen.',
          'AllConvert extrae la pista de audio de sus archivos WEBM localmente con FFmpeg.wasm y la convierte a MP3 estándar en segundos sin subir archivos a ningún servidor.'
        ],
        steps: [
          { step: 1, title: 'Suba archivos WEBM', text: 'Arrastre uno o varios clips WEBM al área de carga.' },
          { step: 2, title: 'Inicie la extracción', text: 'Compruebe MP3 como formato destino (ajuste el bitrate si lo desea) y pulse "Convertir".' },
          { step: 3, title: 'Descargue su MP3', text: 'Guarde la pista MP3 en segundos o descargue todo el lote en ZIP.' }
        ],
        features: [
          { title: '🎶 Compatible con Opus y Vorbis', text: 'Decodifica limpiamente las pistas modernas de los contenedores WEBM.' },
          { title: '⚡ Conversión en segundos', text: 'La mayoría de clips web se procesan en 1–5 segundos en su navegador.' },
          { title: '🔒 Privacidad total local', text: 'Sin envíos a servidores ni esperas de subida.' }
        ],
        faqs: [
          { q: '¿Cuánto tarda en convertir WEBM a MP3?', a: 'Normalmente entre 1 y 5 segundos según la duración del vídeo y el dispositivo.' },
          { q: '¿Admite archivos WEBM con códec de audio Opus?', a: 'Sí, FFmpeg.wasm decodifica de forma nativa tanto Opus como Vorbis dentro de WEBM para generar MP3.' },
          { q: '¿Puedo convertir varios archivos WEBM a la vez?', a: 'Sí, añada varios vídeos WEBM y descargue todas las pistas MP3 en un solo archivo ZIP.' }
        ]
      },
      de: {
        title: 'WEBM in MP3 konvertieren kostenlos online — Web-Audio | AllConvert',
        metaDescription: 'Wandeln Sie heruntergeladene WEBM-Videos direkt im Browser mit FFmpeg.wasm in universelles MP3 um. Unterstützt Opus & Vorbis ohne Server-Upload.',
        h1: 'Online WEBM zu MP3 Konverter',
        subtitle: 'Extrahieren Sie Musik, Podcasts und Sprache aus Web-Videos im WEBM-Format lokal als MP3',
        descriptionParagraphs: [
          'Aus dem Internet gespeicherte Videos oder Browser-Bildschirmaufnahmen liegen häufig im .webm-Container mit Opus- oder Vorbis-Tonspur vor, die viele Autoradios, Player und Schnittprogramme nicht direkt abspielen.',
          'AllConvert extrahiert das Audio aus WEBM direkt im Arbeitsspeicher Ihres Browsers per FFmpeg.wasm in universelles MP3 — schnell und ohne Server-Upload.'
        ],
        steps: [
          { step: 1, title: 'WEBM-Dateien laden', text: 'Ziehen Sie einen oder mehrere WEBM-Clips in das Upload-Feld.' },
          { step: 2, title: 'Extraktion starten', text: 'Prüfen Sie MP3 als Zielformat, passen Sie bei Bedarf die Bitrate an und klicken Sie auf "Konvertieren".' },
          { step: 3, title: 'MP3 herunterladen', text: 'Speichern Sie das fertige MP3 in Sekunden oder alle Dateien als ZIP.' }
        ],
        features: [
          { title: '🎶 Opus & Vorbis fähig', text: 'Dekodiert moderne WEBM-Audiostreams sauber in klassisches MP3.' },
          { title: '⚡ In Sekunden fertig', text: 'Kurze Web-Videos werden lokal meist in 1–5 Sekunden umgewandelt.' },
          { title: '🔒 100% lokal im Browser', text: 'Keine Übertragung Ihrer Web-Clips oder Aufnahmen ins Netz.' }
        ],
        faqs: [
          { q: 'Wie lange dauert die Umwandlung von WEBM in MP3?', a: 'Typische Web-Clips dauern dank lokaler Browser-Verarbeitung meist nur 1 bis 5 Sekunden.' },
          { q: 'Werden WEBM-Videos mit Opus-Audiospur unterstützt?', a: 'Ja, FFmpeg.wasm dekodiert sowohl Opus- als auch Vorbis-Streams aus WEBM-Containern zuverlässig.' },
          { q: 'Ist Stapelverarbeitung für mehrere WEBM-Dateien möglich?', a: 'Ja, reihen Sie mehrere WEBM-Clips ein und laden Sie alle MP3s gebündelt als ZIP herunter.' }
        ]
      }
    }
  },
  'wav-to-mp3': {
    slug: 'wav-to-mp3',
    fromFormat: 'WAV',
    toFormat: 'MP3',
    category: 'audio',
    title: 'Конвертер WAV в MP3 онлайн — Сжатие аудио | AllConvert',
    metaDescription: 'Конвертируйте несжатый звук WAV в MP3 онлайн. Уменьшайте объем аудио в 10 раз без ощутимой потери качества.',
    h1: 'Конвертер WAV в MP3 онлайн',
    subtitle: 'Сжимайте несжатые аудиозаписи WAV в легкий и совместимый формат MP3',
    descriptionParagraphs: [
      'Файлы WAV обладают высшим студийным качеством, но занимают гигабайты места. Сжатие в MP3 (320 kbps) сокращает объем до 90% при сохранении чистоты звучания.'
    ],
    steps: [
      { step: 1, title: 'Загрузите WAV', text: 'Добавьте аудиозапись WAV.' },
      { step: 2, title: 'Укажите битрейт', text: 'Выберите 320 kbps для музыки или 192 kbps для речи.' },
      { step: 3, title: 'Скачайте MP3', text: 'Сохраните сжатый трек.' }
    ],
    features: [
      { title: '📉 Экономия места', text: 'Уменьшение размера файла в 5-10 раз.' }
    ],
    faqs: [
      { q: 'Сильно ли ухудшится звук при конвертации из WAV в MP3?', a: 'При выборе битрейта 256k или 320k разница на слух практически неразличима.' }
    ],
    translations: {
      en: {
        title: 'WAV to MP3 Converter Online Free — High Bitrate Compression | AllConvert',
        metaDescription: 'Compress uncompressed studio WAV audio to MP3 directly in your browser. Cut audio file size up to 90% at 192k–320k bitrate without server uploads.',
        h1: 'Free Online WAV to MP3 Converter',
        subtitle: 'Compress massive uncompressed PCM WAV tracks into lightweight, universally supported MP3 files locally',
        descriptionParagraphs: [
          'Uncompressed WAV files deliver studio-grade PCM audio, yet a single three-minute song can easily exceed 30–50 MB — making email sharing, mobile storage, and web publishing cumbersome.',
          'AllConvert encodes WAV tracks directly into MP3 inside your browser using LAME/FFmpeg.wasm. Choose 320 kbps for near-transparent music playback or 128k–192k for podcasts and voice recordings, with zero server transfer.'
        ],
        steps: [
          { step: 1, title: 'Add WAV audio files', text: 'Drag and drop one or multiple uncompressed WAV recordings into the upload area.' },
          { step: 2, title: 'Select MP3 bitrate', text: 'Pick 320 kbps for studio music or 128k–192k for spoken word in settings, then click "Convert".' },
          { step: 3, title: 'Download compact MP3s', text: 'Save individual MP3 tracks up to 10× smaller or download the entire batch as a ZIP.' }
        ],
        features: [
          { title: '📉 Up to 10× Smaller Files', text: 'Cut oversized PCM WAV audio down by up to 90% for instant sharing and storage.' },
          { title: '🎚️ Selectable 64k–320k Bitrate', text: 'Full control over LAME MP3 encoding quality up to 320 kbps constant bitrate.' },
          { title: '🔒 100% Local Audio Processing', text: 'Unreleased masters, demos, and voice recordings stay completely on your device.' }
        ],
        faqs: [
          { q: 'Will I hear quality loss when converting WAV to 320 kbps MP3?', a: 'For the vast majority of listeners and playback systems, 320 kbps MP3 is acoustically transparent while taking roughly a quarter to a tenth of WAV space.' },
          { q: 'Is it safe to convert unreleased music demos from WAV to MP3 here?', a: 'Yes. Encoding takes place strictly inside your browser memory, so masters and private stems never touch external servers.' },
          { q: 'Can I batch convert an entire folder of WAV files to MP3?', a: 'Yes, upload dozens of WAV tracks together and export all converted MP3 files in one ZIP archive.' }
        ]
      },
      zh: {
        title: '免费在线 WAV 转 MP3 转换器 — 高音质压缩 | AllConvert',
        metaDescription: '直接在浏览器中将无损 WAV 音频压缩为 MP3。支持 64k–320k 比特率调节，体积最高缩小 90%，本地处理绝不上传母带。',
        h1: '免费在线 WAV 转 MP3 转换器',
        subtitle: '在浏览器本地将庞大未压缩的 PCM WAV 录音高效压缩为轻巧通用的 MP3 音频',
        descriptionParagraphs: [
          'WAV 格式保留了完整的录音室级未压缩 PCM 音频，但一首三分钟的歌曲往往达到 30–50 MB，在微信/邮件发送、网页嵌入和移动设备存储时非常占空间。',
          'AllConvert 直接在浏览器内通过本地编码器将 WAV 转为 MP3。您可以选择 320 kbps 保留饱满音乐细节，或用 128k–192k 压缩播客和语音素材，未发布的音频工程无需上传任何服务器。'
        ],
        steps: [
          { step: 1, title: '添加 WAV 音频', text: '将一个或多个 WAV 文件拖入转换区，或点击按钮从电脑选择。' },
          { step: 2, title: '设置比特率并转换', text: '音乐推荐选择 320 kbps，语音可选 192 kbps，确认后点击“转换”。' },
          { step: 3, title: '下载 MP3 文件', text: '立即保存体积缩小 5–10 倍的 MP3 音频，或一键打包导出 ZIP。' }
        ],
        features: [
          { title: '📉 体积缩减高达 90%', text: '将庞大的未压缩 WAV 转为紧凑 MP3，轻松适配邮箱附件与手机播放。' },
          { title: '🎚️ 64k–320k 比特率可选', text: '自由调整编码码率，最高支持 320 kbps 高保真输出。' },
          { title: '🔒 本地保密不上传', text: '未发行音乐 Demo 与机密录音全程留在您的设备内存中处理。' }
        ],
        faqs: [
          { q: 'WAV 转成 320 kbps 的 MP3 音质会明显变差吗？', a: '在 256 kbps 或 320 kbps 码率下，绝大多数听众在日常耳机和音响上几乎听不出与原版 WAV 的差别，同时体积大幅减小。' },
          { q: '未公开的音乐母带或语音录音在这里转换安全吗？', a: '非常安全。所有编码过程都在浏览器本地完成，音频文件不会发送到任何服务器。' },
          { q: '可以一次转换多首 WAV 文件吗？', a: '可以，支持批量拖入多首 WAV 轨道并一键导出全部 MP3 的 ZIP 压缩包。' }
        ]
      },
      es: {
        title: 'Convertidor de WAV a MP3 en línea gratis — Comprimir audio | AllConvert',
        metaDescription: 'Comprima archivos de audio WAV sin compresión a MP3 directamente en su navegador. Reduzca hasta un 90% el peso a 192k–320k sin subir archivos.',
        h1: 'Convertidor en línea de WAV a MP3',
        subtitle: 'Comprima pistas de estudio WAV sin pérdida en archivos MP3 ligeros y compatibles desde su navegador',
        descriptionParagraphs: [
          'El formato WAV almacena audio PCM sin comprimir con calidad de estudio, pero genera archivos muy pesados difíciles de enviar por correo o subir a plataformas web.',
          'AllConvert codifica sus archivos WAV a MP3 directamente en su navegador mediante LAME y FFmpeg.wasm. Elija 320 kbps para música fiel o 128k–192k para voz y podcasts, manteniendo sus maquetas 100% privadas.'
        ],
        steps: [
          { step: 1, title: 'Añada archivos WAV', text: 'Arrastre una o varias pistas WAV a la zona de carga.' },
          { step: 2, title: 'Elija el bitrate MP3', text: 'Seleccione 320 kbps para música o 192 kbps para voz y pulse "Convertir".' },
          { step: 3, title: 'Descargue sus MP3', text: 'Guarde cada MP3 hasta 10 veces más ligero o descárguelos todos en un ZIP.' }
        ],
        features: [
          { title: '📉 Hasta 10× menos tamaño', text: 'Reduzca drásticamente el peso de sus pistas WAV manteniendo gran claridad.' },
          { title: '🎚️ Bitrate de 64k a 320k', text: 'Control total de la compresión MP3 para cada tipo de grabación.' },
          { title: '🔒 Maquetas 100% privadas', text: 'Sus grabaciones y mezclas inéditas nunca salen de su dispositivo.' }
        ],
        faqs: [
          { q: '¿Se nota pérdida de calidad al convertir WAV a MP3 de 320 kbps?', a: 'A 256k o 320k, la diferencia auditiva respecto al WAV original es prácticamente imperceptible en la mayoría de equipos, ahorrando hasta un 90% de espacio.' },
          { q: '¿Es seguro convertir pistas musicales inéditas aquí?', a: 'Sí, el procesamiento se ejecuta completamente en la memoria local de su navegador sin envíos a servidores.' },
          { q: '¿Puedo convertir varios archivos WAV al mismo tiempo?', a: 'Sí, añada todas las pistas WAV que desee y descárguelas juntas en un archivo ZIP.' }
        ]
      },
      de: {
        title: 'WAV in MP3 konvertieren kostenlos online — Audio komprimieren | AllConvert',
        metaDescription: 'Komprimieren Sie unkomprimierte WAV-Dateien direkt im Browser zu MP3 (bis 320 kbps). Bis zu 90% kleinere Dateien ohne Server-Upload.',
        h1: 'Online WAV zu MP3 Konverter',
        subtitle: 'Komprimieren Sie riesige unkomprimierte PCM-WAV-Aufnahmen lokal im Browser in kompakte MP3-Dateien',
        descriptionParagraphs: [
          'Unkomprimierte WAV-Dateien bieten verlustfreie Studioqualität, benötigen aber enormen Speicherplatz und lassen sich kaum per E-Mail oder Messenger verschicken.',
          'AllConvert kodiert WAV-Dateien direkt in Ihrem Browser per LAME/FFmpeg.wasm in MP3 — mit wählbarer Bitrate bis 320 kbps für Musik oder 128k–192k für Sprache, ohne Ihre Aufnahmen hochzuladen.'
        ],
        steps: [
          { step: 1, title: 'WAV-Dateien auswählen', text: 'Ziehen Sie eine oder mehrere WAV-Audiodateien in das Upload-Feld.' },
          { step: 2, title: 'MP3-Bitrate festlegen', text: 'Wählen Sie 320 kbps für Musik oder 128k–192k für Sprache und starten Sie die Umwandlung.' },
          { step: 3, title: 'Kompakte MP3s herunterladen', text: 'Laden Sie die bis zu 10× kleineren MP3-Tracks einzeln oder als ZIP-Archiv herunter.' }
        ],
        features: [
          { title: '📉 Bis zu 90% Platzersparnis', text: 'Reduziert große PCM-WAV-Dateien auf ein handliches Maß für Smartphone und Web.' },
          { title: '🎚️ Wählbare Bitrate bis 320k', text: 'Flexible Qualitätsstufen von 64 kbps bis zu brillanten 320 kbps.' },
          { title: '🔒 100% lokale Verarbeitung', text: 'Unveröffentlichte Demos und Sprachaufnahmen bleiben strikt auf Ihrem Rechner.' }
        ],
        faqs: [
          { q: 'Hört man bei WAV zu 320 kbps MP3 einen Qualitätsverlust?', a: 'Bei 256k oder 320k ist für die meisten Hörer und Anlagen kaum ein Unterschied zum unkomprimierten WAV hörbar, bei massiv reduziertem Speicherbedarf.' },
          { q: 'Bleiben meine unveröffentlichten Audio-Master privat?', a: 'Ja. Die gesamte Kodierung läuft ausschließlich lokal im Arbeitsspeicher Ihres Browsers.' },
          { q: 'Kann ich mehrere WAV-Dateien im Stapel umwandeln?', a: 'Ja, fügen Sie beliebig viele WAV-Dateien hinzu und laden Sie alle fertigen MP3s gesammelt als ZIP herunter.' }
        ]
      }
    }
  },
  'm4a-to-mp3': {
    slug: 'm4a-to-mp3',
    fromFormat: 'M4A',
    toFormat: 'MP3',
    category: 'audio',
    title: 'Конвертер M4A в MP3 онлайн бесплатно | AllConvert',
    metaDescription: 'Быстрый перевод диктофонных записей M4A с iPhone в универсальный формат MP3.',
    h1: 'Конвертер M4A в MP3 онлайн',
    subtitle: 'Преобразуйте диктофонные записи и музыку Apple M4A в формат MP3',
    descriptionParagraphs: [
      'Записи с диктофона iPhone сохраняются в M4A. Конвертер переведет их в MP3 для прослушивания на любых плеерах.'
    ],
    steps: [
      { step: 1, title: 'Загрузите M4A', text: 'Добавьте M4A аудиозапись с диктофона iPhone или из медиатеки.' },
      { step: 2, title: 'Укажите битрейт', text: 'Выберите оптимальное качество (192–320 kbps) и нажмите «Конвертировать».' },
      { step: 3, title: 'Скачайте MP3', text: 'Сохраните универсальный файл MP3 по отдельности или в ZIP-архиве.' }
    ],
    features: [
      { title: '📱 Для всех айфонов', text: 'Мгновенное декодирование диктофонных заметок.' }
    ],
    faqs: [
      { q: 'Где находятся файлы M4A на iPhone?', a: 'Обычно это записи приложения «Диктофон» или экспортированная музыка.' }
    ],
    translations: {
      en: {
        title: 'M4A to MP3 Converter Online Free — iPhone Voice Memos | AllConvert',
        metaDescription: 'Convert Apple M4A music and iPhone Voice Memos to universal MP3 right in your browser. Zero uploads, batch ZIP download, and up to 320 kbps audio.',
        h1: 'Free Online M4A to MP3 Converter',
        subtitle: 'Turn Apple M4A recordings, iPhone Voice Memos, and AAC audio into universally playable MP3 files locally',
        descriptionParagraphs: [
          'Apple Voice Memos on iPhone and audio exports from GarageBand or Apple Music are saved with the .m4a extension. While crisp, M4A files often refuse to play in older car stereos, Windows tools, transcription portals, and MP3 players.',
          'AllConvert transcodes M4A audio into classic MP3 directly inside your browser via WebAssembly, keeping private voice notes, interviews, and lectures 100% off third-party servers.'
        ],
        steps: [
          { step: 1, title: 'Upload M4A files', text: 'Drag and drop your iPhone Voice Memos or Apple M4A tracks into the drop zone.' },
          { step: 2, title: 'Choose bitrate & convert', text: 'Select 128k–192k for voice memos or 256k–320k for music, then click "Convert".' },
          { step: 3, title: 'Save your MP3 tracks', text: 'Download each universal MP3 file or bundle multiple recordings into a single ZIP.' }
        ],
        features: [
          { title: '📱 Built for iPhone Voice Memos', text: 'Instant browser decoding for Apple M4A recordings and iTunes/Music exports.' },
          { title: '🔒 Private Voice Notes', text: 'Meetings, lectures, and personal memos stay strictly on your own computer.' },
          { title: '🚗 Universal Car & Player Support', text: 'MP3 plays on every car USB deck, Android phone, Windows PC, and smart speaker.' }
        ],
        faqs: [
          { q: 'Where do M4A files come from on iPhone and Mac?', a: 'The iPhone Voice Memos app, GarageBand exports, and AAC audio files from Apple Music/iTunes all save as .m4a by default.' },
          { q: 'Are my private Voice Memos uploaded anywhere during M4A to MP3 conversion?', a: 'Never. AllConvert decodes and encodes M4A locally in your browser memory with zero server uploads.' },
          { q: 'What bitrate works best for converting M4A voice recordings to MP3?', a: '128 kbps or 192 kbps preserves crystal-clear spoken vocals while keeping files compact; use 256k–320k for music.' }
        ]
      },
      zh: {
        title: '免费在线 M4A 转 MP3 转换器 — 苹果录音转换 | AllConvert',
        metaDescription: '直接在浏览器中将 iPhone 语音备忘录 M4A 与 Apple 音频转换为通用 MP3。本地极速处理，无需上传私人录音。',
        h1: '免费在线 M4A 转 MP3 转换器',
        subtitle: '在浏览器本地将 iPhone 语音备忘录、Mac 导出的 M4A 音频瞬间转为全设备通用的 MP3',
        descriptionParagraphs: [
          'iPhone 自带的“语音备忘录”、GarageBand 以及苹果音乐库导出的音频默认采用 .m4a 格式。虽然音质不错，但在车载音响、旧款 MP3 播放器、Windows 剪辑软件和部分网页平台中常常无法直接识别。',
          'AllConvert 通过本地 WebAssembly 技术在您的浏览器内存中直接将 M4A 转码为标准 MP3，会议录音、访谈和个人备忘录全程不上传云端。'
        ],
        steps: [
          { step: 1, title: '添加 M4A 音频', text: '将 iPhone 语音备忘录或苹果 M4A 歌曲拖放到上传区域。' },
          { step: 2, title: '设置码率并转换', text: '人声录音可选 128k–192k，音乐可选 256k–320k，然后点击“转换”。' },
          { step: 3, title: '下载 MP3 文件', text: '单独保存通用的 MP3 音频，或将多段录音一键打包下载为 ZIP。' }
        ],
        features: [
          { title: '📱 适配苹果语音备忘录', text: '完美解码 iOS 录音与 Apple AAC/M4A 音频文件。' },
          { title: '🔒 保护私密会议录音', text: '所有转换均在本机浏览器内完成，绝不将个人语音上传到外部服务器。' },
          { title: '🚗 全平台通用播放', text: '生成的 MP3 可直接在车载 U 盘、安卓手机和各类剪辑软件中使用。' }
        ],
        faqs: [
          { q: 'iPhone 上的 M4A 文件通常来自哪里？', a: '苹果手机“语音备忘录”录制的音频以及 Apple 音乐/播客导出的文件默认都是 .m4a 格式。' },
          { q: '转换私人语音备忘录会上传到云端吗？', a: '绝对不会。AllConvert 完全在您设备的浏览器内存中解码与编码，文件不会离开您的设备。' },
          { q: 'M4A 语音转 MP3 建议选择多少比特率？', a: '会议和课堂录音建议选择 128 kbps 或 192 kbps，清晰且省空间；音乐则建议选择 256k–320k。' }
        ]
      },
      es: {
        title: 'Convertidor de M4A a MP3 en línea gratis — Notas de voz iPhone | AllConvert',
        metaDescription: 'Convierta notas de voz M4A de iPhone y música de Apple a MP3 directamente en su navegador. Sin subir grabaciones privadas, hasta 320 kbps.',
        h1: 'Convertidor en línea de M4A a MP3',
        subtitle: 'Transforme grabaciones M4A de iPhone y música AAC de Apple en archivos MP3 universales localmente',
        descriptionParagraphs: [
          'La app Notas de Voz del iPhone, GarageBand y las descargas de Apple utilizan la extensión .m4a. Sin embargo, muchos equipos de sonido para coche, reproductores antiguos y software de Windows no aceptan archivos M4A.',
          'AllConvert convierte sus archivos M4A a MP3 estándar directamente en su navegador mediante WebAssembly, manteniendo entrevistas, clases y notas personales 100% privadas en su dispositivo.'
        ],
        steps: [
          { step: 1, title: 'Cargue archivos M4A', text: 'Arrastre sus notas de voz de iPhone o pistas M4A a la zona de carga.' },
          { step: 2, title: 'Seleccione el bitrate', text: 'Elija 128k–192k para voz o 256k–320k para música y pulse "Convertir".' },
          { step: 3, title: 'Descargue los MP3', text: 'Guarde cada pista MP3 compatible o descargue todas juntas en un ZIP.' }
        ],
        features: [
          { title: '📱 Ideal para Notas de Voz iOS', text: 'Decodificación instantánea para grabaciones M4A de iPhone, iPad y Mac.' },
          { title: '🔒 Privacidad en sus grabaciones', text: 'Reuniones y apuntes de voz nunca salen de su navegador ni se suben a la nube.' },
          { title: '🚗 Compatible con todo reproductor', text: 'Reproduzca sus MP3 en USB de coche, Windows, Android y altavoces.' }
        ],
        faqs: [
          { q: '¿De dónde proceden los archivos M4A en el iPhone?', a: 'Son principalmente grabaciones de la aplicación Notas de Voz o exportaciones de audio de Apple.' },
          { q: '¿Es seguro convertir notas de voz privadas de M4A a MP3 aquí?', a: 'Totalmente seguro. La conversión se realiza exclusivamente en la memoria de su navegador sin subir nada.' },
          { q: '¿Qué bitrate es recomendable para notas de voz M4A?', a: 'Para voz hablada bastan 128 kbps o 192 kbps; para canciones use 256 kbps o 320 kbps.' }
        ]
      },
      de: {
        title: 'M4A in MP3 konvertieren kostenlos online — iPhone Sprachmemos | AllConvert',
        metaDescription: 'Wandeln Sie Apple M4A-Musik und iPhone-Sprachmemos direkt im Browser in MP3 um. Ohne Server-Upload, bis zu 320 kbps und ZIP-Export.',
        h1: 'Online M4A zu MP3 Konverter',
        subtitle: 'Konvertieren Sie iPhone-Sprachmemos und Apple M4A-Audiodateien lokal im Browser in universelles MP3',
        descriptionParagraphs: [
          'Die App „Sprachmemos“ auf iPhone und iPad sowie Exporte aus Apple Music oder GarageBand speichern Audio standardmäßig als .m4a. Viele Autoradios, ältere MP3-Player und Windows-Programme lehnen M4A-Dateien jedoch ab.',
          'AllConvert wandelt Ihre M4A-Aufnahmen per WebAssembly direkt im Browser in universelles MP3 um — so bleiben vertrauliche Sprachnotizen, Interviews und Mitschnitte strikt auf Ihrem Gerät.'
        ],
        steps: [
          { step: 1, title: 'M4A-Dateien laden', text: 'Ziehen Sie Ihre iPhone-Sprachmemos oder M4A-Musikdateien in das Upload-Feld.' },
          { step: 2, title: 'Bitrate wählen & konvertieren', text: 'Wählen Sie 128k–192k für Sprache oder 256k–320k für Musik und klicken Sie auf "Konvertieren".' },
          { step: 3, title: 'MP3-Dateien herunterladen', text: 'Speichern Sie einzelne MP3-Dateien oder laden Sie alle gesammelt als ZIP-Archiv herunter.' }
        ],
        features: [
          { title: '📱 Ideal für iPhone-Sprachmemos', text: 'Direkte Browser-Dekodierung für Apple M4A-Aufnahmen ohne Zusatzsoftware.' },
          { title: '🔒 Vertrauliche Sprachnotizen', text: 'Keine Übertragung privater Aufnahmen oder Meetings auf fremde Server.' },
          { title: '🚗 Überall abspielbar', text: 'Läuft reibungslos per USB-Stick im Autoradio, unter Windows und auf Android.' }
        ],
        faqs: [
          { q: 'Woher stammen M4A-Dateien auf dem iPhone?', a: 'In der Regel handelt es sich um Aufnahmen der vorinstallierten App „Sprachmemos“ oder Audioexporte aus Apple-Programmen.' },
          { q: 'Werden meine Sprachmemos auf einen Server hochgeladen?', a: 'Nein. Alle M4A-Dateien werden ausschließlich lokal im Arbeitsspeicher Ihres Browsers in MP3 kodiert.' },
          { q: 'Welche Bitrate passt für Sprachmemos im Vergleich zu Musik?', a: 'Für reine Sprache genügen 128 oder 192 kbps; für Musik empfehlen sich 256 bis 320 kbps.' }
        ]
      }
    }
  },
  'flac-to-mp3': {
    slug: 'flac-to-mp3',
    fromFormat: 'FLAC',
    toFormat: 'MP3',
    category: 'audio',
    title: 'Конвертер FLAC в MP3 онлайн | AllConvert',
    metaDescription: 'Перевод музыки Hi-Res FLAC в формат MP3. Быстро, удобно и безопасно.',
    h1: 'Конвертер FLAC в MP3 онлайн',
    subtitle: 'Адаптируйте тяжелые альбомы FLAC для любых автомагнитол и смартфонов',
    descriptionParagraphs: [
      'Формат FLAC обеспечивает безупречный звук без потерь, но не поддерживается многими автомагнитолами и встроенными плеерами. Перевод в MP3 решает эту проблему.'
    ],
    steps: [
      { step: 1, title: 'Загрузите FLAC треки', text: 'Перетащите один или сразу целый альбом FLAC файлов.' },
      { step: 2, title: 'Настройте битрейт MP3', text: 'Для музыки рекомендуем выбрать 320 kbps в настройках и запустить обработку.' },
      { step: 3, title: 'Скачайте MP3', text: 'Сохраните готовые треки или скачайте весь альбом одним ZIP-архивом.' }
    ],
    features: [
      { title: '🚗 Для машины и плеера', text: 'Запускайте треки на любых устройствах.' }
    ],
    faqs: [
      { q: 'Можно ли конвертировать сразу целый альбом FLAC?', a: 'Да, загружайте хоть 100 треков одновременно.' }
    ],
    translations: {
      en: {
        title: 'FLAC to MP3 Converter Online Free — Batch Album Export | AllConvert',
        metaDescription: 'Convert lossless Hi-Res FLAC albums to 320 kbps MP3 directly in your browser. Batch convert 100+ tracks locally with one-click ZIP export.',
        h1: 'Free Online FLAC to MP3 Converter',
        subtitle: 'Shrink heavy lossless FLAC music albums into universally compatible 320 kbps MP3 tracks right in your browser',
        descriptionParagraphs: [
          'FLAC (Free Lossless Audio Codec) preserves bit-perfect audio quality, yet single tracks often reach 30–80 MB and fail to play on many car USB stereos, iPhones, fitness watches, and basic MP3 players.',
          'AllConvert lets you drop an entire FLAC album straight into your browser, transcode every song locally via WebAssembly up to 320 kbps MP3, and save all tracks in one clean ZIP archive without uploading gigabytes of music.'
        ],
        steps: [
          { step: 1, title: 'Add FLAC music tracks', text: 'Drag and drop one song or an entire folder of FLAC album files into the converter.' },
          { step: 2, title: 'Set MP3 quality (320k)', text: 'Choose 320 kbps in settings for near-lossless listening on headphones and car audio.' },
          { step: 3, title: 'Download MP3 tracks or ZIP', text: 'Save converted MP3 songs individually or download the entire album in a single ZIP.' }
        ],
        features: [
          { title: '🚗 Car & Mobile Ready', text: 'Make lossless albums compatible with any car USB deck, iPhone, or portable player.' },
          { title: '💿 Full-Album Batch Queue', text: 'Load dozens or 100+ FLAC tracks at once and export them together as a ZIP.' },
          { title: '🎧 High-Fidelity 320 kbps', text: 'Preserves rich dynamics and crisp treble while cutting file size by 70–85%.' }
        ],
        faqs: [
          { q: 'Can I convert a whole FLAC music album to MP3 at once?', a: 'Yes! Drop all album tracks together into AllConvert, start batch conversion, and download every MP3 in a single ZIP archive.' },
          { q: 'What bitrate keeps the best audio quality from FLAC?', a: 'We recommend 320 kbps (or 256 kbps) to preserve maximum musical detail while saving up to 80% of storage space.' },
          { q: 'Why do I not have to wait for slow uploads with big FLAC files?', a: 'Because encoding happens directly inside your browser via WebAssembly — zero gigabytes sent over the internet.' }
        ]
      },
      zh: {
        title: '免费在线 FLAC 转 MP3 转换器 — 整张专辑批量转码 | AllConvert',
        metaDescription: '直接在浏览器中将无损 Hi-Res FLAC 音乐转换为 320 kbps MP3。支持上百首整张专辑批量本地转码与 ZIP 打包下载，无需上传。',
        h1: '免费在线 FLAC 转 MP3 转换器',
        subtitle: '在浏览器本地将庞大无损 FLAC 专辑转换为车载音响与手机全兼容的 320 kbps MP3',
        descriptionParagraphs: [
          'FLAC 无损音频拥有发烧级音质，但单首体积常常达到 30–80 MB，不仅十分占用手机空间，还经常无法在老款车载 U 盘音响、运动手表或部分移动播放器上识别。',
          'AllConvert 支持直接把整张 FLAC 专辑拖入浏览器，利用本地 WebAssembly 引擎高效转码为最高 320 kbps 的 MP3 并一键打包为 ZIP，无需将数 GB 音乐上传到服务器。'
        ],
        steps: [
          { step: 1, title: '添加 FLAC 音轨', text: '将单首歌曲或整张 FLAC 专辑文件批量拖放到上传区域。' },
          { step: 2, title: '选择 320k 码率', text: '建议在设置中挑选 320 kbps 高保真码率以尽可能保留无损细节，点击“转换”。' },
          { step: 3, title: '下载 MP3 或 ZIP 专辑包', text: '单独保存 MP3 歌曲，或一键下载整张专辑的 ZIP 压缩包。' }
        ],
        features: [
          { title: '🚗 车载与随身听兼容', text: '轻松解决车载 U 盘音响、苹果设备与便携播放器不支持 FLAC 的问题。' },
          { title: '💿 整张专辑批量转换', text: '支持一次性队列处理几十甚至上百首无损歌曲，省时省力。' },
          { title: '🎧 320 kbps 高品质压缩', text: '文件体积缩减 70%–85% 的同时依然保留细腻动态与饱满声场。' }
        ],
        faqs: [
          { q: '可以一次性将整张 FLAC 专辑批量转成 MP3 吗？', a: '可以！只需将专辑内所有 FLAC 曲目一起拖入转换器，全部处理完后可一键打包导出为 ZIP。' },
          { q: 'FLAC 转 MP3 选什么比特率听感最好？', a: '音乐发烧友建议选择 320 kbps（或 256 kbps），能在缩小 70%–80% 体积的同时保留绝佳听感。' },
          { q: '为什么几百 MB 的 FLAC 曲库不用等待上传？', a: 'AllConvert 基于浏览器本地 WebAssembly 技术在您本机内存直接完成转码，全程零网络上传。' }
        ]
      },
      es: {
        title: 'Convertidor de FLAC a MP3 en línea gratis — Álbumes por lotes | AllConvert',
        metaDescription: 'Convierta álbumes FLAC sin pérdida a MP3 de 320 kbps directamente en su navegador. Conversión por lotes de decenas de pistas y descarga en ZIP.',
        h1: 'Convertidor en línea de FLAC a MP3',
        subtitle: 'Adapte pesados álbumes de audio sin pérdida FLAC a MP3 de 320 kbps compatibles con cualquier coche o móvil',
        descriptionParagraphs: [
          'El formato FLAC ofrece audio sin pérdida con calidad de archivo maestro, pero cada canción puede superar los 40–70 MB y muchas radios de coche USB, iPhones y reproductores básicos no lo admiten.',
          'AllConvert permite cargar un álbum FLAC completo en el navegador, codificar cada pista localmente hasta 320 kbps mediante WebAssembly y descargar todo en un solo ZIP sin subir gigabytes de música.'
        ],
        steps: [
          { step: 1, title: 'Añada sus pistas FLAC', text: 'Arrastre una canción o todo un álbum FLAC a la zona de carga.' },
          { step: 2, title: 'Configure 320 kbps', text: 'Elija 320 kbps en ajustes para máxima fidelidad musical y pulse "Convertir".' },
          { step: 3, title: 'Descargue los MP3 o ZIP', text: 'Guarde cada pista MP3 por separado o descargue el álbum completo en un archivo ZIP.' }
        ],
        features: [
          { title: '🚗 Listo para coche y móvil', text: 'Reproduzca su música en cualquier estéreo USB, smartphone o reloj inteligente.' },
          { title: '💿 Álbumes completos en lote', text: 'Convierta decenas o más de 100 pistas FLAC juntas en una sola sesión.' },
          { title: '🎧 Alta fidelidad a 320 kbps', text: 'Reduce el peso entre un 70% y 85% conservando una gran riqueza sonora.' }
        ],
        faqs: [
          { q: '¿Puedo convertir un álbum FLAC completo a MP3 de una vez?', a: 'Sí, arrastre todas las canciones del álbum juntas, convierta el lote y descargue todos los MP3 en un único ZIP.' },
          { q: '¿Qué bitrate conserva mejor la calidad de un FLAC?', a: 'Recomendamos 320 kbps (o 256 kbps) para disfrutar de casi toda la riqueza musical reduciendo hasta un 80% el tamaño.' },
          { q: '¿Por qué no tengo que esperar subidas lentas con archivos FLAC pesados?', a: 'Porque toda la transcodificación ocurre localmente en la memoria de su navegador mediante WebAssembly.' }
        ]
      },
      de: {
        title: 'FLAC in MP3 konvertieren kostenlos online — Ganze Alben | AllConvert',
        metaDescription: 'Wandeln Sie verlustfreie Hi-Res-FLAC-Alben direkt im Browser in 320 kbps MP3 um. Stapelverarbeitung für 100+ Titel inklusive ZIP-Download.',
        h1: 'Online FLAC zu MP3 Konverter',
        subtitle: 'Machen Sie große verlustfreie FLAC-Musikalben lokal im Browser bereit für Autoradio, Smartphone und Player',
        descriptionParagraphs: [
          'FLAC liefert verlustfreien Studioklang, belegt aber schnell 30–80 MB pro Titel und wird von vielen älteren Autoradios per USB, Fitness-Uhren oder Standard-Playern nicht unterstützt.',
          'AllConvert verarbeitet komplette FLAC-Alben direkt im Browser über WebAssembly bis zu 320 kbps als MP3 und packt das Ergebnis bequem in ein ZIP-Archiv — ganz ohne langsamen Upload von Musikbibliotheken.'
        ],
        steps: [
          { step: 1, title: 'FLAC-Titel hinzufügen', text: 'Ziehen Sie einzelne Songs oder ein komplettes FLAC-Album in den Konverter.' },
          { step: 2, title: '320 kbps einstellen', text: 'Wählen Sie 320 kbps für maximale Klangtreue und starten Sie die lokale Konvertierung.' },
          { step: 3, title: 'MP3s oder ZIP herunterladen', text: 'Laden Sie fertige MP3-Titel einzeln oder das ganze Album als ZIP-Archiv herunter.' }
        ],
        features: [
          { title: '🚗 Für Auto & unterwegs', text: 'Abspielbar auf jedem Autoradio-USB-Port, Smartphone und tragbaren Player.' },
          { title: '💿 Stapelverarbeitung für Alben', text: 'Konvertieren Sie Dutzende oder über 100 FLAC-Dateien in einem Durchgang.' },
          { title: '🎧 Brillante 320 kbps', text: 'Spart 70–85% Speicherplatz bei nahezu unveränderter Klangdynamik.' }
        ],
        faqs: [
          { q: 'Kann ich ein ganzes FLAC-Album auf einmal in MP3 umwandeln?', a: 'Ja! Ziehen Sie alle Albumtitel gemeinsam hinein, starten Sie die Konvertierung und laden Sie alles bequem als ein ZIP herunter.' },
          { q: 'Welche Bitrate bewahrt die beste Qualität aus FLAC?', a: 'Für Musik empfehlen wir 320 kbps oder 256 kbps — so bleiben Details erhalten, während der Speicherbedarf um bis zu 80% sinkt.' },
          { q: 'Müssen meine großen FLAC-Dateien hochgeladen werden?', a: 'Nein. Die Kodierung läuft lokal über WebAssembly im Arbeitsspeicher Ihres Browsers.' }
        ]
      }
    }
  },
  'ogg-to-mp3': {
    slug: 'ogg-to-mp3',
    fromFormat: 'OGG',
    toFormat: 'MP3',
    category: 'audio',
    title: 'Конвертер OGG в MP3 онлайн | AllConvert',
    metaDescription: 'Преобразование голосовых сообщений и треков OGG в формат MP3.',
    h1: 'Конвертер OGG в MP3 онлайн',
    subtitle: 'Перевод голосовых сообщений из мессенджеров OGG Vorbis в MP3',
    descriptionParagraphs: [
      'Файлы OGG часто используются в мессенджерах для голосовых сообщений. Конвертируйте их в MP3 для сохранения и редактирования.'
    ],
    steps: [
      { step: 1, title: 'Загрузите OGG', text: 'Выберите голосовой или музыкальный файл OGG с устройства.' },
      { step: 2, title: 'Запустите конвертацию', text: 'Выберите битрейт (128–192 kbps для речи, 320 kbps для музыки) и нажмите «Конвертировать».' },
      { step: 3, title: 'Скачайте MP3', text: 'Сохраните запись в универсальном формате MP3.' }
    ],
    features: [
      { title: '🎙️ Голосовые сообщения', text: 'Отличная разборчивость речи.' }
    ],
    faqs: [
      { q: 'Работает ли это с голосовыми из Telegram?', a: 'Да, скачайте файл OGG из мессенджера и перетащите в наш конвертер.' }
    ],
    translations: {
      en: {
        title: 'OGG to MP3 Converter Online Free — Telegram Voice Messages | AllConvert',
        metaDescription: 'Convert Telegram, WhatsApp, and Discord OGG Vorbis / Opus voice messages and audio files to MP3 directly in your browser. 100% private with zero uploads.',
        h1: 'Free Online OGG to MP3 Converter',
        subtitle: 'Convert messenger voice messages, game audio, and OGG Vorbis tracks into universally compatible MP3 locally',
        descriptionParagraphs: [
          'Messenger voice notes from Telegram, WhatsApp exports, and many game soundtracks use the .ogg container (Vorbis or Opus). However, Apple iOS Files, Windows Media Player, car USB stereos, and many transcription tools fail to play .ogg smoothly.',
          'AllConvert converts OGG voice messages and music files directly inside your browser via WebAssembly — keeping private chats and personal voice recordings strictly on your own device.'
        ],
        steps: [
          { step: 1, title: 'Upload OGG audio files', text: 'Drag and drop one or multiple .ogg voice messages or audio tracks into the drop zone.' },
          { step: 2, title: 'Pick bitrate & convert', text: 'Select 128k–192k for clear voice playback or 320k for music, then click "Convert".' },
          { step: 3, title: 'Download universal MP3', text: 'Save each MP3 recording individually or export multiple voice notes together as a ZIP.' }
        ],
        features: [
          { title: '🎙️ Telegram & Messenger Voice', text: 'Instant support for exported OGG Vorbis and Opus voice notes.' },
          { title: '🔒 Zero Chat Privacy Risk', text: 'Personal voice messages are processed offline-capable in browser RAM — never uploaded.' },
          { title: '⚡ Batch Voice Conversion', text: 'Convert dozens of saved voice notes to MP3 at once and download one ZIP.' }
        ],
        faqs: [
          { q: 'Does this work with voice messages downloaded from Telegram or WhatsApp?', a: 'Yes! Save the .ogg file from Telegram or WhatsApp and drop it into AllConvert to get a standard MP3 playable on any phone or PC.' },
          { q: 'Are my private messenger voice notes uploaded to a server?', a: 'Never. AllConvert decodes OGG locally inside your browser using FFmpeg.wasm, so personal audio never leaves your device.' },
          { q: 'What bitrate is best for OGG voice notes?', a: '128 kbps or 192 kbps preserves crisp speech clarity with tiny file size; choose 256k–320k if converting OGG music tracks.' }
        ]
      },
      zh: {
        title: '免费在线 OGG 转 MP3 转换器 — 语音消息与音频转换 | AllConvert',
        metaDescription: '直接在浏览器中将 Telegram、Discord 导出的 OGG 语音消息与 OGG Vorbis 音频转换为通用 MP3。纯本地处理，绝不上传私人聊天语音。',
        h1: '免费在线 OGG 转 MP3 转换器',
        subtitle: '在浏览器本地将社交软件 OGG 语音消息与游戏音效转换为全设备兼容的 MP3',
        descriptionParagraphs: [
          'Telegram 导出的语音消息、Discord 录音以及部分游戏音效常使用 .ogg 格式（Vorbis 或 Opus 编码）。但苹果手机、车载音响及许多办公与剪辑软件都无法直接播放 OGG。',
          'AllConvert 通过本地 WebAssembly 直接将 OGG 语音与音乐转码为通用 MP3。私人聊天语音和会议记录全程不上传至任何外部服务器，安全又快速。'
        ],
        steps: [
          { step: 1, title: '添加 OGG 文件', text: '将一条或多条 OGG 语音消息或音频文件拖入转换区。' },
          { step: 2, title: '选择码率并转换', text: '人声建议 128k–192k，音乐可选 320k，然后点击“转换”。' },
          { step: 3, title: '保存 MP3 音频', text: '下载通用的 MP3 文件，或一键将多条语音打包为 ZIP。' }
        ],
        features: [
          { title: '🎙️ 适配 Telegram 语音', text: '直接兼容社交软件保存的 OGG Vorbis 与 Opus 语音包。' },
          { title: '🔒 守护聊天隐私', text: '私密语音消息仅在本地浏览器内存中解码，绝不上传云端。' },
          { title: '⚡ 批量语音转码', text: '同时转换几十条语音消息并一键打包下载。' }
        ],
        faqs: [
          { q: '支持转换从 Telegram 或 Discord 下载的 OGG 语音消息吗？', a: '完全支持！把保存的 .ogg 语音文件直接拖入 AllConvert，即可秒转为任何手机和电脑都能播放的 MP3。' },
          { q: '转换私人聊天语音会泄露隐私吗？', a: '不会。AllConvert 通过本地 FFmpeg.wasm 在您的设备内存完成转换，文件不经过任何服务器。' },
          { q: 'OGG 语音消息转 MP3 用多少比特率合适？', a: '语音对话选择 128 kbps 或 192 kbps 即可清晰还原人声且体积小巧；如果是音乐文件可选择 320 kbps。' }
        ]
      },
      es: {
        title: 'Convertidor de OGG a MP3 en línea gratis — Audios de Telegram | AllConvert',
        metaDescription: 'Convierta notas de voz OGG de Telegram, WhatsApp y pistas Vorbis/Opus a MP3 directamente en su navegador. Sin subir mensajes privados.',
        h1: 'Convertidor en línea de OGG a MP3',
        subtitle: 'Transforme notas de voz de mensajería y pistas OGG Vorbis en archivos MP3 compatibles localmente',
        descriptionParagraphs: [
          'Las notas de voz exportadas de Telegram, chats de juegos y muchas webs utilizan el formato .ogg (Vorbis u Opus), que no suele reproducirse de forma nativa en iPhone, radios de coche ni editores tradicionales.',
          'AllConvert convierte sus archivos OGG a MP3 estándar directamente en la RAM de su navegador con WebAssembly, garantizando que sus mensajes de voz privados nunca salgan de su equipo.'
        ],
        steps: [
          { step: 1, title: 'Añada archivos OGG', text: 'Arrastre una o varias notas de voz o pistas OGG al área de carga.' },
          { step: 2, title: 'Elija bitrate y convierta', text: 'Use 128k–192k para voz clara o 320k para música y pulse "Convertir".' },
          { step: 3, title: 'Descargue los MP3', text: 'Guarde cada audio MP3 compatible o descárguelos todos en un ZIP.' }
        ],
        features: [
          { title: '🎙️ Notas de voz Telegram/WhatsApp', text: 'Soporte directo para flujos OGG Vorbis y Opus.' },
          { title: '🔒 Mensajes 100% privados', text: 'Sus conversaciones y audios personales jamás se suben a servidores.' },
          { title: '⚡ Conversión por lotes', text: 'Convierta decenas de notas de voz a MP3 en una sola tanda.' }
        ],
        faqs: [
          { q: '¿Funciona con notas de voz descargadas de Telegram?', a: 'Sí, guarde el archivo .ogg desde el chat y arrástrelo a AllConvert para obtener un MP3 universal.' },
          { q: '¿Se suben mis audios privados a algún servidor?', a: 'Nunca. Todo se decodifica localmente en su dispositivo con FFmpeg.wasm.' },
          { q: '¿Qué bitrate es mejor para mensajes de voz OGG?', a: '128k o 192k mantiene la voz nítida con muy poco peso; para música use 256k–320k.' }
        ]
      },
      de: {
        title: 'OGG in MP3 konvertieren kostenlos online — Telegram Sprachnachrichten | AllConvert',
        metaDescription: 'Wandeln Sie Telegram- und Messenger-Sprachnachrichten (OGG Vorbis/Opus) direkt im Browser in MP3 um. 100% lokal ohne Cloud-Upload.',
        h1: 'Online OGG zu MP3 Konverter',
        subtitle: 'Konvertieren Sie Messenger-Sprachnachrichten und OGG-Audiodateien lokal im Browser in MP3',
        descriptionParagraphs: [
          'Sprachnachrichten aus Telegram oder WhatsApp-Exporten sowie Game-Audio liegen häufig im .ogg-Format (Vorbis oder Opus) vor, das von iPhones, Autoradios und vielen Programmen nicht nativ abgespielt wird.',
          'AllConvert kodiert OGG-Dateien direkt im Arbeitsspeicher Ihres Browsers via WebAssembly in universelles MP3 — Ihre privaten Sprachnachrichten verlassen niemals Ihr Gerät.'
        ],
        steps: [
          { step: 1, title: 'OGG-Dateien laden', text: 'Ziehen Sie eine oder mehrere OGG-Sprachnachrichten oder Songs hinein.' },
          { step: 2, title: 'Bitrate festlegen', text: 'Wählen Sie 128k–192k für klare Sprache oder 320k für Musik und klicken Sie auf "Konvertieren".' },
          { step: 3, title: 'MP3 herunterladen', text: 'Speichern Sie einzelne MP3-Dateien oder laden Sie alle gesammelt als ZIP herunter.' }
        ],
        features: [
          { title: '🎙️ Ideal für Telegram-Sprachnotizen', text: 'Volle Unterstützung für OGG Vorbis und Opus aus Messengern.' },
          { title: '🔒 Keine Cloud-Übertragung', text: 'Vertrauliche Sprachnachrichten bleiben strikt lokal im Browser.' },
          { title: '⚡ Stapelverarbeitung', text: 'Dutzende OGG-Dateien auf einmal in MP3 umwandeln.' }
        ],
        faqs: [
          { q: 'Funktioniert der Konverter mit Telegram-Sprachnachrichten?', a: 'Ja! Speichern Sie die .ogg-Datei aus dem Messenger und ziehen Sie sie einfach in AllConvert.' },
          { q: 'Werden meine privaten Sprachnachrichten hochgeladen?', a: 'Nein. Die gesamte Umwandlung erfolgt lokal auf Ihrem Gerät über FFmpeg.wasm.' },
          { q: 'Welche Bitrate passt für OGG-Sprachnachrichten?', a: '128 oder 192 kbps liefern sehr klare Sprache bei kleiner Dateigröße; für Musik wählen Sie 256–320 kbps.' }
        ]
      }
    }
  },
  'aac-to-mp3': {
    slug: 'aac-to-mp3',
    fromFormat: 'AAC',
    toFormat: 'MP3',
    category: 'audio',
    title: 'Конвертер AAC в MP3 онлайн | AllConvert',
    metaDescription: 'Преобразуйте AAC треки в формат MP3 прямо в браузере.',
    h1: 'Конвертер AAC в MP3 онлайн',
    subtitle: 'Перевод аудиофайлов AAC в популярный MP3',
    descriptionParagraphs: [
      'AAC — распространенный кодек, но формат MP3 остается самым популярным для обмена файлами.'
    ],
    steps: [
      { step: 1, title: 'Загрузите AAC', text: 'Добавьте один или несколько аудиофайлов AAC в очередь.' },
      { step: 2, title: 'Настройте качество', text: 'Укажите желаемый битрейт MP3 и запустите перекодирование в браузере.' },
      { step: 3, title: 'Скачайте MP3', text: 'Сохраните готовые аудиодорожки MP3 на ваше устройство.' }
    ],
    features: [
      { title: '⚡ Мгновенно', text: 'Обработка без очереди.' }
    ],
    faqs: [
      { q: 'Нужна ли регистрация?', a: 'Нет, конвертер полностью бесплатен.' }
    ],
    translations: {
      en: {
        title: 'AAC to MP3 Converter Online Free — Browser Audio Tool | AllConvert',
        metaDescription: 'Convert raw AAC audio tracks and broadcasts to universally playable MP3 right in your browser. Zero uploads, zero signup, and up to 320 kbps quality.',
        h1: 'Free Online AAC to MP3 Converter',
        subtitle: 'Turn raw AAC audio streams and tracks into classic, universally supported MP3 files locally',
        descriptionParagraphs: [
          'Advanced Audio Coding (AAC) delivers crisp sound for streaming broadcasts, mobile recorders, and digital radio, yet raw .aac files often fail to open on older car USB decks, legacy MP3 players, and certain audio editors.',
          'AllConvert transcodes AAC tracks into standard MP3 directly inside your browser via WebAssembly — with no registration, no upload queues, and selectable bitrates up to 320 kbps.'
        ],
        steps: [
          { step: 1, title: 'Add AAC audio files', text: 'Drag and drop one or multiple .aac audio files into the converter queue.' },
          { step: 2, title: 'Choose MP3 quality', text: 'Select your preferred bitrate (up to 320 kbps) in settings and click "Convert".' },
          { step: 3, title: 'Download MP3 files', text: 'Save individual MP3 tracks or export the entire batch in a single ZIP archive.' }
        ],
        features: [
          { title: '⚡ Instant Browser Transcode', text: 'No server queues, accounts, or waiting for file uploads.' },
          { title: '🚗 Universal Hardware Support', text: 'MP3 plays smoothly on any car stereo, older MP3 player, Windows PC, or phone.' },
          { title: '🔒 100% Client-Side Privacy', text: 'All AAC decoding and MP3 encoding runs strictly in your browser memory.' }
        ],
        faqs: [
          { q: 'Do I need an account or software install to convert AAC to MP3?', a: 'No registration or install is required — AllConvert runs completely free right inside your web browser.' },
          { q: 'Why convert AAC to MP3 if both are compressed audio formats?', a: 'While AAC is efficient, MP3 remains the single most widely supported format across older car USB players, DJ decks, hardware recorders, and legacy software.' },
          { q: 'What MP3 bitrate preserves quality from AAC?', a: 'Choose 192k, 256k, or 320k to avoid audible compression loss during re-encoding.' }
        ]
      },
      zh: {
        title: '免费在线 AAC 转 MP3 转换器 — 无需注册即时转换 | AllConvert',
        metaDescription: '直接在浏览器中将 AAC 音频流与歌曲转换为通用的 MP3 格式。无需登录注册，支持最高 320 kbps 比特率与批量 ZIP 下载。',
        h1: '免费在线 AAC 转 MP3 转换器',
        subtitle: '在浏览器本地将 AAC 音频快速转码为所有播放器与车载设备都兼容的标准 MP3',
        descriptionParagraphs: [
          'AAC 编码常用于流媒体广播、手机录音以及苹果生态，但原始 .aac 文件在老款车载音响、传统 MP3 随身听以及部分音频编辑软件中经常无法直接识别。',
          'AllConvert 通过浏览器内置 WebAssembly 引擎直接将 AAC 转为通用 MP3，免注册、免排队、免上传，最高支持 320 kbps 音质输出。'
        ],
        steps: [
          { step: 1, title: '添加 AAC 音频', text: '将一个或多个 .aac 音频文件拖入转换队列。' },
          { step: 2, title: '设置 MP3 码率', text: '在设置中挑选所需比特率（最高 320 kbps），点击“转换”。' },
          { step: 3, title: '下载 MP3 文件', text: '保存转换好的 MP3 歌曲，或一键打包下载全部文件的 ZIP。' }
        ],
        features: [
          { title: '⚡ 免排队即时转换', text: '打开网页即可本地转码，无需注册账号或等待上传。' },
          { title: '🚗 全面硬件兼容', text: '确保音频可在车载 U 盘、老式播放器、Windows 与各类剪辑软件顺畅播放。' },
          { title: '🔒 100% 本地隐私', text: '音频数据只在您本机浏览器内存中处理，绝不发送到云端。' }
        ],
        faqs: [
          { q: '使用 AAC 转 MP3 需要注册账号或付费吗？', a: '完全不需要，AllConvert 免费开放且无需登录注册即可直接在浏览器中转换。' },
          { q: '既然 AAC 也是主流音频，为什么还要转成 MP3？', a: 'MP3 拥有最广泛的硬件兼容性，老式车载音响、便携随身听、部分广播设备及桌面软件往往只识别 MP3。' },
          { q: 'AAC 转 MP3 选择多少比特率比较稳妥？', a: '建议选择 192 kbps、256 kbps 或 320 kbps，以尽可能减少二次有损编码带来的音质损失。' }
        ]
      },
      es: {
        title: 'Convertidor de AAC a MP3 en línea gratis — Rápido y sin registro | AllConvert',
        metaDescription: 'Convierta pistas y grabaciones AAC a MP3 universal directamente en su navegador. Sin registro, sin subir archivos y hasta 320 kbps.',
        h1: 'Convertidor en línea de AAC a MP3',
        subtitle: 'Transforme pistas de audio AAC en archivos MP3 compatibles con cualquier dispositivo de forma local',
        descriptionParagraphs: [
          'El códec AAC ofrece gran calidad en retransmisiones y grabadoras digitales, pero los archivos .aac sin contenedor suelen fallar en estéreos de coche antiguos, reproductores USB y editores clásicos.',
          'AllConvert convierte sus archivos AAC a MP3 estándar directamente en su navegador mediante WebAssembly — sin registros ni colas en servidor y con bitrates de hasta 320 kbps.'
        ],
        steps: [
          { step: 1, title: 'Añada archivos AAC', text: 'Arrastre una o varias pistas .aac a la cola de conversión.' },
          { step: 2, title: 'Elija el bitrate MP3', text: 'Seleccione hasta 320 kbps en ajustes y pulse "Convertir".' },
          { step: 3, title: 'Descargue sus MP3', text: 'Guarde cada pista MP3 por separado o todas juntas en un archivo ZIP.' }
        ],
        features: [
          { title: '⚡ Conversión al instante', text: 'Sin cuentas de usuario, sin colas de servidor ni subidas lentas.' },
          { title: '🚗 Máxima compatibilidad', text: 'Funciona en cualquier radio USB de coche, ordenador, teléfono o reproductor.' },
          { title: '🔒 Privacidad local 100%', text: 'La decodificación AAC y codificación MP3 se ejecutan en su navegador.' }
        ],
        faqs: [
          { q: '¿Necesito registrarme para convertir AAC a MP3?', a: 'No, AllConvert es totalmente gratuito y funciona sin cuentas ni descargas en su navegador.' },
          { q: '¿Por qué pasar de AAC a MP3?', a: 'MP3 sigue siendo el estándar universal compatible con prácticamente todos los reproductores de coche, equipos de sonido y editores antiguos.' },
          { q: '¿Qué bitrate MP3 evita perder calidad desde AAC?', a: 'Recomendamos 192k, 256k o 320k para conservar la máxima fidelidad al recodificar.' }
        ]
      },
      de: {
        title: 'AAC in MP3 konvertieren kostenlos online — Ohne Anmeldung | AllConvert',
        metaDescription: 'Wandeln Sie AAC-Audiodateien direkt im Browser in universelles MP3 um. Ohne Registrierung, ohne Server-Upload und bis zu 320 kbps.',
        h1: 'Online AAC zu MP3 Konverter',
        subtitle: 'Konvertieren Sie AAC-Audiostreams und Tracks lokal im Browser in überall abspielbares MP3',
        descriptionParagraphs: [
          'AAC liefert im Streaming und auf mobilen Geräten gute Qualität, doch rohe .aac-Dateien werden von vielen älteren Autoradios, USB-Playern und Audioprogrammen nicht direkt erkannt.',
          'AllConvert kodiert AAC-Dateien per WebAssembly direkt in Ihrem Browser in klassisches MP3 — ohne Registrierung, ohne Upload-Wartezeit und mit bis zu 320 kbps Bitrate.'
        ],
        steps: [
          { step: 1, title: 'AAC-Dateien hinzufügen', text: 'Ziehen Sie eine oder mehrere .aac-Dateien in die Warteschlange.' },
          { step: 2, title: 'MP3-Bitrate wählen', text: 'Stellen Sie bis zu 320 kbps ein und klicken Sie auf "Konvertieren".' },
          { step: 3, title: 'MP3 herunterladen', text: 'Speichern Sie einzelne MP3-Dateien oder das gesamte Paket als ZIP-Archiv.' }
        ],
        features: [
          { title: '⚡ Sofort ohne Warteschlange', text: 'Läuft direkt im Browser ohne Account, Installation oder Upload.' },
          { title: '🚗 Universelle Hardware-Treue', text: 'MP3 funktioniert auf jedem Autoradio, älteren MP3-Player und PC.' },
          { title: '🔒 100% lokaler Datenschutz', text: 'Alle Audiodaten bleiben im Arbeitsspeicher Ihres eigenen Geräts.' }
        ],
        faqs: [
          { q: 'Ist für AAC zu MP3 eine Registrierung erforderlich?', a: 'Nein, AllConvert ist völlig kostenlos und funktioniert ohne Anmeldung direkt im Browser.' },
          { q: 'Warum AAC in MP3 umwandeln?', a: 'MP3 bleibt das universellste Audioformat für ältere Autoradios, Hardware-Player und Software ohne AAC-Unterstützung.' },
          { q: 'Welche MP3-Bitrate verhindert hörbare Verluste aus AAC?', a: 'Mit 192, 256 oder 320 kbps bleibt das Klangbild bei der Umkodierung sehr sauber.' }
        ]
      }
    }
  },
  'avif-to-jpg': {
    slug: 'avif-to-jpg',
    fromFormat: 'AVIF',
    toFormat: 'JPG',
    category: 'image',
    title: 'Конвертер AVIF в JPG онлайн бесплатно без потери качества | AllConvert',
    metaDescription: 'Бесплатный онлайн конвертер AVIF в JPG в браузере. Мгновенно преобразуйте файлы AVIF в универсальный JPG без отправки на сервер, с сохранением резкости и цветов.',
    h1: 'Бесплатный онлайн конвертер AVIF в JPG',
    subtitle: 'Мгновенное преобразование современных изображений AVIF в универсальный формат JPG прямо в браузере. Без потери качества, без ожидания загрузки на сервер и с полной конфиденциальностью ваших фотографий.',
    descriptionParagraphs: [
      'Формат AVIF (AV1 Image File Format) обеспечивает великолепную степень сжатия для веб-сайтов, однако за пределами современных браузеров он создает множество трудностей. Устаревшие операционные системы Windows и macOS, офисные пакеты, популярные графические редакторы (включая Photoshop, Figma, CorelDRAW), а также формы загрузки на маркетплейсах (Wildberries, Ozon, Avito) и в соцсетях часто отказываются открывать или принимать файлы с расширением .avif.',
      'Конвертация AVIF в JPG решает проблему несовместимости раз и навсегда. Наш онлайн-сервис AllConvert декодирует снимки локально на вашем компьютере или смартфоне с помощью технологий WebAssembly, сохраняя исходную четкость, контрастность и детализацию изображения без отправки исходников на сторонние серверы.'
    ],
    steps: [
      { step: 1, title: 'Выберите или перетащите файлы AVIF', text: 'Добавьте один или сразу несколько снимков в формате AVIF в поле загрузки.' },
      { step: 2, title: 'Настройте качество сжатия (опционально)', text: 'По умолчанию установлено максимальное качество 100%. При необходимости откройте настройки и отрегулируйте ползунок качества JPEG (от 50% до 100%) для контроля итогового размера.' },
      { step: 3, title: 'Мгновенно скачайте готовые JPG', text: 'Сохраните полученные файлы по отдельности или загрузите все изображения единым ZIP-архивом за один клик.' }
    ],
    features: [
      { title: '🔒 100% Конфиденциальность', text: 'Файлы обрабатываются в оперативной памяти вашего браузера и не загружаются в сеть.' },
      { title: '⚡ Пакетная обработка', text: 'Конвертируйте десятки изображений AVIF одновременно без ограничений на объем.' },
      { title: '🎯 Сохранение резкости и цветов', text: 'Точная передача цветовых профилей sRGB и глубоких полутонов без артефактов.' }
    ],
    faqs: [
      {
        q: 'Почему Photoshop и стандартные просмотрщики фото не открывают файлы AVIF?',
        a: 'Формат AVIF основан на видеокодеке нового поколения AV1. Большинство настольных программ и редакторов, выпущенных до 2022 года, не содержат встроенного декодера для этого стандарта. Преобразование в JPG делает изображение совместимым с абсолютно любой программой, операционной системой и мобильным устройством.'
      },
      {
        q: 'Почему размер готового JPG может оказаться больше исходного AVIF?',
        a: 'AVIF использует сверхэффективные алгоритмы сжатия данных, превосходящие классический JPEG на 40–60% по компактности при том же визуальном качестве. При распаковке AVIF и последующем сохранении в формат JPG файл восстанавливает стандартную структуру JPEG-сжатия, из-за чего его размер в байтах закономерно увеличивается для сохранения четкости.'
      },
      {
        q: 'Что происходит с прозрачным фоном при конвертации AVIF в JPG?',
        a: 'Спецификация формата JPG не поддерживает альфа-канал (прозрачность). При конвертации полупрозрачные и прозрачные участки автоматически заполняются нейтральным белым фоном. Если вам необходимо сохранить прозрачность, выберите формат PNG или WebP.'
      },
      {
        q: 'Безопасно ли конвертировать личные и служебные изображения?',
        a: 'Да, полностью безопасно. AllConvert работает на базе клиентских технологий WebAssembly — обработка каждого пикселя происходит исключительно в ОЗУ вашего устройства. Мы не передаем, не просматриваем и не сохраняем ваши файлы на серверах.'
      }
    ],
    translations: {
      en: {
        title: 'Free Online AVIF to JPG Converter without Quality Loss | AllConvert',
        metaDescription: 'Convert AVIF to JPG online in your browser. Fast, 100% private, and loss-free AVIF image conversion without uploading files to external servers.',
        h1: 'Free Online AVIF to JPG Converter',
        subtitle: 'Instantly convert modern AVIF images into universally supported JPG format directly in your browser. Zero quality loss, no server uploads, and complete privacy for your photos.',
        descriptionParagraphs: [
          'The AVIF (AV1 Image File Format) provides superior compression efficiency for websites, but creates compatibility issues outside modern browsers. Legacy Windows and macOS systems, office suites, popular image editors (including Photoshop, Figma, CorelDRAW), and marketplace upload forms often fail to open .avif files.',
          'Converting AVIF to JPG solves compatibility permanently. AllConvert decodes your images locally on your device via WebAssembly, preserving original sharpness, color fidelity, and contrast without uploading raw files to external servers.'
        ],
        steps: [
          { step: 1, title: 'Select or drop AVIF files', text: 'Add one or multiple AVIF images into the upload area.' },
          { step: 2, title: 'Configure compression quality (optional)', text: 'By default, images convert at 100% maximum quality. Adjust the JPEG quality slider (50% to 100%) in settings if you need smaller file size.' },
          { step: 3, title: 'Instantly download JPG', text: 'Save converted images individually or download all photos in a single ZIP archive.' }
        ],
        features: [
          { title: '🔒 100% In-Browser Privacy', text: 'Processing is executed locally inside your browser memory. Your files never leave your device.' },
          { title: '⚡ Fast Batch Processing', text: 'Convert dozens of files at once without limits and download them in a single ZIP archive.' },
          { title: '🎯 High Quality Output', text: 'Preserves maximum detail, sharpness, and sRGB color profiles without compression artifacts.' }
        ],
        faqs: [
          {
            q: 'Why can\'t Photoshop or standard photo viewers open AVIF files?',
            a: 'AVIF is built on the modern AV1 video codec. Most desktop software and image editors released prior to 2022 do not include a native decoder for this format. Converting to JPG ensures universal compatibility across all operating systems, apps, and devices.'
          },
          {
            q: 'Why is the resulting JPG file larger than the original AVIF?',
            a: 'AVIF uses highly advanced next-gen compression, making it 40–60% smaller than legacy JPEG at identical visual quality. When converting to standard JPG, the image is re-encoded into traditional JPEG blocks, which naturally requires more bytes to preserve clarity.'
          },
          {
            q: 'What happens to transparency (alpha channel) during AVIF to JPG conversion?',
            a: 'The JPG format specification does not support alpha-channel transparency. Any transparent or translucent pixels are automatically filled with a clean white background. To preserve transparency, convert your AVIF to PNG or WebP instead.'
          },
          {
            q: 'Is it safe to convert private and sensitive images on AllConvert?',
            a: 'Yes, 100% secure. AllConvert operates entirely in your device\'s local memory (RAM) via WebAssembly. Your photos and graphics are never sent across the network or stored on any server.'
          }
        ]
      },
      zh: {
        title: '免费在线 AVIF 转 JPG 转换器 — 无损画质 | AllConvert',
        metaDescription: '在浏览器中直接将 AVIF 转换为 JPG 图像。无需上传服务器，100% 本地隐私保护，保留高清细节与鲜艳色彩。',
        h1: '免费在线 AVIF 转 JPG 转换器',
        subtitle: '在浏览器中直接将现代 AVIF 图像瞬间转换为通用的 JPG 格式。无质量损失，无需上传到云端服务器，全面保护照片隐私。',
        descriptionParagraphs: [
          'AVIF（AV1 图像文件格式）为网页提供了极佳的压缩效率，但在现代浏览器之外却存在较多兼容性障碍。较旧的 Windows 和 macOS 系统、办公套件、主流图像处理软件（如旧版 Photoshop、Figma、CorelDRAW）以及各类电商平台与社交媒体往往无法打开或识别 .avif 格式。',
          '将 AVIF 转换为 JPG 可彻底解决兼容性问题。AllConvert 借助 WebAssembly 技术直接在您的本地设备上解码图片，在无需将原图上传至任何外部服务器的前提下，完美保留原始清晰度、对比度和细节。'
        ],
        steps: [
          { step: 1, title: '选择或拖放 AVIF 文件', text: '将单个或多个 AVIF 图像添加到上传区域。' },
          { step: 2, title: '调整压缩质量（可选）', text: '默认采用 100% 最高画质转换。如需缩减文件大小，可在设置面板中自由调节 50%–100% 的 JPEG 质量滑块。' },
          { step: 3, title: '瞬间下载 JPG 图像', text: '单独保存转换后的 JPG 图片，或一键打包下载包含全部文件的 ZIP 压缩包。' }
        ],
        features: [
          { title: '🔒 100% 本地极速隐私', text: '所有转换均在浏览器内存中本地执行，文件绝不会上传或离开您的设备。' },
          { title: '⚡ 批量高效转换', text: '一键同时转换数十张 AVIF 图片，无数量限制，并支持直接打包为 ZIP。' },
          { title: '🎯 高清品质输出', text: '精确保留 sRGB 色彩配置文件与细腻半色调，避免压缩伪影。' }
        ],
        faqs: [
          {
            q: '为什么 Photoshop 和系统默认看图工具打不开 AVIF 文件？',
            a: 'AVIF 格式基于下一代 AV1 视频编码标准构建。多数 2022 年以前发布的桌面软件和看图工具未内置该标准的解码器。转换为标准 JPG 格式后，可确保其在任何操作系统、应用程序和移动设备上无缝打开。'
          },
          {
            q: '为什么转换出来的 JPG 文件体积可能比原始 AVIF 更大？',
            a: 'AVIF 采用了领先的压缩算法，在同等视觉质量下比传统 JPEG 体积小 40%–60%。当转换为标准 JPG 时，图像会还原为经典 JPEG 编码结构，因此需要占用更多字节以维持画质清晰度。'
          },
          {
            q: '将 AVIF 转换为 JPG 时透明背景会发生什么变化？',
            a: 'JPG 格式规范本身不支持透明通道（Alpha 通道）。在转换过程中，透明与半透明区域会自动填充为纯白背景。如果您需要保留透明背景，请选择转换为 PNG 或 WebP 格式。'
          },
          {
            q: '在 AllConvert 上转换私人照片安全吗？',
            a: '是的，绝对安全。AllConvert 完全基于 WebAssembly 本地技术运行，所有像素处理均在您设备的本地内存中完成，绝不会向任何服务器传输或存储您的数据。'
          }
        ]
      },
      es: {
        title: 'Convertidor de AVIF a JPG en línea gratis y sin pérdida de calidad | AllConvert',
        metaDescription: 'Convierta AVIF a JPG gratis directamente en su navegador. Conversión rápida, 100% privada y sin enviar archivos a servidores externos.',
        h1: 'Convertidor en línea gratuito de AVIF a JPG',
        subtitle: 'Transforme instantáneamente imágenes AVIF en formato JPG universal en su navegador. Sin pérdida de calidad, sin esperas y con total privacidad de sus fotografías.',
        descriptionParagraphs: [
          'El formato AVIF ofrece una excelente compresión para la web, pero genera problemas de compatibilidad en sistemas operativos antiguos, suites de oficina y editores como Photoshop o CorelDRAW.',
          'Convertir AVIF a JPG soluciona la incompatibilidad por completo. AllConvert procesa las imágenes localmente mediante WebAssembly conservando nitidez, colores y detalles originales sin enviar archivos a servidores.'
        ],
        steps: [
          { step: 1, title: 'Seleccione o arrastre archivos AVIF', text: 'Añada una o varias imágenes AVIF a la zona de carga.' },
          { step: 2, title: 'Ajuste la calidad de compresión (opcional)', text: 'Por defecto la calidad es del 100%. Puede ajustar el control de calidad JPEG (50% a 100%) en la configuración si necesita un archivo más ligero.' },
          { step: 3, title: 'Descargue sus imágenes JPG', text: 'Guarde las fotos individualmente o descargue todas juntas en un archivo ZIP con un solo clic.' }
        ],
        features: [
          { title: '🔒 100% Privacidad en navegador', text: 'El procesamiento se ejecuta localmente en la memoria de su navegador sin salir de su dispositivo.' },
          { title: '⚡ Procesamiento en lote rápido', text: 'Convierta decenas de archivos a la vez sin límites y descárguelos en un archivo ZIP.' },
          { title: '🎯 Calidad de salida superior', text: 'Conserva el máximo detalle, nitidez y perfiles de color sRGB sin artefactos.' }
        ],
        faqs: [
          {
            q: '¿Por qué Photoshop y los visores estándar no abren archivos AVIF?',
            a: 'AVIF se basa en el códec de vídeo AV1. La mayoría de los programas anteriores a 2022 carecen de decodificador para este estándar. La conversión a JPG garantiza total compatibilidad en cualquier dispositivo o app.'
          },
          {
            q: '¿Por qué el archivo JPG resultante puede pesar más que el AVIF original?',
            a: 'AVIF utiliza algoritmos de compresión modernos hasta un 60% más eficientes que JPEG. Al guardar en JPG clásico, el archivo recupera la estructura tradicional requiriendo más bytes para mantener la nitidez.'
          },
          {
            q: '¿Qué ocurre con la transparencia al convertir AVIF a JPG?',
            a: 'El formato JPG no admite canal alfa (transparencia). Las áreas transparentes se sustituyen automáticamente por un fondo blanco. Si necesita conservar la transparencia, elija PNG o WebP.'
          },
          {
            q: '¿Es seguro convertir fotos personales en AllConvert?',
            a: 'Sí, totalmente seguro. La conversión se procesa exclusivamente en la memoria RAM de su equipo mediante WebAssembly, sin enviar sus imágenes a ningún servidor externo.'
          }
        ]
      },
      de: {
        title: 'Kostenloser Online AVIF zu JPG Konverter ohne Qualitätsverlust | AllConvert',
        metaDescription: 'Konvertieren Sie AVIF in JPG direkt im Browser. Schnell, 100% privat und ohne Datei-Upload auf externe Server.',
        h1: 'Kostenloser Online AVIF zu JPG Konverter',
        subtitle: 'Wandeln Sie moderne AVIF-Bilder blitzschnell im Browser in das universelle JPG-Format um. Ohne Qualitätsverlust und mit maximalem Datenschutz.',
        descriptionParagraphs: [
          'Das AVIF-Format bietet herausragende Kompression für das Web, verursacht jedoch Kompatibilitätsprobleme in älteren Betriebssystemen und Grafikprogrammen wie Photoshop oder CorelDRAW.',
          'Die Konvertierung von AVIF in JPG löst dieses Problem dauerhaft. AllConvert verarbeitet Bilder lokal im Browser via WebAssembly unter Erhalt von Schärfe, Kontrast und Farbtreue.'
        ],
        steps: [
          { step: 1, title: 'AVIF-Dateien auswählen oder ablegen', text: 'Fügen Sie einzelne oder mehrere AVIF-Dateien zum Upload-Bereich hinzu.' },
          { step: 2, title: 'Kompressionsqualität anpassen (optional)', text: 'Standardmäßig ist 100% Qualität eingestellt. Über die Einstellungen können Sie den Schieberegler (50%–100%) anpassen.' },
          { step: 3, title: 'JPG-Bilder herunterladen', text: 'Speichern Sie fertige JPG-Dateien einzeln oder laden Sie alle Bilder gesammelt in einer ZIP-Datei herunter.' }
        ],
        features: [
          { title: '🔒 100% Browser-Datenschutz', text: 'Die Verarbeitung erfolgt lokal in Ihrem Browser. Ihre Dateien verlassen niemals Ihr Gerät.' },
          { title: '⚡ Schnelle Stapelverarbeitung', text: 'Konvertieren Sie Dutzende von Dateien gleichzeitig ohne Einschränkungen und laden Sie diese als ZIP herunter.' },
          { title: '🎯 Höchste Ausgabequalität', text: 'Bewahrt maximale Details, Schärfe und sRGB-Farbprofile ohne Kompressionsartefakte.' }
        ],
        faqs: [
          {
            q: 'Warum können Photoshop und Standard-Bildbetrachter keine AVIF-Dateien öffnen?',
            a: 'AVIF basiert auf dem AV1-Videocodec. Die meisten vor 2022 veröffentlichten Programme enthalten keinen Decoder dafür. Die Umwandlung in JPG stellt universelle Kompatibilität sicher.'
          },
          {
            q: 'Warum ist die resultierende JPG-Datei oft größer als die AVIF-Originaldatei?',
            a: 'AVIF komprimiert bis zu 60% effizienter als klassisches JPEG. Beim Speichern als JPG werden traditionelle JPEG-Blöcke erzeugt, was mehr Bytes für dieselbe Bildschärfe erfordert.'
          },
          {
            q: 'Was passiert mit transparenten Bereichen bei der AVIF zu JPG Konvertierung?',
            a: 'Das JPG-Format unterstützt keine Transparenz (Alpha-Kanal). Transparente Bereiche werden automatisch mit weißem Hintergrund gefüllt. Wählen Sie PNG oder WebP, um Transparenz zu erhalten.'
          },
          {
            q: 'Ist die Konvertierung persönlicher Bilder auf AllConvert sicher?',
            a: 'Ja, absolut sicher. AllConvert arbeitet vollständig lokal im Arbeitsspeicher Ihres Geräts über WebAssembly. Es werden keinerlei Dateien an externe Server übertragen.'
          }
        ]
      },
      fr: {
        title: 'Convertisseur AVIF en JPG en ligne gratuit sans perte de qualité | AllConvert',
        metaDescription: 'Convertissez AVIF en JPG en ligne dans votre navigateur. Rapide, 100% privé et sans téléchargement sur des serveurs externes.',
        h1: 'Convertisseur AVIF en JPG en ligne gratuit',
        subtitle: 'Convertissez instantanément vos images AVIF au format universel JPG dans votre navigateur. Sans perte de qualité et avec une confidentialité totale.',
        descriptionParagraphs: [
          'Le format AVIF offre une excellente compression pour le web, mais pose des problèmes de compatibilité avec les anciens systèmes et logiciels tels que Photoshop ou CorelDRAW.',
          'La conversion vers JPG résout définitivement ce problème. AllConvert traite vos images localement via WebAssembly en préservant netteté et couleurs sans envoyer de fichiers sur un serveur.'
        ],
        steps: [
          { step: 1, title: 'Sélectionnez ou déposez des fichiers AVIF', text: 'Ajoutez une ou plusieurs images AVIF dans la zone de dépôt.' },
          { step: 2, title: 'Ajustez la qualité de compression (optionnel)', text: 'La qualité par défaut est de 100%. Ajustez le curseur (50% à 100%) dans les paramètres si vous souhaitez réduire le poids du fichier.' },
          { step: 3, title: 'Téléchargez vos images JPG', text: 'Enregistrez les photos individuellement ou téléchargez tout en une archive ZIP.' }
        ],
        features: [
          { title: '🔒 100% Confidentialité locale', text: 'Le traitement est exécuté localement dans votre navigateur. Vos fichiers ne quittent jamais votre appareil.' },
          { title: '⚡ Traitement en lot rapide', text: 'Convertissez des dizaines de fichiers à la fois sans limite et téléchargez-les dans une archive ZIP.' },
          { title: '🎯 Qualité de sortie supérieure', text: 'Conserve le maximum de détails, de netteté et de profils de couleurs sans artefacts.' }
        ],
        faqs: [
          {
            q: 'Pourquoi Photoshop et les visionneuses standard n\'ouvrent-ils pas les fichiers AVIF ?',
            a: 'AVIF est basé sur le codec vidéo moderne AV1. Les logiciels antérieurs à 2022 n\'intègrent pas ce décodeur. La conversion en JPG assure une compatibilité universelle.'
          },
          {
            q: 'Pourquoi le fichier JPG obtenu est-il parfois plus lourd que l\'AVIF d\'origine ?',
            a: 'AVIF offre une compression jusqu\'à 60% plus efficace que JPEG. La conversion vers le format classique JPG recrée des blocs JPEG traditionnels nécessitant plus d\'octets.'
          },
          {
            q: 'Que devient la transparence lors de la conversion AVIF vers JPG ?',
            a: 'Le format JPG ne supporte pas la transparence (canal alpha). Les zones transparentes sont automatiquement remplacées par un fond blanc. Pour conserver la transparence, choisissez PNG ou WebP.'
          },
          {
            q: 'Est-il sécurisé de convertir des images personnelles sur AllConvert ?',
            a: 'Oui, totalement sûr. AllConvert fonctionne exclusivement dans la mémoire vive de votre appareil via WebAssembly. Aucun fichier n\'est transmis sur un serveur.'
          }
        ]
      }
    }
  },
  'png-to-ico': {
    slug: 'png-to-ico',
    fromFormat: 'PNG',
    toFormat: 'ICO',
    category: 'image',
    title: 'Конвертер PNG в ICO онлайн — Создание Favicon | AllConvert',
    metaDescription: 'Создавайте иконки ICO и фавиконки для сайтов из логотипов PNG онлайн.',
    h1: 'Конвертер PNG в ICO онлайн',
    subtitle: 'Превратите иконки и логотипы PNG в иконки сайтов и программ ICO',
    descriptionParagraphs: [
      'Создавайте фавиконки (favicon.ico) для веб-сайтов или иконки для ярлыков приложений Windows из прозрачных изображений PNG.'
    ],
    steps: [
      { step: 1, title: 'Загрузите PNG', text: 'Выберите квадратный логотип PNG (рекомендуется 256×256 или 512×512).' },
      { step: 2, title: 'Запустите генерацию', text: 'Нажмите «Конвертировать» для формирования контейнера иконки ICO.' },
      { step: 3, title: 'Скачайте ICO', text: 'Сохраните готовый файл favicon.ico для вашего сайта или приложения.' }
    ],
    features: [
      { title: '🌐 Для сайтов и приложений', text: 'Генерация правильной структуры ICO.' }
    ],
    faqs: [
      { q: 'Какой размер PNG лучше выбрать для favicon?', a: 'Рекомендуется пропорция 1:1, например 512x512 или 256x256 пикселей.' }
    ],
    translations: {
      en: {
        title: 'PNG to ICO Converter Online Free — Favicon Maker | AllConvert',
        metaDescription: 'Create crisp website favicon.ico and Windows desktop icon (.ico) files from transparent PNG logos right in your browser. Zero uploads.',
        h1: 'Free Online PNG to ICO Converter',
        subtitle: 'Turn transparent PNG logos and icons into standard website favicon.ico and Windows application icons locally',
        descriptionParagraphs: [
          'Every website and Windows desktop app relies on the .ico container to display crisp favicons in browser tabs, bookmarks, and desktop shortcuts — standard PNG files alone do not satisfy legacy Windows .ico icon slots.',
          'AllConvert packages your transparent PNG logo into a proper ICO icon container directly inside your browser while preserving clean alpha transparency and sharp edges.'
        ],
        steps: [
          { step: 1, title: 'Upload PNG logo', text: 'Choose a square transparent PNG image (256×256 or 512×512 works best).' },
          { step: 2, title: 'Generate ICO file', text: 'Click "Convert" to build a compliant .ico icon container inside your browser.' },
          { step: 3, title: 'Download favicon.ico', text: 'Save your ready-to-use .ico file for your website root or Windows shortcut.' }
        ],
        features: [
          { title: '🌐 Ready for Website Favicons', text: 'Generates compliant favicon.ico files recognized by all browsers and CMS platforms.' },
          { title: '✨ Transparency Preserved', text: 'Keeps clean transparent backgrounds around rounded or custom-shaped logos.' },
          { title: '🔒 Instant Browser Build', text: 'No server queues — convert brand assets privately in under a second.' }
        ],
        faqs: [
          { q: 'What PNG dimensions work best for creating a favicon.ico?', a: 'Use a square 1:1 transparent PNG at 256×256 or 512×512 pixels so scaled icon sizes stay razor sharp.' },
          { q: 'Does PNG to ICO preserve transparent backgrounds?', a: 'Yes! Alpha transparency from your PNG logo is retained inside the generated ICO file.' },
          { q: 'Can I batch convert multiple PNG icons into ICO files?', a: 'Yes, drop multiple PNG graphics at once and download all generated .ico icons in one ZIP.' }
        ]
      },
      zh: {
        title: '免费在线 PNG 转 ICO 转换器 — 网站 Favicon 图标制作 | AllConvert',
        metaDescription: '直接在浏览器中将透明背景 PNG Logo 转换为网站 favicon.ico 与 Windows 应用图标 (.ico)。保留透明通道，一秒完成无需上传。',
        h1: '免费在线 PNG 转 ICO 转换器',
        subtitle: '在浏览器本地将透明 PNG 徽标快速打包为标准网站 favicon.ico 与 Windows 桌面图标',
        descriptionParagraphs: [
          '网站标签页图标（favicon.ico）以及 Windows 软件快捷方式都需要标准的 .ico 图标容器，直接放一张普通 PNG 往往无法兼容桌面端与传统浏览器的图标规范。',
          'AllConvert 在浏览器本地直接将您的 PNG 图像封装为标准 ICO 图标文件，完整保留透明背景和边缘锐度，无需将品牌素材上传到第三方服务器。'
        ],
        steps: [
          { step: 1, title: '上传 PNG 图标', text: '建议选择 1:1 正方形透明背景 PNG（如 256×256 或 512×512）。' },
          { step: 2, title: '生成 ICO 容器', text: '点击“转换”即可在浏览器本地构建标准 .ico 图标文件。' },
          { step: 3, title: '下载 favicon.ico', text: '保存生成好的 ICO 文件并上传到网站根目录或用于桌面快捷方式。' }
        ],
        features: [
          { title: '🌐 网站与桌面通用', text: '生成符合各类浏览器与 Windows 系统标准的 favicon.ico。' },
          { title: '✨ 完整保留透明背景', text: '不会产生白色方框，保持圆角与异形 Logo 的透明边缘。' },
          { title: '🔒 秒级本地生成', text: '品牌 Logo 素材不离开本机，一秒内完成打包。' }
        ],
        faqs: [
          { q: '制作 favicon.ico 用多大尺寸的 PNG 原图最好？', a: '建议使用 1:1 正方形、分辨率为 256×256 或 512×512 像素的透明 PNG，这样缩放到小尺寸图标时边缘最清晰。' },
          { q: 'PNG 转成 ICO 后会保留透明背景吗？', a: '会的。原图 PNG 的 Alpha 透明通道会被保留在生成的 ICO 文件中。' },
          { q: '可以一次把多个 PNG 图标转成 ICO 吗？', a: '可以，支持批量导入多个 PNG 图标并一键导出 ZIP 压缩包。' }
        ]
      },
      es: {
        title: 'Convertidor de PNG a ICO en línea gratis — Crear Favicon | AllConvert',
        metaDescription: 'Cree iconos favicon.ico para sitios web y programas Windows a partir de logotipos PNG transparentes directamente en su navegador.',
        h1: 'Convertidor en línea de PNG a ICO',
        subtitle: 'Convierta logotipos e iconos PNG con transparencia en archivos favicon.ico e iconos de Windows localmente',
        descriptionParagraphs: [
          'Todos los sitios web y accesos directos de escritorio en Windows requieren el contenedor .ico para mostrar correctamente el favicon en pestañas del navegador y carpetas del sistema.',
          'AllConvert genera un archivo ICO válido a partir de su imagen PNG transparente directamente en su navegador, conservando la transparencia y nitidez sin subir sus diseños a servidores externos.'
        ],
        steps: [
          { step: 1, title: 'Cargue su imagen PNG', text: 'Elija un logotipo cuadrado PNG transparente (ideal 256×256 o 512×512 px).' },
          { step: 2, title: 'Genere el icono ICO', text: 'Pulse "Convertir" para empaquetar el contenedor .ico en su navegador.' },
          { step: 3, title: 'Descargue su ICO', text: 'Guarde el archivo favicon.ico listo para subir a su web o usar en Windows.' }
        ],
        features: [
          { title: '🌐 Listo para favicon.ico', text: 'Estructura compatible con navegadores modernos, CMS y accesos directos de Windows.' },
          { title: '✨ Transparencia conservada', text: 'Mantiene intacto el fondo transparente de logotipos e iconos PNG.' },
          { title: '🔒 Proceso instantáneo local', text: 'Sus recursos de marca permanecen en su ordenador en todo momento.' }
        ],
        faqs: [
          { q: '¿Qué tamaño de PNG es mejor para crear un favicon.ico?', a: 'Recomendamos un PNG cuadrado 1:1 de 256×256 o 512×512 píxeles para obtener máxima nitidez al escalar.' },
          { q: '¿Se mantiene el fondo transparente al pasar de PNG a ICO?', a: 'Sí, el canal alfa de transparencia se conserva dentro del icono ICO resultante.' },
          { q: '¿Puedo convertir varios iconos PNG a ICO a la vez?', a: 'Sí, cargue múltiples iconos PNG en lote y descárguelos juntos en un archivo ZIP.' }
        ]
      },
      de: {
        title: 'PNG in ICO konvertieren kostenlos online — Favicon erstellen | AllConvert',
        metaDescription: 'Erstellen Sie Website-Favicons (favicon.ico) und Windows-Icons aus transparenten PNG-Logos direkt im Browser. Ohne Server-Upload.',
        h1: 'Online PNG zu ICO Konverter',
        subtitle: 'Wandeln Sie transparente PNG-Logos lokal im Browser in Website-Favicons und Windows-ICO-Icons um',
        descriptionParagraphs: [
          'Websites, Browser-Lesezeichen und Windows-Desktop-Verknüpfungen benötigen das klassische .ico-Format, um Logos sauber und normgerecht anzuzeigen.',
          'AllConvert erzeugt aus Ihrem transparenten PNG-Logo direkt im Browser einen passenden ICO-Container mit erhaltener Transparenz und sauberen Kanten — komplett ohne Upload Ihrer Marken-Grafiken.'
        ],
        steps: [
          { step: 1, title: 'PNG-Logo hochladen', text: 'Wählen Sie ein quadratisches, transparentes PNG-Bild (optimal 256×256 oder 512×512 px).' },
          { step: 2, title: 'ICO generieren', text: 'Klicken Sie auf "Konvertieren", um die .ico-Datei lokal im Browser zu erstellen.' },
          { step: 3, title: 'favicon.ico herunterladen', text: 'Speichern Sie die fertige ICO-Datei für Ihre Website oder Windows-Anwendung.' }
        ],
        features: [
          { title: '🌐 Normgerechte Favicons', text: 'Erstellt saubere favicon.ico-Dateien für Browser, WordPress & Windows.' },
          { title: '✨ Transparenz bleibt erhalten', text: 'Keine weißen Kästchen — der Alphakanal Ihres PNGs wird sauber übernommen.' },
          { title: '🔒 Sofort lokal im Browser', text: 'Vertrauliche Logos und Icons verlassen zu keinem Zeitpunkt Ihr Gerät.' }
        ],
        faqs: [
          { q: 'Welche PNG-Größe eignet sich am besten für ein favicon.ico?', a: 'Ideal ist ein quadratisches PNG (1:1) mit 256×256 oder 512×512 Pixeln für gestochen scharfe Skalierung.' },
          { q: 'Bleibt der transparente Hintergrund beim PNG-zu-ICO-Export erhalten?', a: 'Ja, die Transparenz Ihres PNG-Logos bleibt im erzeugten ICO-Symbol vollständig bestehen.' },
          { q: 'Kann ich mehrere PNG-Symbole gleichzeitig in ICO umwandeln?', a: 'Ja, ziehen Sie einfach mehrere PNG-Dateien hinein und laden Sie alle fertigen ICOs im ZIP herunter.' }
        ]
      }
    }
  },
  'pdf-to-png': {
    slug: 'pdf-to-png',
    fromFormat: 'PDF',
    toFormat: 'PNG',
    category: 'document',
    title: 'Конвертер PDF в PNG онлайн — Высокое разрешение | AllConvert',
    metaDescription: 'Конвертируйте страницы PDF в картинки PNG с поддержкой высокой четкости деталей.',
    h1: 'Конвертер PDF в PNG онлайн',
    subtitle: 'Преобразуйте документы PDF в четкие растровые изображения PNG',
    descriptionParagraphs: [
      'Перевод страниц PDF в PNG идеально подходит для сохранения скан-копий с четким текстом и графиками без смазывания.'
    ],
    steps: [
      { step: 1, title: 'Загрузите PDF', text: 'Выберите документ PDF — вся обработка пройдёт локально в браузере.' },
      { step: 2, title: 'Запустите рендеринг', text: 'Нажмите «Конвертировать» для постраничного преобразования в формат PNG.' },
      { step: 3, title: 'Сохраните PNG', text: 'Скачайте готовые изображения высокой чёткости по одному или в ZIP-архиве.' }
    ],
    features: [
      { title: '🔍 Высокое разрешение', text: 'Четкие шрифты и векторная графика.' }
    ],
    faqs: [
      { q: 'Будет ли каждая страница отдельным PNG?', a: 'Да, каждая страница сохраняется в свой файл PNG.' }
    ],
    translations: {
      en: {
        title: 'PDF to PNG Converter Online Free — Lossless Page Images | AllConvert',
        metaDescription: 'Convert PDF pages into lossless, crystal-clear PNG images directly inside your browser. Keeps sharp text, diagrams, and tables with zero server uploads.',
        h1: 'Free Online PDF to PNG Converter',
        subtitle: 'Export PDF pages to lossless, crisp PNG graphics locally in your browser without blurring text or charts',
        descriptionParagraphs: [
          'Unlike JPG, lossless PNG compression prevents compression artifacts around small typography, CAD drawings, financial tables, and scanned diagrams — making PDF to PNG ideal for crisp presentations, design mockups, and documentation.',
          'AllConvert renders each PDF page inside your browser via PDF.js and saves sharp PNG files locally, so confidential PDFs never leave your device.'
        ],
        steps: [
          { step: 1, title: 'Load your PDF file', text: 'Drop one or more PDF documents into the upload zone without uploading to servers.' },
          { step: 2, title: 'Select pages & render', text: 'Optionally specify a page range in multi-page settings and click "Convert".' },
          { step: 3, title: 'Download PNG images', text: 'Save each high-clarity PNG page individually or export all pages in a single ZIP.' }
        ],
        features: [
          { title: '🔍 Lossless Text & Line Crispness', text: 'Zero JPEG ringing around fine fonts, vector charts, and technical blueprints.' },
          { title: '📄 Per-Page & Range Export', text: 'Converts every page or selected page numbers into clean PNG files.' },
          { title: '🔒 100% Client-Side PDF Engine', text: 'Sensitive contracts and reports render strictly inside browser memory.' }
        ],
        faqs: [
          { q: 'Does each page of the PDF save as a separate PNG file?', a: 'Yes, every converted page becomes its own numbered PNG image, with one-click ZIP export for multi-page documents.' },
          { q: 'Why choose PDF to PNG instead of PDF to JPG?', a: 'PNG uses lossless compression, so small text, line art, barcodes, and spreadsheets stay razor-sharp without blurry JPEG compression halos.' },
          { q: 'Are my PDF documents uploaded to an external server?', a: 'Never. AllConvert renders PDF pages locally on your computer or phone via PDF.js.' }
        ]
      },
      zh: {
        title: '免费在线 PDF 转 PNG 转换器 — 无损高清文字与图表 | AllConvert',
        metaDescription: '直接在浏览器中将 PDF 页面无损渲染为高清 PNG 图片。文字、表格与工程图纸锐利不发虚，敏感文件无需上传服务器。',
        h1: '免费在线 PDF 转 PNG 转换器',
        subtitle: '在浏览器本地将 PDF 文档逐页导出为无损 PNG 高清图像，文字与线条清晰锐利',
        descriptionParagraphs: [
          '相比有损压缩的 JPG，无损 PNG 格式不会在细小文字、财务表格、二维码或工程线条周围产生模糊噪点，非常适合制作演示配图、设计参考和高清存档。',
          'AllConvert 使用本地 PDF.js 引擎直接在您设备的浏览器内存中逐页渲染 PNG 图片，涉密文档和内部资料全程不上传云端。'
        ],
        steps: [
          { step: 1, title: '导入 PDF 文件', text: '将一个或多个 PDF 文档拖放到上传区，所有处理均在本地进行。' },
          { step: 2, title: '选择页码并转换', text: '如需仅导出部分页面，可在多页设置中指定范围，然后点击“转换”。' },
          { step: 3, title: '下载 PNG 图片', text: '逐页保存高清无损 PNG 图像，或一键打包导出全部页面的 ZIP。' }
        ],
        features: [
          { title: '🔍 文字与矢量图无损清晰', text: '彻底消除字体边缘与细线条周围的压缩毛刺，画质锐利。' },
          { title: '📄 逐页及指定范围导出', text: '自动将每页 PDF 拆分为独立 PNG 文件，支持一键 ZIP 打包。' },
          { title: '🔒 100% 本地安全渲染', text: '合同、图纸与报表仅留在您的浏览器内存，绝不外泄。' }
        ],
        faqs: [
          { q: 'PDF 的每一页都会导出为单独的 PNG 文件吗？', a: '是的，每一页都会生成一张独立编号的 PNG 图片，多页文档支持一键下载 ZIP 压缩包。' },
          { q: 'PDF 转 PNG 和转 JPG 有什么区别？', a: 'PNG 采用无损压缩，能完美保留小号文字、表格边框和矢量图表细节，不会像 JPG 那样在文字边缘产生模糊块。' },
          { q: '上传的 PDF 文件会被发送到服务器吗？', a: '不会。AllConvert 通过浏览器端 PDF.js 直接在您设备本地渲染，文件绝不上传至任何服务器。' }
        ]
      },
      es: {
        title: 'Convertidor de PDF a PNG en línea gratis — Alta nitidez sin pérdidas | AllConvert',
        metaDescription: 'Convierta páginas PDF a imágenes PNG sin pérdida directamente en su navegador. Texto, tablas y planos nítidos sin subir archivos a servidores.',
        h1: 'Convertidor en línea de PDF a PNG',
        subtitle: 'Exporte páginas PDF a imágenes PNG de alta nitidez localmente sin difuminar texto ni gráficos',
        descriptionParagraphs: [
          'A diferencia de JPG, la compresión sin pérdidas de PNG evita artefactos alrededor de fuentes pequeñas, gráficos vectoriales, tablas y planos técnicos, por lo que resulta ideal para documentación y diseño.',
          'AllConvert renderiza cada hoja del PDF directamente en su navegador con PDF.js y genera archivos PNG limpios sin enviar sus documentos a servidores remotos.'
        ],
        steps: [
          { step: 1, title: 'Cargue el PDF', text: 'Arrastre uno o varios archivos PDF; todo el proceso es local en el navegador.' },
          { step: 2, title: 'Inicie el renderizado', text: 'Opcionalmente elija un rango de páginas y pulse "Convertir".' },
          { step: 3, title: 'Descargue los PNG', text: 'Guarde cada página PNG nítida por separado o todas en un ZIP.' }
        ],
        features: [
          { title: '🔍 Tipografía y gráficos sin pérdidas', text: 'Sin desenfoque ni halos alrededor de letras pequeñas o diagramas.' },
          { title: '📄 Exportación por página o rango', text: 'Cada hoja del PDF se guarda en su propio PNG descargable en ZIP.' },
          { title: '🔒 Privacidad total en el navegador', text: 'Contratos e informes sensibles permanecen en la memoria de su equipo.' }
        ],
        faqs: [
          { q: '¿Cada página del PDF se convierte en un archivo PNG separado?', a: 'Sí, cada página genera un archivo PNG independiente numerado y puede descargarlos todos juntos en ZIP.' },
          { q: '¿Cuándo conviene PDF a PNG frente a PDF a JPG?', a: 'Elija PNG cuando el PDF contenga texto pequeño, capturas de pantalla, diagramas o tablas que necesiten nitidez sin compresión con pérdida.' },
          { q: '¿Se suben mis archivos PDF a algún servidor?', a: 'Nunca. El motor PDF.js procesa las páginas localmente dentro de su navegador.' }
        ]
      },
      de: {
        title: 'PDF in PNG konvertieren kostenlos online — Verlustfreie Seitenbilder | AllConvert',
        metaDescription: 'Wandeln Sie PDF-Seiten direkt im Browser in verlustfreie, gestochen scharfe PNG-Bilder um. Ideal für Text, Tabellen und Grafiken ohne Server-Upload.',
        h1: 'Online PDF zu PNG Konverter',
        subtitle: 'Exportieren Sie PDF-Seiten lokal im Browser als verlustfreie PNG-Grafiken mit messerscharfem Text',
        descriptionParagraphs: [
          'Anders als JPG komprimiert PNG verlustfrei und verhindert dadurch störende Artefakte an feinen Schriften, Tabellenlinien, Barcodes und technischen Zeichnungen.',
          'AllConvert rendert jede PDF-Seite per PDF.js lokal im Arbeitsspeicher Ihres Browsers in saubere PNG-Bilder — Ihre vertraulichen Dokumente verlassen niemals Ihr Gerät.'
        ],
        steps: [
          { step: 1, title: 'PDF-Dokument laden', text: 'Ziehen Sie eine oder mehrere PDF-Dateien direkt in das Upload-Feld.' },
          { step: 2, title: 'Seiten wählen & rendern', text: 'Legen Sie optional einen Seitenbereich fest und klicken Sie auf "Konvertieren".' },
          { step: 3, title: 'PNG-Bilder speichern', text: 'Laden Sie die gestochen scharfen PNG-Seiten einzeln oder als ZIP herunter.' }
        ],
        features: [
          { title: '🔍 Verlustfreie Textschärfe', text: 'Keine JPEG-Kompressionsränder rund um kleine Buchstaben, Tabellen und Diagramme.' },
          { title: '📄 Seiten- & Bereichsexport', text: 'Jede PDF-Seite wird als eigenes PNG ausgegeben und auf Wunsch als ZIP gebündelt.' },
          { title: '🔒 100% lokaler Datenschutz', text: 'Sensible Verträge und Berichte werden ausschließlich im Browser gerendert.' }
        ],
        faqs: [
          { q: 'Wird jede PDF-Seite als eigene PNG-Datei gespeichert?', a: 'Ja, jede umgewandelte Seite wird als eigenes nummeriertes PNG ausgegeben und lässt sich bequem im ZIP herunterladen.' },
          { q: 'Warum PDF zu PNG statt PDF zu JPG wählen?', a: 'PNG arbeitet verlustfrei — Texte, Linienzeichnungen, Formulare und Diagramme bleiben dadurch deutlich schärfer als bei JPG.' },
          { q: 'Werden meine PDF-Dateien an einen Server gesendet?', a: 'Nein. AllConvert verarbeitet das gesamte PDF lokal mittels PDF.js auf Ihrem eigenen Gerät.' }
        ]
      }
    }
  },
  'webp-to-png': {
    slug: 'webp-to-png',
    fromFormat: 'WEBP',
    toFormat: 'PNG',
    category: 'image',
    title: 'Конвертер WEBP в PNG онлайн бесплатно | AllConvert',
    metaDescription: 'Сохраняйте прозрачность и качество при переводе WEBP в формат PNG.',
    h1: 'Конвертер WEBP в PNG онлайн',
    subtitle: 'Сохранение прозрачности и максимальной четкости при конвертации WEBP в PNG',
    descriptionParagraphs: [
      'Если исходный файл WEBP содержит прозрачный фон, перевод в PNG полностью сохранит этот альфа-канал без закрашивания белым.'
    ],
    steps: [
      { step: 1, title: 'Загрузите WEBP', text: 'Выберите или перетащите изображения WEBP в область загрузки.' },
      { step: 2, title: 'Конвертируйте без потерь', text: 'Нажмите «Конвертировать» — прозрачность и чёткость сохранятся полностью.' },
      { step: 3, title: 'Скачайте PNG', text: 'Сохраните готовые файлы PNG с прозрачным фоном.' }
    ],
    features: [
      { title: '✨ Сохранение альфа-канала', text: 'Прозрачные фоны остаются прозрачными.' }
    ],
    faqs: [
      { q: 'Сохранится ли прозрачность логотипа?', a: 'Да, формат PNG полностью поддерживает прозрачность.' }
    ],
    translations: {
      en: {
        title: 'WEBP to PNG Converter Online Free — Keep Transparency | AllConvert',
        metaDescription: 'Convert Google WEBP images to universal lossless PNG directly in your browser while preserving full alpha transparency. Zero uploads, batch ZIP export.',
        h1: 'Free Online WEBP to PNG Converter',
        subtitle: 'Transform WEBP graphics and stickers into lossless PNG images with full alpha transparency locally',
        descriptionParagraphs: [
          'Modern websites often serve logos, product cutouts, and stickers in Google .webp format, which many desktop design tools, older Office suites, and marketplace forms still refuse to import.',
          'Converting WEBP to PNG inside AllConvert preserves every transparent pixel and crisp graphic edge losslessly right inside your browser, without uploading files to external servers.'
        ],
        steps: [
          { step: 1, title: 'Add WEBP images', text: 'Drag and drop one or multiple .webp graphics or transparent stickers into the converter.' },
          { step: 2, title: 'Convert losslessly', text: 'Confirm PNG as target format and click "Convert" to decode locally in browser RAM.' },
          { step: 3, title: 'Download transparent PNGs', text: 'Save crisp PNG images with alpha transparency intact, individually or as a ZIP.' }
        ],
        features: [
          { title: '✨ Full Alpha Transparency', text: 'Transparent backgrounds around logos, icons, and cutouts stay 100% transparent.' },
          { title: '🎯 Lossless Pixel Clarity', text: 'Ideal for UI screenshots, flat graphics, and text overlays without blur.' },
          { title: '⚡ Batch ZIP Conversion', text: 'Convert dozens of WEBP images to PNG together in one click.' }
        ],
        faqs: [
          { q: 'Will WEBP to PNG preserve the transparent background of a logo or sticker?', a: 'Yes! Unlike JPG, PNG natively supports a full 8-bit alpha channel, so transparent cutouts remain completely transparent.' },
          { q: 'Does converting WEBP to PNG reduce image sharpness?', a: 'No. PNG uses lossless encoding, preserving pixel-perfect edges, colors, and transparency.' },
          { q: 'Are my WEBP files uploaded to a cloud server?', a: 'Never. Decoding and PNG export execute locally inside your own browser.' }
        ]
      },
      zh: {
        title: '免费在线 WEBP 转 PNG 转换器 — 保留透明背景 | AllConvert',
        metaDescription: '直接在浏览器中将 Google WEBP 图片无损转换为通用 PNG，完整保留 Alpha 透明背景与高清边缘。支持批量转换与 ZIP 打包。',
        h1: '免费在线 WEBP 转 PNG 转换器',
        subtitle: '在浏览器本地将 WEBP 图标、贴纸与网页图片无损转换为全平台通用的透明 PNG',
        descriptionParagraphs: [
          '现在许多网站都会将 Logo、商品抠图和表情包输出为 .webp 格式，但不少传统办公软件、电商后台和旧版设计工具仍不支持直接导入 WEBP。',
          'AllConvert 直接在您的浏览器本地将 WEBP 无损转码为标准 PNG，完整保留透明通道与锐利边缘，无需将图片上传到云端服务器。'
        ],
        steps: [
          { step: 1, title: '添加 WEBP 图片', text: '将一张或多张 .webp 图片拖放到上传区域。' },
          { step: 2, title: '一键无损转换', text: '确认目标格式为 PNG 并点击“转换”，浏览器将在本地完成解码。' },
          { step: 3, title: '下载透明 PNG', text: '保存保留透明背景的 PNG 图片，或批量打包为 ZIP 下载。' }
        ],
        features: [
          { title: '✨ 完整保留透明通道', text: 'Logo 与商品抠图周围的透明背景绝不会被填充为白色或黑色。' },
          { title: '🎯 无损像素锐度', text: '文字、UI 截图与扁平插画清晰还原，无二次压缩伪影。' },
          { title: '⚡ 批量转换导出', text: '一次拖入几十张 WEBP 图片并一键打包导出为 ZIP。' }
        ],
        faqs: [
          { q: 'WEBP 转成 PNG 后透明背景还能保留吗？', a: '可以！PNG 原生支持完整的 Alpha 透明通道，透明图标和抠图背景会完好保留。' },
          { q: '转换过程会降低 WEBP 图片清晰度吗？', a: '不会。PNG 采用无损压缩，能精准保留原有像素色彩和锐利边界。' },
          { q: '需要把图片上传到服务器吗？', a: '不需要，所有解码与封装都在您本机浏览器内存中完成。' }
        ]
      },
      es: {
        title: 'Convertidor de WEBP a PNG en línea gratis — Mantener transparencia | AllConvert',
        metaDescription: 'Convierta imágenes WEBP a PNG sin pérdidas directamente en su navegador conservando toda la transparencia alfa. Sin subir archivos y con descarga ZIP.',
        h1: 'Convertidor en línea de WEBP a PNG',
        subtitle: 'Transforme gráficos y logotipos WEBP en imágenes PNG universales conservando la transparencia localmente',
        descriptionParagraphs: [
          'Muchas webs guardan logotipos, recortes de producto y stickers en formato .webp, incompatible aún con editores clásicos, suites ofimáticas o formularios tradicionales.',
          'AllConvert convierte sus archivos WEBP a PNG sin pérdidas dentro de su navegador, manteniendo el canal alfa transparente y bordes totalmente definidos sin enviar archivos a servidores.'
        ],
        steps: [
          { step: 1, title: 'Cargue imágenes WEBP', text: 'Arrastre uno o varios archivos .webp al área de carga.' },
          { step: 2, title: 'Convierta sin pérdidas', text: 'Asegúrese de que PNG esté seleccionado y pulse "Convertir".' },
          { step: 3, title: 'Descargue sus PNG', text: 'Guarde cada PNG con fondo transparente o descargue todo el lote en ZIP.' }
        ],
        features: [
          { title: '✨ Canal alfa intacto', text: 'Conserva los fondos transparentes de logotipos, pegatinas e iconos.' },
          { title: '🎯 Nitidez sin pérdidas', text: 'Mantiene bordes perfectos en capturas de pantalla, texto y gráficos.' },
          { title: '⚡ Conversión por lotes', text: 'Procese decenas de archivos WEBP juntos y descárguelos en un ZIP.' }
        ],
        faqs: [
          { q: '¿Se mantiene la transparencia de un logotipo al convertir WEBP a PNG?', a: 'Sí. PNG admite transparencia alfa completa, de modo que las áreas transparentes del WEBP se conservan intactas.' },
          { q: '¿Pierde calidad la imagen al pasar de WEBP a PNG?', a: 'No, PNG utiliza compresión sin pérdidas que preserva exactamente cada píxel y color.' },
          { q: '¿Se envían mis archivos WEBP a un servidor?', a: 'Nunca. Todo el procesamiento se realiza localmente en su navegador.' }
        ]
      },
      de: {
        title: 'WEBP in PNG konvertieren kostenlos online — Transparenz erhalten | AllConvert',
        metaDescription: 'Wandeln Sie WEBP-Bilder direkt im Browser verlustfrei in PNG um und behalten Sie volle Transparenz. Ohne Server-Upload, inklusive ZIP-Export.',
        h1: 'Online WEBP zu PNG Konverter',
        subtitle: 'Konvertieren Sie WEBP-Grafiken und Logos lokal im Browser verlustfrei in transparentes PNG',
        descriptionParagraphs: [
          'Moderne Websites liefern Logos, Freisteller und Sticker häufig als .webp aus, das ältere Grafikprogramme, Office-Pakete und Upload-Portale oft nicht akzeptieren.',
          'AllConvert wandelt WEBP lokal im Arbeitsspeicher Ihres Browsers verlustfrei in PNG um — mit sauber erhaltenem Alphakanal und gestochen scharfen Kanten, ohne Cloud-Upload.'
        ],
        steps: [
          { step: 1, title: 'WEBP-Dateien laden', text: 'Ziehen Sie ein oder mehrere .webp-Bilder in das Upload-Feld.' },
          { step: 2, title: 'Verlustfrei umwandeln', text: 'Prüfen Sie PNG als Zielformat und klicken Sie auf "Konvertieren".' },
          { step: 3, title: 'Transparente PNGs speichern', text: 'Laden Sie die fertigen PNGs einzeln oder gebündelt als ZIP herunter.' }
        ],
        features: [
          { title: '✨ Voller Alphakanal', text: 'Transparente Hintergründe um Logos, Icons und Freisteller bleiben vollständig erhalten.' },
          { title: '🎯 Verlustfreie Schärfe', text: 'Ideal für Screenshots, Schriften und UI-Grafiken ohne Artefakte.' },
          { title: '⚡ Stapelverarbeitung', text: 'Dutzende WEBP-Grafiken gleichzeitig konvertieren und als ZIP sichern.' }
        ],
        faqs: [
          { q: 'Bleibt die Transparenz eines Logos beim Wechsel von WEBP zu PNG erhalten?', a: 'Ja! PNG unterstützt den vollen Alphakanal, sodass transparente Bereiche komplett erhalten bleiben.' },
          { q: 'Geht beim Konvertieren von WEBP in PNG Qualität verloren?', a: 'Nein. PNG speichert verlustfrei und bewahrt alle Kanten, Farben und Transparenzen exakt.' },
          { q: 'Werden meine Bilder auf fremde Server hochgeladen?', a: 'Nein, die Umwandlung läuft vollständig lokal in Ihrem Browser.' }
        ]
      }
    }
  },
  'jpg-to-webp': {
    slug: 'jpg-to-webp',
    fromFormat: 'JPG',
    toFormat: 'WEBP',
    category: 'image',
    title: 'Конвертер JPG в WEBP онлайн — Ускорение сайта | AllConvert',
    metaDescription: 'Оптимизируйте картинки JPG для веба, переводя их в формат WebP со сжатием нового поколения.',
    h1: 'Конвертер JPG в WEBP онлайн',
    subtitle: 'Сократите размер фотографий JPG на 30-50% для ускорения сайтов',
    descriptionParagraphs: [
      'WebP — современный стандарт изображений от Google. Конвертация фотографий JPG в WebP помогает значительно ускорить загрузку страниц вашего сайта.'
    ],
    steps: [
      { step: 1, title: 'Загрузите JPG', text: 'Перетащите ваши фотографии или пакет снимков JPG в конвертер.' },
      { step: 2, title: 'Выберите качество WebP', text: 'Настройте уровень сжатия (оптимально 80–90% для веба) и запустите обработку.' },
      { step: 3, title: 'Скачайте WEBP', text: 'Получите лёгкие оптимизированные изображения для публикации на сайте.' }
    ],
    features: [
      { title: '🚀 Ускорение Google PageSpeed', text: 'Улучшает показатели SEO вашего сайта.' }
    ],
    faqs: [
      { q: 'На сколько уменьшится размер файла?', a: 'В среднем WebP легче на 30–50% по сравнению с аналогичным JPG.' }
    ],
    translations: {
      en: {
        title: 'JPG to WEBP Converter Online Free — Optimize Web Images | AllConvert',
        metaDescription: 'Compress JPG photos to next-gen Google WebP directly in your browser. Cut image weight by 30–50% for faster websites and Core Web Vitals.',
        h1: 'Free Online JPG to WEBP Converter',
        subtitle: 'Shrink heavy JPEG photos by 30–50% into fast-loading WebP images for websites and Core Web Vitals locally',
        descriptionParagraphs: [
          'Google WebP delivers dramatically smaller image payloads than legacy JPEG at matching visual sharpness — boosting website speed, mobile UX, and Core Web Vitals (LCP) rankings.',
          'AllConvert encodes batches of JPG photos into optimized WebP images straight inside your browser without uploading site assets to remote compression APIs.'
        ],
        steps: [
          { step: 1, title: 'Drop JPG photos', text: 'Add one image or an entire folder of JPEG website photos into the upload area.' },
          { step: 2, title: 'Set WebP quality', text: 'Use 80–90% in settings for optimal web savings or 100% for maximum sharpness, then convert.' },
          { step: 3, title: 'Download lightweight WEBP', text: 'Save optimized WebP assets individually or download the entire batch as a ZIP.' }
        ],
        features: [
          { title: '🚀 Boost PageSpeed & LCP', text: 'Shrink image weight by 30–50% to speed up landing pages and online stores.' },
          { title: '🎚️ Custom Quality Control', text: 'Fine-tune WebP compression quality right inside browser settings.' },
          { title: '⚡ Bulk Web Asset Export', text: 'Optimize dozens of product photos together and download one ZIP.' }
        ],
        faqs: [
          { q: 'How much smaller are WebP files compared to JPG?', a: 'On typical website photography, WebP achieves 30% to 50% smaller file sizes than standard JPG at equivalent visual quality.' },
          { q: 'Does converting JPG to WebP help SEO and Core Web Vitals?', a: 'Yes. Lighter WebP images speed up Largest Contentful Paint (LCP) and reduce mobile bandwidth usage.' },
          { q: 'Are all modern browsers compatible with WebP images?', a: 'Yes, Chrome, Safari, Firefox, Edge, and mobile browsers all natively support WebP.' }
        ]
      },
      zh: {
        title: '免费在线 JPG 转 WEBP 转换器 — 网页图片压缩提速 | AllConvert',
        metaDescription: '直接在浏览器中将 JPG 照片批量转换为 Google WebP 格式。体积缩减 30%–50%，显著提升网站加载速度与 SEO 评分，无需上传。',
        h1: '免费在线 JPG 转 WEBP 转换器',
        subtitle: '在浏览器本地将 JPG 照片体积缩减 30%–50%，生成高速加载的现代 WebP 网页图片',
        descriptionParagraphs: [
          'Google 推出的 WebP 格式在同等视觉清晰度下比传统 JPEG 体积小 30%–50%，能够显著加快电商商品页、博客与移动端的页面加载速度，并优化 Core Web Vitals 指标。',
          'AllConvert 直接在您本地浏览器内将成批 JPG 照片编码为轻量 WebP，无需向第三方压缩接口上传网站素材或摄影原片。'
        ],
        steps: [
          { step: 1, title: '添加 JPG 图片', text: '将单张或成批网页配图 JPG 拖放到上传区域。' },
          { step: 2, title: '调整 WebP 质量', text: '网页发布建议设置 80%–90% 压缩质量，或保持默认后点击“转换”。' },
          { step: 3, title: '下载轻量 WEBP', text: '单独保存优化后的 WebP 图片，或一键打包导出全部素材的 ZIP。' }
        ],
        features: [
          { title: '🚀 提升网页加载与 SEO', text: '体积平均缩减 30%–50%，大幅改善 LCP 指标与移动端打开速度。' },
          { title: '🎚️ 自由控制压缩率', text: '支持在设置面板微调 WebP 质量，兼顾文件大小与画面细节。' },
          { title: '⚡ 电商图库批量处理', text: '一次处理几十上百张商品图并一键下载 ZIP 压缩包。' }
        ],
        faqs: [
          { q: 'JPG 转成 WEBP 后文件能缩小多少？', a: '在肉眼几乎看不出差别的画质下，WebP 通常比传统 JPG 缩小 30% 到 50% 的体积。' },
          { q: '使用 WEBP 对网站 SEO 和 PageSpeed 有帮助吗？', a: '非常有帮助。更轻的图片能明显缩短首屏加载时间（LCP）并节省服务器带宽。' },
          { q: '主流浏览器都支持展示 WEBP 图片吗？', a: '是的，Chrome、Safari、Edge、Firefox 以及 iOS/Android 浏览器均已原生支持 WebP。' }
        ]
      },
      es: {
        title: 'Convertidor de JPG a WEBP en línea gratis — Optimizar web | AllConvert',
        metaDescription: 'Comprima fotos JPG a formato Google WebP directamente en su navegador. Reduzca entre un 30% y 50% el peso para acelerar webs y mejorar SEO.',
        h1: 'Convertidor en línea de JPG a WEBP',
        subtitle: 'Reduzca el peso de sus fotos JPG entre un 30% y 50% en formato WebP para acelerar su sitio web localmente',
        descriptionParagraphs: [
          'El formato WebP de Google ofrece archivos mucho más ligeros que el JPEG tradicional manteniendo la nitidez visual, mejorando la velocidad de carga, el rendimiento móvil y las métricas Core Web Vitals.',
          'AllConvert convierte lotes completos de fotografías JPG a WebP optimizado directamente en su navegador sin enviar sus imágenes a servidores externos.'
        ],
        steps: [
          { step: 1, title: 'Cargue sus fotos JPG', text: 'Arrastre una o varias imágenes JPG de su web o tienda al convertidor.' },
          { step: 2, title: 'Ajuste la calidad WebP', text: 'Elija 80–90% para web o 100% para máxima nitidez y pulse "Convertir".' },
          { step: 3, title: 'Descargue sus WEBP', text: 'Guarde las imágenes ligeras una a una o todo el paquete en un ZIP.' }
        ],
        features: [
          { title: '🚀 Mejora PageSpeed y LCP', text: 'Disminuye el tamaño entre un 30% y 50% para webs más rápidas.' },
          { title: '🎚️ Calidad personalizable', text: 'Controle el equilibrio entre compresión y detalle en los ajustes.' },
          { title: '⚡ Lotes para tiendas online', text: 'Optimice decenas de fotos de producto de una sola vez en ZIP.' }
        ],
        faqs: [
          { q: '¿Cuánto menos pesa un archivo WebP frente a un JPG?', a: 'Por término medio, WebP reduce el tamaño entre un 30% y un 50% respecto a un JPG con calidad visual equivalente.' },
          { q: '¿Ayuda convertir JPG a WebP al posicionamiento SEO?', a: 'Sí, imágenes más ligeras aceleran el renderizado LCP y mejoran la puntuación en PageSpeed Insights.' },
          { q: '¿Son compatibles las imágenes WebP con todos los navegadores actuales?', a: 'Sí, Chrome, Safari, Firefox, Edge y navegadores móviles soportan WebP de forma nativa.' }
        ]
      },
      de: {
        title: 'JPG in WEBP konvertieren kostenlos online — Web-Optimierung | AllConvert',
        metaDescription: 'Komprimieren Sie JPG-Fotos direkt im Browser ins Google-WebP-Format. 30–50% kleinere Bilddateien für schnellere Websites und bessere Core Web Vitals.',
        h1: 'Online JPG zu WEBP Konverter',
        subtitle: 'Verkleinern Sie JPG-Fotos um 30–50% in schnelles WebP für Websites und PageSpeed direkt im Browser',
        descriptionParagraphs: [
          'Das WebP-Format von Google liefert bei gleicher Schärfe rund 30–50% kleinere Dateien als klassisches JPEG — ideal für schnellere Ladezeiten, geringeren Datenverbrauch und bessere Core Web Vitals (LCP).',
          'AllConvert kodiert ganze Stapel von JPG-Fotos direkt in Ihrem Browser zu WebP um, ohne Ihre Website-Grafiken auf fremde Komprimierungsserver hochzuladen.'
        ],
        steps: [
          { step: 1, title: 'JPG-Bilder hinzufügen', text: 'Ziehen Sie einzelne Fotos oder ganze Bildordner in das Upload-Feld.' },
          { step: 2, title: 'WebP-Qualität wählen', text: 'Stellen Sie für das Web optimal 80–90% ein (oder 100% für volle Details) und starten Sie die Umwandlung.' },
          { step: 3, title: 'Leichte WEBPs herunterladen', text: 'Speichern Sie Ihre optimierten WebP-Bilder einzeln oder gesammelt als ZIP.' }
        ],
        features: [
          { title: '🚀 Bessere PageSpeed-Werte', text: 'Spart 30–50% Datenvolumen und verkürzt die Seitenladezeit spürbar.' },
          { title: '🎚️ Einstellbare Kompression', text: 'Passen Sie die WebP-Qualitätsstufe flexibel in den Einstellungen an.' },
          { title: '⚡ Stapel-Export für Shops', text: 'Dutzende Produktfotos gleichzeitig optimieren und als ZIP sichern.' }
        ],
        faqs: [
          { q: 'Wie stark sinkt die Dateigröße von JPG zu WebP?', a: 'Im Durchschnitt sind WebP-Bilder bei vergleichbarer optischer Qualität 30 bis 50% kleiner als klassische JPGs.' },
          { q: 'Verbessert WebP die SEO- und Core-Web-Vitals-Werte?', a: 'Ja, kleinere Bilddateien beschleunigen den Largest Contentful Paint (LCP) und senken die Absprungrate auf Mobilgeräten.' },
          { q: 'Unterstützen alle modernen Browser das WebP-Format?', a: 'Ja, Chrome, Safari, Edge, Firefox und gängige Mobilbrowser stellen WebP nativ dar.' }
        ]
      }
    }
  },
  'xlsx-to-csv': {
    slug: 'xlsx-to-csv',
    fromFormat: 'XLSX',
    toFormat: 'CSV',
    category: 'document',
    title: 'Конвертер XLSX в CSV онлайн | AllConvert',
    metaDescription: 'Преобразуйте таблицы Excel (XLSX) в текстовые файлы CSV онлайн.',
    h1: 'Конвертер XLSX в CSV онлайн',
    subtitle: 'Быстрый экспорт таблиц Excel в универсальный формат данных CSV',
    descriptionParagraphs: [
      'Файлы CSV легко импортируются в базы данных, CRM системы и скрипты аналитики. Наш конвертер моментально преобразует листы Excel в CSV.'
    ],
    steps: [
      { step: 1, title: 'Загрузите файл Excel', text: 'Выберите таблицу XLSX прямо в браузере без загрузки на сервер.' },
      { step: 2, title: 'Настройте листы при необходимости', text: 'Проверьте параметры таблицы и нажмите «Конвертировать».' },
      { step: 3, title: 'Скачайте CSV', text: 'Получите структурированный текстовый файл CSV в кодировке UTF-8.' }
    ],
    features: [
      { title: '📊 Табличные данные', text: 'Сохранение кодировки UTF-8 и разделителей.' }
    ],
    faqs: [
      { q: 'Какой разделитель используется в CSV?', a: 'По умолчанию используется стандартная запятая или точка с запятой.' }
    ],
    translations: {
      en: {
        title: 'XLSX to CSV Converter Online Free — Excel to UTF-8 CSV | AllConvert',
        metaDescription: 'Convert Excel XLSX spreadsheets to clean UTF-8 CSV files directly in your browser. Keeps sensitive financial sheets offline without server uploads.',
        h1: 'Free Online XLSX to CSV Converter',
        subtitle: 'Export Microsoft Excel XLSX workbooks into lightweight, database-ready UTF-8 CSV tables locally',
        descriptionParagraphs: [
          'CSV files import effortlessly into SQL databases, CRM platforms, Python scripts, and analytics dashboards — whereas proprietary .xlsx workbooks require spreadsheet engines and carry formatting overhead.',
          'AllConvert parses your Excel spreadsheets right inside browser memory and exports clean UTF-8 CSV text files, so financial reports, price lists, and customer exports never touch third-party servers.'
        ],
        steps: [
          { step: 1, title: 'Load Excel XLSX files', text: 'Drag and drop one or multiple .xlsx spreadsheets into the browser converter.' },
          { step: 2, title: 'Review sheet options', text: 'Select target sheets if needed and click "Convert" for instant local export.' },
          { step: 3, title: 'Download UTF-8 CSV', text: 'Save your structured CSV file ready for CRMs, scripts, and databases.' }
        ],
        features: [
          { title: '🔒 Confidential Sheets Stay Local', text: 'Accounting data, payroll tables, and CRM lists never leave your device.' },
          { title: '📊 Clean UTF-8 Encoding', text: 'Preserves international characters, dates, and tabular columns accurately.' },
          { title: '⚡ Multi-Sheet & Batch Ready', text: 'Convert multiple Excel workbooks together and download results in one ZIP.' }
        ],
        faqs: [
          { q: 'Which delimiter does AllConvert use for XLSX to CSV export?', a: 'Standard comma-separated formatting is used by default with clean UTF-8 encoding for universal CRM and database imports.' },
          { q: 'Is it safe to convert private financial Excel sheets here?', a: 'Yes! Spreadsheet parsing runs 100% locally in your browser memory with zero server uploads.' },
          { q: 'Can I convert multi-sheet XLSX workbooks?', a: 'Yes, multi-page/sheet settings let you inspect or export sheets cleanly directly in the browser.' }
        ]
      },
      zh: {
        title: '免费在线 XLSX 转 CSV 转换器 — Excel 表格导出 | AllConvert',
        metaDescription: '直接在浏览器中将 Excel (XLSX) 表格转换为干净的 UTF-8 CSV 文件。财务与客户数据绝不上传服务器，适配数据库与 CRM 导入。',
        h1: '免费在线 XLSX 转 CSV 转换器',
        subtitle: '在浏览器本地将 Microsoft Excel (XLSX) 工作簿瞬间导出为数据库与脚本通用的 UTF-8 CSV 表格',
        descriptionParagraphs: [
          'CSV 纯文本表格可以轻松导入 SQL 数据库、CRM 系统、Python 数据分析脚本及 ERP 后台，而带复杂样式的 .xlsx 文件在自动化导入时往往受限。',
          'AllConvert 直接在您设备的浏览器内存中解析 Excel 表格并导出标准 UTF-8 CSV，财务报表、商品报价单和客户名单全程不离开您的电脑。'
        ],
        steps: [
          { step: 1, title: '添加 XLSX 表格', text: '将一个或多个 Excel (.xlsx) 文件拖入浏览器转换区。' },
          { step: 2, title: '选择工作表（可选）', text: '按需确认工作表参数，点击“转换”即可本地极速导出。' },
          { step: 3, title: '下载 UTF-8 CSV', text: '获取可直接导入数据库、CRM 或 Python 的结构化 CSV 文件。' }
        ],
        features: [
          { title: '🔒 机密报表绝不上传', text: '财务账目、工资表与客户信息全程在本地浏览器内存处理。' },
          { title: '📊 标准 UTF-8 编码', text: '准确保留中文、特殊符号及数值格式，减少打开乱码问题。' },
          { title: '⚡ 多表批量导出', text: '支持一次转换多个 Excel 工作簿并一键打包导出为 ZIP。' }
        ],
        faqs: [
          { q: 'XLSX 转出的 CSV 默认使用什么分隔符？', a: '默认采用通用的英文逗号分隔符及 UTF-8 编码，方便绝大多数数据库、CRM 和数据分析工具直接读取。' },
          { q: '在这里转换公司财务报表或客户 Excel 安全吗？', a: '非常安全。表格解析完全在您的本地浏览器内运行，数据不会发送到任何服务器。' },
          { q: '支持包含多个工作表（Sheet）的 Excel 文件吗？', a: '支持，您可在多页设置中查看或选择所需工作表进行本地导出。' }
        ]
      },
      es: {
        title: 'Convertidor de XLSX a CSV en línea gratis — Excel a CSV UTF-8 | AllConvert',
        metaDescription: 'Convierta hojas de cálculo Excel XLSX a archivos CSV UTF-8 directamente en su navegador. Mantenga sus datos financieros 100% privados sin subidas.',
        h1: 'Convertidor en línea de XLSX a CSV',
        subtitle: 'Exporte libros de Microsoft Excel XLSX a tablas CSV UTF-8 listas para bases de datos localmente',
        descriptionParagraphs: [
          'Los archivos CSV se importan fácilmente en bases de datos SQL, sistemas CRM y scripts de análisis de datos, mientras que los libros .xlsx incluyen estilos pesados incompatibles con muchas importaciones automáticas.',
          'AllConvert procesa sus hojas Excel en la memoria RAM del navegador y exporta archivos CSV en UTF-8 sin enviar listados de clientes o informes financieros a servidores externos.'
        ],
        steps: [
          { step: 1, title: 'Cargue archivos XLSX', text: 'Arrastre una o varias hojas Excel (.xlsx) al convertidor.' },
          { step: 2, title: 'Revise las hojas', text: 'Configure qué hojas exportar si es necesario y pulse "Convertir".' },
          { step: 3, title: 'Descargue el CSV UTF-8', text: 'Guarde la tabla CSV estructurada lista para su CRM o base de datos.' }
        ],
        features: [
          { title: '🔒 Datos contables privados', text: 'Sus hojas de cálculo y listados nunca se suben a la nube.' },
          { title: '📊 Codificación UTF-8 limpia', text: 'Conserva acentos, caracteres internacionales y estructura tabular.' },
          { title: '⚡ Lotes y múltiples hojas', text: 'Convierta varios libros Excel juntos y descárguelos en ZIP.' }
        ],
        faqs: [
          { q: '¿Qué delimitador se emplea al pasar de XLSX a CSV?', a: 'Se utiliza el separador estándar por coma con codificación UTF-8 para máxima compatibilidad con bases de datos y CRM.' },
          { q: '¿Es seguro convertir hojas Excel confidenciales aquí?', a: 'Sí, la lectura y exportación se ejecutan exclusivamente en su navegador sin transmitir datos por la red.' },
          { q: '¿Admite archivos XLSX con varias hojas?', a: 'Sí, las opciones multipágina permiten seleccionar y exportar hojas cómodamente.' }
        ]
      },
      de: {
        title: 'XLSX in CSV konvertieren kostenlos online — Excel Export | AllConvert',
        metaDescription: 'Wandeln Sie Excel-Tabellen (XLSX) direkt im Browser in saubere UTF-8-CSV-Dateien um. Vertrauliche Finanzdaten bleiben lokal ohne Server-Upload.',
        h1: 'Online XLSX zu CSV Konverter',
        subtitle: 'Exportieren Sie Excel-Arbeitsmappen lokal im Browser in datenbankfertige UTF-8-CSV-Tabellen',
        descriptionParagraphs: [
          'CSV-Dateien lassen sich mühelos in SQL-Datenbanken, CRM-Systeme, Warenwirtschaft und Analyse-Skripte importieren, während formatierte .xlsx-Mappen bei vielen Schnittstellen abgelehnt werden.',
          'AllConvert liest Ihre Excel-Tabellen direkt im Arbeitsspeicher Ihres Browsers und speichert saubere UTF-8-CSVs — Finanzberichte und Kundenlisten verlassen niemals Ihr Gerät.'
        ],
        steps: [
          { step: 1, title: 'Excel XLSX laden', text: 'Ziehen Sie eine oder mehrere .xlsx-Tabellen in das Browser-Uploadfeld.' },
          { step: 2, title: 'Tabellenblätter prüfen', text: 'Wählen Sie bei Bedarf bestimmte Blätter und klicken Sie auf "Konvertieren".' },
          { step: 3, title: 'UTF-8-CSV speichern', text: 'Laden Sie die strukturierte CSV-Datei für CRM, Shop-Import oder Skripte herunter.' }
        ],
        features: [
          { title: '🔒 Vertrauliche Tabellen lokal', text: 'Buchhaltungsdaten und Kundenlisten werden niemals auf fremde Server geladen.' },
          { title: '📊 Sauberes UTF-8-Format', text: 'Erhält Umlaute, Sonderzeichen und Spaltenstrukturen zuverlässig.' },
          { title: '⚡ Stapel & mehrere Blätter', text: 'Mehrere Arbeitsmappen gleichzeitig konvertieren und als ZIP sichern.' }
        ],
        faqs: [
          { q: 'Welches Trennzeichen wird bei XLSX zu CSV verwendet?', a: 'Standardmäßig wird ein Komma bei sauberer UTF-8-Kodierung genutzt, passend für Datenbanken, Shops und CRM-Importe.' },
          { q: 'Ist die Umwandlung vertraulicher Excel-Dateien sicher?', a: 'Ja, das gesamte Parsing erfolgt ausschließlich lokal im Arbeitsspeicher Ihres Browsers.' },
          { q: 'Werden XLSX-Dateien mit mehreren Tabellenblättern unterstützt?', a: 'Ja, über die Mehrseiten-Optionen lassen sich Arbeitsblätter gezielt auswählen und exportieren.' }
        ]
      }
    }
  },
  'json-to-csv': {
    slug: 'json-to-csv',
    fromFormat: 'JSON',
    toFormat: 'CSV',
    category: 'document',
    title: 'Конвертер JSON в CSV онлайн | AllConvert',
    metaDescription: 'Преобразуйте массивы данных JSON в плоские таблицы CSV для анализа в Excel.',
    h1: 'Конвертер JSON в CSV онлайн',
    subtitle: 'Преобразуйте файлы данных JSON в удобный табличный формат CSV',
    descriptionParagraphs: [
      'Превратите структурированные выгрузки из API в привычные таблицы для чтения в Excel или Google Таблицах.'
    ],
    steps: [
      { step: 1, title: 'Загрузите JSON', text: 'Выберите файл JSON с данными на вашем компьютере.' },
      { step: 2, title: 'Преобразуйте структуру', text: 'Нажмите «Конвертировать» — поля автоматически преобразуются в табличные колонки.' },
      { step: 3, title: 'Скачайте CSV', text: 'Сохраните готовую таблицу CSV для открытия в Excel или Google Таблицах.' }
    ],
    features: [
      { title: '💻 Для разработчиков и аналитиков', text: 'Автоматическое плоское разворачивание структур.' }
    ],
    faqs: [
      { q: 'Поддерживаются ли вложенные массивы?', a: 'Да, простые структуры и массивы объектов корректно заносятся в колонки.' }
    ],
    translations: {
      en: {
        title: 'JSON to CSV Converter Online Free — API Data to Table | AllConvert',
        metaDescription: 'Flatten JSON arrays and API exports into clean CSV spreadsheets for Excel and Google Sheets right in your browser. 100% local with zero data uploads.',
        h1: 'Free Online JSON to CSV Converter',
        subtitle: 'Transform structured JSON datasets and API payloads into clean, Excel-ready CSV tables locally',
        descriptionParagraphs: [
          'Developers, marketers, and analysts frequently receive exports from REST APIs, webhooks, or NoSQL databases in raw .json format — which is difficult for business teams to filter, pivot, or read in Excel.',
          'AllConvert flattens JSON object arrays straight into structured CSV columns inside your browser memory, keeping proprietary telemetry, user records, and API dumps completely offline from third-party servers.'
        ],
        steps: [
          { step: 1, title: 'Drop JSON data files', text: 'Select or drag one or multiple .json files into the browser upload zone.' },
          { step: 2, title: 'Flatten to columns', text: 'Click "Convert" — JSON keys automatically map to CSV header columns locally.' },
          { step: 3, title: 'Download CSV table', text: 'Open your generated UTF-8 CSV directly in Microsoft Excel, LibreOffice, or Google Sheets.' }
        ],
        features: [
          { title: '💻 Auto Schema Flattening', text: 'Automatically extracts keys from JSON arrays into clean spreadsheet headers.' },
          { title: '🔒 Zero API Dump Leaks', text: 'Database exports and logs are parsed strictly in local RAM — never uploaded.' },
          { title: '📊 Excel & Sheets Compatible', text: 'Outputs clean UTF-8 CSV ready for immediate filtering and pivot tables.' }
        ],
        faqs: [
          { q: 'Are nested JSON objects and arrays of objects supported?', a: 'Yes! Flat and nested JSON object arrays are automatically mapped into labeled CSV columns for easy spreadsheet viewing.' },
          { q: 'Is it safe to paste or upload production JSON database exports here?', a: 'Yes. AllConvert parses JSON locally in your browser tab — sensitive records never leave your machine.' },
          { q: 'Can I batch convert multiple JSON files to CSV at once?', a: 'Yes, load multiple .json dumps together, convert in one click, and download everything as a ZIP.' }
        ]
      },
      zh: {
        title: '免费在线 JSON 转 CSV 转换器 — API 数据转表格 | AllConvert',
        metaDescription: '直接在浏览器中将 JSON 数组与 API 导出数据展开为 Excel/Google 表格可用的 CSV 文件。敏感接口数据绝不上传服务器。',
        h1: '免费在线 JSON 转 CSV 转换器',
        subtitle: '在浏览器本地将结构化 JSON 数组与 API 导出文件一键转为清晰的 Excel CSV 表格',
        descriptionParagraphs: [
          '研发、运营与数据分析师经常会从 REST API、日志平台或 NoSQL 数据库拿到原始 .json 数据，虽然适合程序读取，却不方便在 Excel 中筛选、透视或发给业务团队查看。',
          'AllConvert 直接在您设备的浏览器内存中将 JSON 对象数组展开为规范的 CSV 列结构，生产环境日志与业务数据绝不上传至任何外部服务器。'
        ],
        steps: [
          { step: 1, title: '添加 JSON 文件', text: '将一个或多个 .json 数据文件拖入浏览器转换区。' },
          { step: 2, title: '自动解析字段', text: '点击“转换”，系统自动把 JSON 键名映射为 CSV 表头列。' },
          { step: 3, title: '下载 CSV 表格', text: '导出结构化 UTF-8 CSV，直接用 Excel、WPS 或 Google 表格打开分析。' }
        ],
        features: [
          { title: '💻 自动展开数据结构', text: '智能识别对象数组键名并生成整齐的表格表头。' },
          { title: '🔒 接口数据零泄露', text: '数据库导出包与业务 JSON 仅在本地内存处理，全程不上云。' },
          { title: '📊 即开即用表格兼容', text: '标准 UTF-8 CSV 格式，方便立即制作数据透视表与筛选。' }
        ],
        faqs: [
          { q: '支持嵌套对象或对象数组格式的 JSON 吗？', a: '支持。常见对象数组及简单嵌套字段都会被自动平铺映射为清晰的 CSV 表格列。' },
          { q: '在这里转换含敏感业务字段的生产 JSON 安全吗？', a: '完全安全。解析与生成都在您的浏览器本地完成，不会向任何服务器发送数据。' },
          { q: '可以一次把多个 JSON 文件批量转成 CSV 吗？', a: '可以，支持批量拖入多个 .json 文件并一键打包下载 ZIP。' }
        ]
      },
      es: {
        title: 'Convertidor de JSON a CSV en línea gratis — Datos API a tabla | AllConvert',
        metaDescription: 'Convierta matrices JSON y exportaciones API en tablas CSV listas para Excel y Google Sheets directamente en su navegador sin subir datos.',
        h1: 'Convertidor en línea de JSON a CSV',
        subtitle: 'Transforme archivos de datos JSON y volcados de API en tablas CSV compatibles con Excel localmente',
        descriptionParagraphs: [
          'Las exportaciones de APIs REST, registros y bases de datos NoSQL suelen llegar en formato .json, poco práctico para filtrar o analizar rápidamente en hojas de cálculo.',
          'AllConvert aplana los objetos JSON en columnas CSV dentro de la memoria de su navegador, manteniendo registros internos y volcados de producción 100% privados en su equipo.'
        ],
        steps: [
          { step: 1, title: 'Cargue archivos JSON', text: 'Arrastre uno o varios archivos .json desde su ordenador al navegador.' },
          { step: 2, title: 'Aplane la estructura', text: 'Pulse "Convertir" para transformar las claves JSON en encabezados de columna CSV.' },
          { step: 3, title: 'Descargue el CSV', text: 'Abra la tabla CSV UTF-8 directamente en Excel, LibreOffice o Google Sheets.' }
        ],
        features: [
          { title: '💻 Mapeo automático a columnas', text: 'Convierte claves y matrices de objetos JSON en encabezados ordenados.' },
          { title: '🔒 Cero fugas de datos API', text: 'Procesamiento local en RAM sin enviar registros ni dumps a servidores.' },
          { title: '📊 Listo para Excel y Sheets', text: 'CSV UTF-8 limpio preparado para filtros y tablas dinámicas.' }
        ],
        faqs: [
          { q: '¿Admite matrices de objetos y estructuras JSON anidadas?', a: 'Sí, los arreglos de objetos y propiedades anidadas simples se asignan automáticamente a columnas CSV.' },
          { q: '¿Es seguro convertir volcados JSON confidenciales aquí?', a: 'Sí, el parseo se realiza completamente en su propio navegador sin transferencias por internet.' },
          { q: '¿Puedo convertir varios archivos JSON a la vez?', a: 'Sí, procese múltiples archivos .json en lote y descárguelos juntos en un ZIP.' }
        ]
      },
      de: {
        title: 'JSON in CSV konvertieren kostenlos online — API-Daten als Tabelle | AllConvert',
        metaDescription: 'Wandeln Sie JSON-Arrays und API-Exporte direkt im Browser in Excel-kompatible CSV-Tabellen um. 100% lokal ohne Upload sensibler Daten.',
        h1: 'Online JSON zu CSV Konverter',
        subtitle: 'Verwandeln Sie strukturierte JSON-Datensätze lokal im Browser in saubere CSV-Tabellen für Excel',
        descriptionParagraphs: [
          'Exporte aus REST-APIs, Webhooks oder NoSQL-Datenbanken liegen meist im rohen .json-Format vor, das sich für Fachabteilungen nur umständlich direkt in Excel filtern oder auswerten lässt.',
          'AllConvert flacht JSON-Objekt-Arrays direkt im Arbeitsspeicher Ihres Browsers in strukturierte CSV-Spalten ab — vertrauliche Produktivdaten und Logs verlassen niemals Ihren Rechner.'
        ],
        steps: [
          { step: 1, title: 'JSON-Dateien laden', text: 'Ziehen Sie eine oder mehrere .json-Dateien direkt in das Browserfenster.' },
          { step: 2, title: 'Struktur abflachen', text: 'Klicken Sie auf "Konvertieren", um JSON-Schlüssel automatisch als CSV-Spaltenköpfe anzulegen.' },
          { step: 3, title: 'CSV-Tabelle herunterladen', text: 'Öffnen Sie das fertige UTF-8-CSV direkt in Excel, LibreOffice oder Google Sheets.' }
        ],
        features: [
          { title: '💻 Automatisches Spalten-Mapping', text: 'Überführt JSON-Arrays und Objekt-Schlüssel sauber in Tabellenzeilen.' },
          { title: '🔒 Keine Server-Übertragung', text: 'Sensible API-Dumps werden ausschließlich lokal im Browser-RAM geparst.' },
          { title: '📊 Sofort Excel-kompatibel', text: 'Sauberes UTF-8-CSV für schnelle Filter, Sortierung und Pivot-Tabellen.' }
        ],
        faqs: [
          { q: 'Werden verschachtelte JSON-Objekte und Arrays unterstützt?', a: 'Ja, Objekt-Arrays und einfache Verschachtelungen werden automatisch in passende CSV-Spalten überführt.' },
          { q: 'Bleiben interne Produktivdaten beim Konvertieren geheim?', a: 'Ja, AllConvert verarbeitet alle JSON-Daten strikt lokal in Ihrem Browser ohne Netzwerk-Upload.' },
          { q: 'Kann ich mehrere JSON-Dateien im Stapel umwandeln?', a: 'Ja, laden Sie mehrere .json-Dateien gleichzeitig und exportieren Sie alle CSVs als ZIP.' }
        ]
      }
    }
  },
  'pdf-to-txt': {
    slug: 'pdf-to-txt',
    fromFormat: 'PDF',
    toFormat: 'TXT',
    category: 'document',
    title: 'Конвертер PDF в TXT онлайн — Извлечение текста | AllConvert',
    metaDescription: 'Быстро извлекайте чистый текстовый контент из файлов PDF без форматирования.',
    h1: 'Конвертер PDF в TXT онлайн',
    subtitle: 'Извлекайте текстовое содержимое из PDF документов в обычный блокнот TXT',
    descriptionParagraphs: [
      'Вам нужен только текст из книги или отчета PDF? Скопируйте и извлеките всю текстовую информацию в простой текстовый файл TXT.'
    ],
    steps: [
      { step: 1, title: 'Загрузите PDF', text: 'Добавьте документ PDF в область загрузки — данные остаются только у вас.' },
      { step: 2, title: 'Запустите извлечение', text: 'Нажмите «Конвертировать» для чтения текстового слоя со всех страниц документа.' },
      { step: 3, title: 'Скачайте TXT', text: 'Сохраните извлечённый чистый текст в кодировке UTF-8.' }
    ],
    features: [
      { title: '📝 Без мусора', text: 'Только чистый текст в кодировке UTF-8.' }
    ],
    faqs: [
      { q: 'Сработает ли это на сканированных страницах без слоя текста?', a: 'Извлекается текстовый слой документа PDF. Для сканов рекомендуется использовать страницы с поддержкой OCR.' }
    ],
    translations: {
      en: {
        title: 'PDF to TXT Converter Online Free — Extract Plain Text | AllConvert',
        metaDescription: 'Extract clean UTF-8 plain text from PDF books, reports, and contracts directly inside your browser. Zero document uploads, instant batch export.',
        h1: 'Free Online PDF to TXT Converter',
        subtitle: 'Strip formatting and extract clean, searchable UTF-8 plain text from PDF documents locally in your browser',
        descriptionParagraphs: [
          'Need raw text from an e-book, research paper, invoice, or multi-page PDF report without broken line wraps and heavy layout markup? Exporting PDF to plain TXT creates a clean file ready for editors, AI prompts, and scripts.',
          'AllConvert reads the text layer from every page right inside your browser via PDF.js and saves clean UTF-8 .txt files locally — keeping private documents strictly off cloud servers.'
        ],
        steps: [
          { step: 1, title: 'Load PDF documents', text: 'Drop one or more PDF files into the browser — documents stay strictly on your device.' },
          { step: 2, title: 'Extract text layer', text: 'Click "Convert" to read and merge text across all pages locally.' },
          { step: 3, title: 'Download UTF-8 TXT', text: 'Save the clean plain text file or download multiple extracted documents in a ZIP.' }
        ],
        features: [
          { title: '📝 Clean UTF-8 Plain Text', text: 'Removes PDF layout clutter so text pastes cleanly into any code editor or app.' },
          { title: '🔒 Offline-Capable Privacy', text: 'Private contracts, manuscripts, and reports never touch external servers.' },
          { title: '⚡ Multi-Page Batch Read', text: 'Processes long PDF reports in seconds inside browser memory.' }
        ],
        faqs: [
          { q: 'Does PDF to TXT work on scanned image-only PDFs without a text layer?', a: 'Standard extraction reads the embedded PDF text layer directly. For image-only scans without selectable text, OCR recognition is required.' },
          { q: 'Are my PDF files uploaded anywhere to extract text?', a: 'No. PDF.js extracts text locally inside your browser tab with zero server uploads.' },
          { q: 'What character encoding does the downloaded TXT file use?', a: 'AllConvert exports clean UTF-8 plain text so English, Cyrillic, Chinese, and accented European characters display properly everywhere.' }
        ]
      },
      zh: {
        title: '免费在线 PDF 转 TXT 转换器 — 纯文本提取 | AllConvert',
        metaDescription: '直接在浏览器中提取 PDF 电子书、论文与合同中的纯正 UTF-8 文本，去除杂乱排版。敏感文件不上传服务器，支持批量打包导出。',
        h1: '免费在线 PDF 转 TXT 转换器',
        subtitle: '在浏览器本地快速提取 PDF 文档中的文字内容并导出为纯净 UTF-8 TXT 文本文件',
        descriptionParagraphs: [
          '当您只需要从电子书、学术论文、合同或长篇报告中提取纯文字用于笔记整理、脚本处理或文本分析时，转为 .txt 可以彻底摆脱复杂排版与断行干扰。',
          'AllConvert 通过浏览器内置 PDF.js 直接在本地读取 PDF 文本层并输出规范的 UTF-8 TXT 文件，涉密报告与未发表文稿全程不上传任何服务器。'
        ],
        steps: [
          { step: 1, title: '导入 PDF 文件', text: '将一个或多个 PDF 文档拖入上传区，文件全程留在本地设备。' },
          { step: 2, title: '本地提取文字层', text: '点击“转换”，立即在浏览器内按页读取并整理全部文本内容。' },
          { step: 3, title: '下载 UTF-8 TXT', text: '保存纯净文本文件，或将多份文档一键打包为 ZIP 下载。' }
        ],
        features: [
          { title: '📝 纯净 UTF-8 文本', text: '去除多余版式标签，可直接粘贴进记事本、代码编辑器或文档工具。' },
          { title: '🔒 机密文稿不外传', text: '手稿、合同与研究报告仅在本机内存解析，零云端上传。' },
          { title: '⚡ 长文档极速读取', text: '数秒完成上百页 PDF 文本提取并支持批量导出。' }
        ],
        faqs: [
          { q: '没有文字层的纯图片扫描版 PDF 也能直接提取吗？', a: '常规模式读取的是 PDF 内嵌文本层；如果是纯拍照扫描件，则需要配合 OCR 文字识别流程进行提取。' },
          { q: '提取文本时 PDF 文件会上传到服务器吗？', a: '绝对不会。AllConvert 在您的本地浏览器中通过 PDF.js 解析文本，文件不经过任何外部服务器。' },
          { q: '导出的 TXT 文件采用什么字符编码？', a: '统一导出标准 UTF-8 编码，可正确兼容中文、英文及各类符号而不会出现乱码。' }
        ]
      },
      es: {
        title: 'Convertidor de PDF a TXT en línea gratis — Extraer texto plano | AllConvert',
        metaDescription: 'Extraiga texto plano UTF-8 limpio de libros, informes y contratos PDF directamente en su navegador. Sin subir documentos y con exportación por lotes.',
        h1: 'Convertidor en línea de PDF a TXT',
        subtitle: 'Extraiga el contenido textual de sus documentos PDF a archivos de texto plano TXT localmente',
        descriptionParagraphs: [
          '¿Solo necesita el texto sin formato de un libro electrónico, tesis o informe en PDF? Convertir a TXT elimina estilos pesados y facilita copiar, buscar o procesar información en cualquier editor.',
          'AllConvert lee la capa de texto de cada página directamente en su navegador mediante PDF.js y guarda archivos TXT en UTF-8 sin enviar documentos privados a la nube.'
        ],
        steps: [
          { step: 1, title: 'Cargue sus PDF', text: 'Arrastre uno o varios archivos PDF al navegador sin subidas externas.' },
          { step: 2, title: 'Extraiga el texto', text: 'Pulse "Convertir" para leer la capa textual de todas las páginas localmente.' },
          { step: 3, title: 'Descargue el TXT UTF-8', text: 'Guarde su archivo de texto limpio o el lote completo en un ZIP.' }
        ],
        features: [
          { title: '📝 Texto plano UTF-8 limpio', text: 'Sin código de formato ni etiquetas sobrantes para editar al instante.' },
          { title: '🔒 Privacidad total local', text: 'Contratos, manuscritos e informes permanecen en la memoria de su equipo.' },
          { title: '⚡ Lectura rápida multipágina', text: 'Extrae decenas o cientos de páginas en segundos en el navegador.' }
        ],
        faqs: [
          { q: '¿Funciona en PDFs escaneados que solo contienen imágenes?', a: 'La extracción directa lee la capa de texto incrustada del PDF. Para escaneos sin texto seleccionable se requiere reconocimiento OCR.' },
          { q: '¿Se suben mis archivos PDF a servidores remotos?', a: 'Nunca. PDF.js procesa el documento localmente en la memoria de su dispositivo.' },
          { q: '¿Qué codificación utiliza el TXT descargado?', a: 'Se exporta en UTF-8 estándar para mostrar correctamente tildes, eñes y caracteres internacionales.' }
        ]
      },
      de: {
        title: 'PDF in TXT konvertieren kostenlos online — Reintext extrahieren | AllConvert',
        metaDescription: 'Extrahieren Sie sauberen UTF-8-Klartext aus PDF-Büchern, Berichten und Verträgen direkt im Browser. Ohne Dokument-Upload, mit Stapel-Export.',
        h1: 'Online PDF zu TXT Konverter',
        subtitle: 'Lesen Sie den Textinhalt von PDF-Dokumenten lokal im Browser als reinen UTF-8-Text (TXT) aus',
        descriptionParagraphs: [
          'Benötigen Sie aus einem E-Book, Gutachten oder langen PDF-Bericht ausschließlich den reinen Text ohne störende Layout-Formatierung? Der Export nach TXT liefert sofort weiterverarbeitbaren Klartext für Editoren und Skripte.',
          'AllConvert liest die Textebene jeder Seite per PDF.js lokal in Ihrem Browser aus und speichert saubere UTF-8-TXT-Dateien — vertrauliche PDFs verlassen niemals Ihr Gerät.'
        ],
        steps: [
          { step: 1, title: 'PDF-Dateien laden', text: 'Ziehen Sie eine oder mehrere PDF-Dateien direkt in das Browser-Uploadfeld.' },
          { step: 2, title: 'Textebene auslesen', text: 'Klicken Sie auf "Konvertieren", um den Text aller Seiten lokal zusammenzuführen.' },
          { step: 3, title: 'UTF-8-TXT herunterladen', text: 'Speichern Sie die reine Textdatei einzeln oder mehrere Dokumente als ZIP.' }
        ],
        features: [
          { title: '📝 Sauberer UTF-8-Klartext', text: 'Ohne Formatballast — sofort bereit für Texteditoren, Notizen und Analysen.' },
          { title: '🔒 100% lokaler Datenschutz', text: 'Verträge, Manuskripte und Berichte werden niemals auf Server hochgeladen.' },
          { title: '⚡ Schnelle Seitenverarbeitung', text: 'Liest umfangreiche PDF-Dokumente in Sekunden im Browser-RAM aus.' }
        ],
        faqs: [
          { q: 'Funktioniert PDF zu TXT auch bei reinen Bild-Scans ohne Textebene?', a: 'Die direkte Extraktion liest die eingebettete PDF-Textebene aus. Bei reinen Bild-Scans ohne markierbaren Text ist eine OCR-Texterkennung nötig.' },
          { q: 'Werden meine PDF-Dokumente auf einen Server übertragen?', a: 'Nein. PDF.js liest und extrahiert den Text ausschließlich lokal in Ihrem Browser.' },
          { q: 'Welche Zeichenkodierung verwendet die TXT-Datei?', a: 'AllConvert speichert sauberes UTF-8, sodass Umlaute, Eszett und internationale Zeichen überall korrekt erscheinen.' }
        ]
      }
    }
  },
  'pdf-to-word': {
    slug: 'pdf-to-word',
    fromFormat: 'PDF',
    toFormat: 'Word (DOCX)',
    category: 'document',
    title: 'Конвертер PDF в Word (DOCX) — бесплатно и онлайн',
    metaDescription: 'Бесплатный онлайн-конвертер PDF в Word (DOCX). Преобразуйте PDF в редактируемый документ Microsoft Word (.docx) быстро, безопасно и без установки программ.',
    h1: 'Конвертер PDF в Word (DOCX) онлайн',
    subtitle: 'Мгновенное преобразование документов PDF в редактируемые файлы Word (DOCX) с 100% приватностью в браузере',
    descriptionParagraphs: [
      'Конвертируйте PDF в документ Microsoft Word (DOCX) онлайн. Формат DOCX является современным форматом документов Word и поддерживается Microsoft Word, LibreOffice и другими текстовыми редакторами.',
      'AllConvert выполняет конвертацию прямо в вашем браузере с помощью современных веб-технологий. Ваши личные и корпоративные файлы не передаются на сторонние серверы, что гарантирует абсолютную конфиденциальность и мгновенную скорость.'
    ],
    steps: [
      { step: 1, title: 'Загрузите документ PDF', text: 'Перетащите ваш файл PDF в область загрузки или нажмите «Выбрать файлы».' },
      { step: 2, title: 'Выберите формат Word (DOCX)', text: 'Убедитесь, что выбран целевой формат DOCX / Word.' },
      { step: 3, title: 'Скачайте готовый документ', text: 'Нажмите «Конвертировать» и сохраните полученный файл Word.' }
    ],
    features: [
      { title: '🔒 100% Локальный приватный процесс', text: 'Обработка документов происходит исключительно в оперативной памяти вашего браузера.' },
      { title: '✏️ Редактируемый результат', text: 'Преобразуйте текстовый слой PDF в формат Word для удобного редактирования.' },
      { title: '⚡ Мгновенная выгрузка', text: 'Конвертируйте файлы за считанные секунды без подписок, платных тарифов и ограничений.' }
    ],
    faqs: [
      { q: 'Можно ли редактировать полученный файл Word?', a: 'Да, созданный документ DOCX можно открывать и свободно редактировать в Microsoft Word, Google Документах или LibreOffice.' },
      { q: 'Безопасно ли конвертировать личные и финансовые PDF документы?', a: 'Абсолютно! Обработка выполняется 100% локально на вашем устройстве, и файлы не передаются на внешние серверы.' },
      { q: 'Нужно ли платить за конвертацию PDF в Word?', a: 'Нет, сервис AllConvert полностью бесплатен и работает без регистрации.' }
    ],
    translations: {
      en: {
        title: 'PDF to Word (DOCX) Converter Online Free — Private & Editable | AllConvert',
        metaDescription: 'Convert PDF documents into editable Microsoft Word (.docx) files directly in your browser. 100% confidential client-side processing with zero server uploads.',
        h1: 'Free Online PDF to Word (DOCX) Converter',
        subtitle: 'Turn static PDF files into editable Microsoft Word (.docx) documents directly inside your browser with full privacy',
        descriptionParagraphs: [
          'PDF files are designed to lock page layout for viewing and printing, making it frustrating when you need to update contract clauses, fix typos, or reuse text from reports. Converting PDF to Microsoft Word (DOCX) unlocks the document for effortless editing in Word, Google Docs, or LibreOffice.',
          'Unlike cloud PDF tools that upload sensitive contracts, invoices, or resumes to unknown servers, AllConvert parses and builds DOCX files 100% locally in your browser RAM with zero network transfer and zero registration.'
        ],
        steps: [
          { step: 1, title: 'Upload your PDF document', text: 'Drag your PDF contract, report, or resume into the dropzone — it never leaves your device.' },
          { step: 2, title: 'Confirm Word (DOCX) target', text: 'Verify DOCX is selected as the target format and click "Convert".' },
          { step: 3, title: 'Download editable Word file', text: 'Save your newly generated .docx file and start editing immediately in Word or Google Docs.' }
        ],
        features: [
          { title: '🔒 Strict Document Privacy', text: 'Contracts, bank statements, and personal CVs stay exclusively inside your browser RAM.' },
          { title: '✏️ Editable DOCX Output', text: 'Converts PDF text layers into standard .docx paragraphs ready for instant editing.' },
          { title: '⚡ Free & Unlimited Pages', text: 'No page caps, watermarks, email sign-up, or subscription paywalls.' }
        ],
        faqs: [
          { q: 'Can I freely edit the converted Word (.docx) document?', a: 'Yes. The generated DOCX file opens directly in Microsoft Word, Google Docs, Apple Pages, and LibreOffice Writer for full text editing.' },
          { q: 'Is it safe to convert confidential contracts or tax PDFs?', a: 'Yes, 100%. Processing takes place strictly on your device via client-side libraries — zero bytes of your PDF are uploaded online.' },
          { q: 'What if my PDF is a scanned photo without selectable text?', a: 'Standard conversion extracts the embedded text layer. If your PDF is purely scanned images, built-in OCR or text-layer PDFs give the best editable output.' }
        ]
      },
      zh: {
        title: '免费在线 PDF 转 Word (DOCX) 转换器 — 本地隐私安全 | AllConvert',
        metaDescription: '直接在浏览器本地将 PDF 文档转换为可编辑的 Microsoft Word (.docx) 文件。合同、简历绝不上传服务器，免费无页数限制。',
        h1: '免费在线 PDF 转 Word (DOCX) 转换器',
        subtitle: '在浏览器本地将只读 PDF 快速转换为可自由编辑的 Word (.docx) 文档，100% 守护文档机密',
        descriptionParagraphs: [
          'PDF 格式会锁定版面以保证阅读与打印一致，但当需要修改合同条款、更新简历或复用报告文字时非常不便。将 PDF 转换为 Microsoft Word (DOCX) 可让您直接在 Word、WPS 或 Google 文档中自由修改内容。',
          '不同于需要将机密文档上传至云端服务器的在线工具，AllConvert 完全在您设备的浏览器内存中解析并生成 .docx 文件，全程断网级隐私保护，且无需注册或付费。'
        ],
        steps: [
          { step: 1, title: '导入 PDF 文档', text: '将 PDF 合同、报告或电子书拖放到页面上方区域，文件全程留在本地。' },
          { step: 2, title: '确认目标为 Word (DOCX)', text: '确认输出格式为 Word (DOCX)，然后点击“转换”开始解析文本层。' },
          { step: 3, title: '下载可编辑 DOCX', text: '立即保存生成的 .docx 文档，随时在 Word 或 WPS 中开启编辑。' }
        ],
        features: [
          { title: '🔒 机密文件绝不外传', text: '合同、财务报表与个人简历仅在本地内存处理，彻底杜绝泄露风险。' },
          { title: '✏️ 生成可编辑 DOCX', text: '精准提取 PDF 文本层并构建为标准 .docx 段落，方便快速改稿。' },
          { title: '⚡ 免费无水印限制', text: '不限制页数、不加水印，也无需登录账号或开通会员。' }
        ],
        faqs: [
          { q: '转换出来的 Word (.docx) 文件可以直接修改文字吗？', a: '可以。生成的标准 .docx 文档支持在 Microsoft Word、WPS Office、Google 文档与 LibreOffice 中自由编辑。' },
          { q: '转换财务报表或保密合同安全吗？', a: '100% 安全。AllConvert 通过前端浏览器直接完成解析与封装，您的 PDF 不会经过任何外部服务器。' },
          { q: '纯图片扫描版 PDF 能转成可编辑文字吗？', a: '普通转换提取的是 PDF 内置文本层；若原件是纯照片扫描件且无文字层，建议结合文字识别（OCR）处理。' }
        ]
      },
      es: {
        title: 'Convertidor de PDF a Word (DOCX) en línea gratis — Seguro y editable | AllConvert',
        metaDescription: 'Convierta documentos PDF en archivos editables de Microsoft Word (.docx) directamente en el navegador. 100% privado y sin subir documentos a la nube.',
        h1: 'Convertidor en línea de PDF a Word (DOCX)',
        subtitle: 'Transforme archivos PDF estáticos en documentos Word (.docx) editables directamente en su navegador con privacidad total',
        descriptionParagraphs: [
          'El formato PDF bloquea el diseño para lectura e impresión, lo que dificulta corregir erratas, actualizar currículums o editar cláusulas de un contrato. Convertir PDF a Microsoft Word (DOCX) devuelve el control completo sobre el texto.',
          'A diferencia de los servicios en la nube que suben sus documentos confidenciales a servidores externos, AllConvert procesa y genera el archivo .docx al 100% en la memoria RAM de su dispositivo, gratis y sin registro.'
        ],
        steps: [
          { step: 1, title: 'Cargue su documento PDF', text: 'Arrastre su contrato, factura o informe PDF al convertidor sin subirlo a internet.' },
          { step: 2, title: 'Confirme Word (DOCX)', text: 'Verifique que Word (DOCX) esté seleccionado como formato de salida y pulse "Convertir".' },
          { step: 3, title: 'Descargue el archivo Word', text: 'Guarde el documento .docx resultante para editarlo libremente en Word o Google Docs.' }
        ],
        features: [
          { title: '🔒 Confidencialidad absoluta', text: 'Sus contratos y documentos financieros nunca salen de la memoria de su navegador.' },
          { title: '✏️ Texto totalmente editable', text: 'Extrae la capa de texto del PDF a párrafos estándar de Microsoft Word (.docx).' },
          { title: '⚡ Sin marcas de agua ni límites', text: 'Convierta gratis sin límites de páginas ni suscripciones de pago.' }
        ],
        faqs: [
          { q: '¿Podré editar libremente el documento Word generado?', a: 'Sí, el archivo .docx creado se abre y edita sin restricciones en Microsoft Word, Google Docs y LibreOffice Writer.' },
          { q: '¿Es seguro convertir contratos o PDFs bancarios en AllConvert?', a: 'Sí, al 100%. La conversión se ejecuta íntegramente en su equipo sin enviar ni almacenar ningún archivo en servidores.' },
          { q: '¿Funciona con archivos PDF escaneados como imagen?', a: 'La conversión estándar lee la capa de texto del PDF; para escaneos sin texto seleccionable se requiere reconocimiento OCR.' }
        ]
      },
      de: {
        title: 'PDF in Word (DOCX) umwandeln kostenlos online — Privat & editierbar | AllConvert',
        metaDescription: 'Wandeln Sie PDF-Dateien direkt im Browser in bearbeitbare Microsoft Word (.docx) Dokumente um. 100% lokal ohne Cloud-Upload.',
        h1: 'Kostenloser Online PDF zu Word (DOCX) Konverter',
        subtitle: 'Machen Sie starre PDF-Dokumente direkt im Browser zu frei bearbeitbaren Word-Dateien (.docx) — völlig privat',
        descriptionParagraphs: [
          'PDF-Dateien frieren das Seitenlayout für Druck und Ansicht ein — Texte, Verträge oder Lebensläufe lassen sich darin kaum direkt überarbeiten. Durch die Konvertierung in Microsoft Word (DOCX) bearbeiten Sie Inhalte wieder mühelos in Word, Google Docs oder LibreOffice.',
          'Während herkömmliche Online-Konverter vertrauliche Unterlagen auf fremde Server hochladen, erstellt AllConvert die .docx-Datei zu 100% lokal im Arbeitsspeicher Ihres Browsers — kostenlos und ohne Registrierung.'
        ],
        steps: [
          { step: 1, title: 'PDF-Dokument laden', text: 'Ziehen Sie Ihre PDF-Datei in den Upload-Bereich — sie verlässt niemals Ihren Computer.' },
          { step: 2, title: 'Word (DOCX) bestätigen', text: 'Prüfen Sie, ob Word (DOCX) als Zielformat gewählt ist, und klicken Sie auf "Konvertieren".' },
          { step: 3, title: 'Fertiges DOCX herunterladen', text: 'Speichern Sie das neue .docx-Dokument und bearbeiten Sie es direkt in Word oder LibreOffice.' }
        ],
        features: [
          { title: '🔒 Strenger Datenschutz', text: 'Verträge, Rechnungen und Lebensläufe bleiben ausschließlich im RAM Ihres Geräts.' },
          { title: '✏️ Bearbeitbares Word-Format', text: 'Überträgt PDF-Textebenen sauber in standardkonforme .docx-Absätze.' },
          { title: '⚡ Kostenlos ohne Seitenlimit', text: 'Keine Wasserzeichen, keine Registrierung und keine versteckten Bezahlschranken.' }
        ],
        faqs: [
          { q: 'Kann ich die erstellte Word-Datei (.docx) frei bearbeiten?', a: 'Ja, das erzeugte .docx-Dokument lässt sich in Microsoft Word, Google Docs und LibreOffice Writer vollständig editieren.' },
          { q: 'Ist die Umwandlung vertraulicher PDFs auf AllConvert sicher?', a: 'Ja, zu 100%. Alle Verarbeitungsschritte laufen lokal in Ihrem Browser ohne jeglichen Upload an externe Server.' },
          { q: 'Was passiert bei gescannten PDF-Seiten ohne Textebene?', a: 'Die Standardkonvertierung liest die vorhandene Textebene aus. Reine Bild-Scans ohne Textschicht erfordern eine OCR-Texterkennung.' }
        ]
      }
    }
  }
};

/**
 * Parses a slug like "heic-to-jpg" or "png-to-jpg" or "mp4-to-mp3".
 * Falls back to dynamic generic data if not in POPULAR_SEO_ROUTES.
 */
export function getSeoPageDataBySlug(slug: string): SeoConversionRoute {
  const normalizedSlug = slug.toLowerCase().trim();
  
  if (POPULAR_SEO_ROUTES[normalizedSlug]) {
    return POPULAR_SEO_ROUTES[normalizedSlug];
  }

  // Parse "from-to-to" e.g., "heic-to-jpg" or "heic-v-jpg" or "heic-in-jpg"
  const parts = normalizedSlug.split(/[-_](?:to|v|in|vinto)[-_]/);
  let from = 'FILE';
  let to = 'JPG';

  if (parts.length === 2) {
    from = parts[0].toUpperCase();
    to = parts[1].toUpperCase();
  } else {
    // Try simple split by "-" if exactly 2 parts
    const simple = normalizedSlug.split('-');
    if (simple.length === 2) {
      from = simple[0].toUpperCase();
      to = simple[1].toUpperCase();
    }
  }

  // Deduce category
  let category: ConversionCategory = 'image';
  const audioExts = ['MP3', 'WAV', 'OGG', 'FLAC', 'AAC', 'M4A', 'OPUS', 'WMA', 'AIFF'];
  const videoExts = ['MP4', 'WEBM', 'AVI', 'MOV', 'MKV', 'WMV', 'FLV', '3GP', 'GIF'];
  const docExts = ['PDF', 'TXT', 'DOCX', 'XLSX', 'EPUB', 'HTML', 'JSON', 'CSV'];

  if (audioExts.includes(from) || audioExts.includes(to)) category = 'audio';
  else if (videoExts.includes(from) || videoExts.includes(to)) category = 'video';
  else if (docExts.includes(from) || docExts.includes(to)) category = 'document';

  return {
    slug: normalizedSlug,
    fromFormat: from,
    toFormat: to,
    category,
    title: `Конвертер ${from} в ${to} онлайн бесплатно — AllConvert`,
    metaDescription: `Быстрый и бесплатный онлайн конвертер ${from} в ${to}. Конвертируйте файлы ${from} в ${to} прямо в браузере без потери качества и без серверов.`,
    h1: `Онлайн конвертер ${from} в ${to}`,
    subtitle: `Преобразуйте файлы ${from} в формат ${to} мгновенно и безопасно прямо в вашем браузере`,
    descriptionParagraphs: [
      `Сервис AllConvert позволяет преобразовать файлы ${from} в формат ${to} без установки тяжелого программного обеспечения. Все операции выполняются локально в вашем веб-браузере.`,
      `Ваши данные остаются в полной безопасности, так как не передаются на внешние серверы.`
    ],
    steps: [
      { step: 1, title: `Загрузите ${from}`, text: `Выберите или перетащите файлы ${from} в окно конвертера.` },
      { step: 2, title: `Укажите формат ${to}`, text: `Формат ${to} выбран по умолчанию. При необходимости подстройте параметры.` },
      { step: 3, title: `Скачайте результат`, text: `Сохраните готовые файлы ${to} на ваш компьютер или телефон.` }
    ],
    features: [
      { title: '⚡ Высокая скорость', text: 'Обработка без ожидания загрузки на сервер.' },
      { title: '🔒 Приватность', text: 'Конвертация производится на стороне клиента в браузере.' }
    ],
    faqs: [
      { q: `Как конвертировать ${from} в ${to}?`, a: `Просто перетащите файл ${from} в поле загрузки, выберите ${to} и нажмите «Скачать».` },
      { q: 'Нужно ли платить за использование?', a: 'Нет, AllConvert полностью бесплатен и не требует регистрации.' }
    ]
  };
}

export function getLocalizedSeoRoute(route: SeoConversionRoute, langCode: string): SeoConversionRoute {
  const supported = ['ru', 'en', 'zh', 'es', 'de'];
  // Fallback to English if non-Russian language is selected and not directly mapped
  const lang = supported.includes(langCode) ? langCode : (langCode === 'ru' ? 'ru' : 'en');

  if (lang === 'ru') {
    return route;
  }

  const from = route.fromFormat;
  const to = route.toFormat;

  const templates: Record<string, {
    title: string;
    metaDescription: string;
    h1: string;
    subtitle: string;
    descriptionParagraphs: string[];
    steps: { step: number; title: string; text: string }[];
    features: { title: string; text: string }[];
    faqs: { q: string; a: string }[];
  }> = {
    en: {
      title: `Online ${from} to ${to} Converter — Fast & Free | AllConvert`,
      metaDescription: `Free online ${from} to ${to} converter. Convert your ${from} files to ${to} directly in your browser without quality loss or server uploads.`,
      h1: `Online ${from} to ${to} Converter`,
      subtitle: `Instant conversion of ${from} files to ${to} format with 100% in-browser privacy (zero server uploads)`,
      descriptionParagraphs: [
        `The ${from} format is widely used, but converting to ${to} ensures maximum compatibility across all devices and operating systems. AllConvert allows you to convert ${from} to ${to} instantly inside your browser using WebAssembly technology.`,
        `Your personal files never leave your device memory, guaranteeing 100% confidentiality, zero tracking, and ultra-fast processing speed.`
      ],
      steps: [
        { step: 1, title: `Select or drop ${from} files`, text: `Drag & drop your ${from} files into the dropzone or click "Choose Files".` },
        { step: 2, title: `Configure ${to} settings`, text: `Verify that ${to} is selected as the target format and adjust quality if needed.` },
        { step: 3, title: `Convert & Download ${to}`, text: `Click "Convert" to process files instantly and save them individually or as a ZIP archive.` }
      ],
      features: [
        { title: '🔒 100% In-Browser Privacy', text: 'Processing is executed locally inside your browser memory. Your files never leave your device.' },
        { title: '⚡ Fast Batch Processing', text: 'Convert dozens of files at once without limits and download them in a single ZIP archive.' },
        { title: '🎯 High Quality Output', text: 'Preserves maximum detail, clarity, and original media quality parameters.' }
      ],
      faqs: [
        { q: `How does the online ${from} to ${to} conversion work?`, a: `Conversion runs directly inside your web browser using WebAssembly and WebCodecs technology. Your files are never uploaded to any external servers.` },
        { q: `Is it safe to convert ${from} files on AllConvert?`, a: `Yes, 100%. All files are processed strictly locally on your computer or phone. Nobody else can access or view your files.` },
        { q: `Can I convert multiple ${from} files at once?`, a: `Yes, AllConvert supports unlimited batch conversion and allows you to download all converted files in one ZIP archive.` }
      ]
    },
    zh: {
      title: `在线 ${from} 转 ${to} 转换器 — 快速且免费 | AllConvert`,
      metaDescription: `免费在线 ${from} 转 ${to} 转换器。在浏览器中直接将 ${from} 文件转换为 ${to} 格式，无质量损失，无服务器上传。`,
      h1: `在线 ${from} 转 ${to} 转换器`,
      subtitle: `将 ${from} 文件瞬间转换为 ${to} 格式，100% 浏览器本地处理（零服务器上传，保护隐私）`,
      descriptionParagraphs: [
        `${from} 格式被广泛使用，但转换为 ${to} 格式可确保在所有设备和操作系统上的最佳兼容性。AllConvert 允许您通过 WebAssembly 技术在浏览器内部瞬间完成 ${from} 到 ${to} 的转换。`,
        `您的文件绝不会离开您的设备内存，从而保障 100% 的隐私安全、零数据追踪和极速转换体验。`
      ],
      steps: [
        { step: 1, title: `选择或拖放 ${from} 文件`, text: `将您的 ${from} 文件拖入上传区域，或点击“选择文件”按钮。` },
        { step: 2, title: `确认 ${to} 参数`, text: `确认目标格式为 ${to}，必要时可在设置中微调质量与比特率。` },
        { step: 3, title: `转换并下载 ${to}`, text: `点击“转换”，即可单独或打包为 ZIP 压缩包快速保存您的 ${to} 文件。` }
      ],
      features: [
        { title: '🔒 100% 本地极速隐私', text: '所有转换均在您的浏览器内存中本地执行，文件绝不会上传或离开您的设备。' },
        { title: '⚡ 批量高效转换', text: '一键同时转换数十个文件，无数量限制，并可直接打包导出为 ZIP。' },
        { title: '🎯 高清品质输出', text: '最大程度保留原文件的细节、清晰度与音视频品质参数。' }
      ],
      faqs: [
        { q: `${from} 转 ${to} 的在线转换是如何工作的？`, a: `转换直接在您的 Web 浏览器中使用 WebAssembly 与 WebCodecs 技术完成。您的文件绝对不会上传到任何外部服务器。` },
        { q: `在 AllConvert 上转换 ${from} 文件安全吗？`, a: `是的，绝对安全。所有文件均仅在您的电脑或手机本地处理。除了您自己之外，没有人能访问或查看您的文件。` },
        { q: `我可以一次转换多个 ${from} 文件吗？`, a: `可以，AllConvert 支持无限制批量上传转换，并支持一键下载包含所有已完成文件的 ZIP 包。` }
      ]
    },
    es: {
      title: `Convertidor de ${from} a ${to} en línea gratis | AllConvert`,
      metaDescription: `Convertidor en línea gratuito de ${from} a ${to}. Convierta sus archivos ${from} a ${to} directamente en el navegador sin pérdida de calidad ni carga en el servidor.`,
      h1: `Convertidor en línea de ${from} a ${to}`,
      subtitle: `Conversión instantánea de archivos ${from} a formato ${to} con 100% de privacidad en el navegador (sin cargas en el servidor)`,
      descriptionParagraphs: [
        `El formato ${from} se utiliza ampliamente, pero convertirlo a ${to} garantiza la máxima compatibilidad en todos los dispositivos y sistemas operativos. AllConvert le permite convertir ${from} a ${to} al instante dentro de su navegador mediante tecnología WebAssembly.`,
        `Sus archivos personales nunca salen de la memoria de su dispositivo, lo que garantiza una confidencialidad del 100%, cero seguimiento y una velocidad ultra rápida.`
      ],
      steps: [
        { step: 1, title: `Seleccione o arrastre archivos ${from}`, text: `Arrastre sus archivos ${from} a la zona de carga o haga clic en "Elegir Archivos".` },
        { step: 2, title: `Configure los ajustes para ${to}`, text: `Verifique que ${to} esté seleccionado como formato de destino y ajuste la calidad si es necesario.` },
        { step: 3, title: `Convertir y Descargar ${to}`, text: `Haga clic en "Convertir" para procesar archivos e instantáneamente guardarlos individualmente o en ZIP.` }
      ],
      features: [
        { title: '🔒 100% Privacidad en navegador', text: 'El procesamiento se ejecuta localmente en la memoria del navegador. Sus archivos nunca salen de su dispositivo.' },
        { title: '⚡ Procesamiento en lote rápido', text: 'Convierta docenas de archivos a la vez sin límites y descárguelos en un solo archivo ZIP.' },
        { title: '🎯 Calidad de salida superior', text: 'Conserva el máximo detalle, claridad y parámetros de calidad originales.' }
      ],
      faqs: [
        { q: `¿Cómo funciona la conversión en línea de ${from} a ${to}?`, a: `La conversión se ejecuta directamente en su navegador web utilizando tecnología WebAssembly. Sus archivos nunca se cargan en servidores externos.` },
        { q: `¿Es seguro convertir archivos ${from} en AllConvert?`, a: `Sí, 100% seguro. Todos los archivos se procesan estrictamente de forma local en su ordenador o teléfono. Nadie más tiene acceso a sus datos.` },
        { q: `¿Puedo convertir varios archivos ${from} a la vez?`, a: `Sí, AllConvert admite conversión en lote ilimitada y le permite descargar todos los archivos en un solo ZIP.` }
      ]
    },
    de: {
      title: `Kostenloser Online-${from}-zu-${to}-Konverter | AllConvert`,
      metaDescription: `Kostenloser Online-${from}-zu-${to}-Konverter. Konvertieren Sie Ihre ${from}-Dateien direkt im Browser in ${to} ohne Qualitätsverlust und ohne Server-Upload.`,
      h1: `Online-${from}-zu-${to}-Konverter`,
      subtitle: `Sofortige Konvertierung von ${from}-Dateien in das ${to}-Format mit 100% Browser-Datenschutz (ohne Server-Upload)`,
      descriptionParagraphs: [
        `Das Format ${from} ist weit verbreitet, aber die Konvertierung in ${to} gewährleistet maximale Kompatibilität auf allen Geräten und Betriebssystemen. AllConvert ermöglicht Ihnen die sofortige Konvertierung von ${from} in ${to} direkt im Browser über WebAssembly-Technologie.`,
        `Ihre persönlichen Dateien verlassen niemals den Speicher Ihres Geräts. Das garantiert 100% Vertraulichkeit und maximale Geschwindigkeit.`
      ],
      steps: [
        { step: 1, title: `${from}-Dateien auswählen oder ablegen`, text: `Ziehen Sie Ihre ${from}-Dateien in den Bereich oder klicken Sie auf "Dateien auswählen".` },
        { step: 2, title: `Einstellungen für ${to} anpassen`, text: `Stellen Sie sicher, dass ${to} als Zielformat ausgewählt ist, und passen Sie bei Bedarf die Qualität an.` },
        { step: 3, title: `Konvertieren & ${to} herunterladen`, text: `Klicken Sie auf "Konvertieren", um Dateien verarbeiten zu lassen und einzeln oder als ZIP zu speichern.` }
      ],
      features: [
        { title: '🔒 100% Browser-Datenschutz', text: 'Die Verarbeitung erfolgt lokal in Ihrem Browser. Ihre Dateien verlassen niemals Ihr Gerät.' },
        { title: '⚡ Schnelle Stapelverarbeitung', text: 'Konvertieren Sie Dutzende von Dateien gleichzeitig ohne Einschränkungen und laden Sie diese als ZIP herunter.' },
        { title: '🎯 Höchste Ausgabequalität', text: 'Bewahrt maximale Details, Klarheit und originale Qualitätsparameter.' }
      ],
      faqs: [
        { q: `Wie funktioniert die Online-Konvertierung von ${from} in ${to}?`, a: `Die Konvertierung läuft direkt in Ihrem Browser mithilfe von WebAssembly. Ihre Dateien werden niemals auf externe Server hochgeladen.` },
        { q: `Ist es sicher, ${from}-Dateien auf AllConvert zu konvertieren?`, a: `Ja, absolut. Alle Dateien werden streng lokal auf Ihrem Computer oder Telefon verarbeitet. Niemand sonst hat Zugriff auf Ihre Daten.` },
        { q: `Kann ich mehrere ${from}-Dateien gleichzeitig konvertieren?`, a: `Ja, AllConvert unterstützt unbegrenzte Stapelverarbeitung und ermöglicht den Download aller Dateien in einem ZIP-Archiv.` }
      ]
    },
    fr: {
      title: `Convertisseur ${from} en ${to} en ligne gratuit | AllConvert`,
      metaDescription: `Convertisseur en ligne gratuit de ${from} en ${to}. Convertissez vos fichiers ${from} en ${to} directement dans votre navigateur sans perte de qualité ni envoi sur un serveur.`,
      h1: `Convertisseur en ligne ${from} en ${to}`,
      subtitle: `Conversion instantanée des fichiers ${from} au format ${to} avec 100% de confidentialité dans le navigateur (zéro envoi sur serveur)`,
      descriptionParagraphs: [
        `Le format ${from} est très répandu, mais la conversion vers ${to} garantit une compatibilité maximale sur tous les appareils et systèmes d'exploitation. AllConvert vous permet de convertir ${from} en ${to} instantanément dans votre navigateur via la technologie WebAssembly.`,
        `Vos fichiers personnels ne quittent jamais la mémoire de votre appareil, garantissant 100% de confidentialité et une vitesse ultra-rapide.`
      ],
      steps: [
        { step: 1, title: `Sélectionnez ou déposez des fichiers ${from}`, text: `Glissez-déposez vos fichiers ${from} dans la zone de dépôt ou cliquez sur « Choisir des fichiers ».` },
        { step: 2, title: `Configurez les paramètres ${to}`, text: `Vérifiez que ${to} est sélectionné comme format cible et ajustez la qualité si nécessaire.` },
        { step: 3, title: `Convertir & Télécharger ${to}`, text: `Cliquez sur « Convertir » et enregistrez vos fichiers ${to} individuellement ou en archive ZIP.` }
      ],
      features: [
        { title: '🔒 100% Confidentialité locale', text: 'Le traitement est exécuté localement dans votre navigateur. Vos fichiers ne quittent jamais votre appareil.' },
        { title: '⚡ Traitement en lot rapide', text: 'Convertissez des dizaines de fichiers à la fois sans limite et téléchargez-les dans une archive ZIP.' },
        { title: '🎯 Qualité de sortie supérieure', text: 'Conserve le maximum de détails, de clarté et de paramètres de qualité d\'origine.' }
      ],
      faqs: [
        { q: `Comment fonctionne la conversion en ligne de ${from} en ${to} ?`, a: `La conversion s'exécute directement dans votre navigateur grâce aux technologies WebAssembly. Vos fichiers ne sont jamais envoyés vers des serveurs externes.` },
        { q: `Est-ce sûr de convertir des fichiers ${from} sur AllConvert ?`, a: `Oui, absolument. Tous les fichiers sont traités strictement en local sur votre ordinateur ou téléphone. Personne d'autre n'a accès à vos données.` },
        { q: `Puis-je convertir plusieurs fichiers ${from} à la fois ?`, a: `Oui, AllConvert prend en charge la conversion par lot illimitée et vous permet de tout télécharger dans un seul fichier ZIP.` }
      ]
    }
  };

  const localized = templates[lang] || templates.en;
  const custom = route.translations?.[lang];

  return {
    ...route,
    title: custom?.title ?? localized.title,
    metaDescription: custom?.metaDescription ?? localized.metaDescription,
    h1: custom?.h1 ?? localized.h1,
    subtitle: custom?.subtitle ?? localized.subtitle,
    descriptionParagraphs: custom?.descriptionParagraphs ?? localized.descriptionParagraphs,
    steps: custom?.steps ?? localized.steps,
    features: custom?.features ?? localized.features,
    faqs: custom?.faqs ?? localized.faqs
  };
}

