export type LanguageCode = 'ru' | 'en' | 'es' | 'de' | 'zh';

export interface TranslationDictionary {
  appName: string;
  appSub: string;
  noAuthBadge: string;
  noAuthTitle: string;
  noAuthDesc: string;
  localProcessTitle: string;
  localProcessDesc: string;
  magicTitle: string;
  magicDesc: string;
  unlimitedTitle: string;
  unlimitedDesc: string;
  history: string;
  settings: string;
  theme: string;
  language: string;
  selectFiles: string;
  selectedCount: (count: number) => string;
  selectAll: string;
  deselectAll: string;
  clearSelection: string;
  applyFormat: string;
  convertSelected: (count: number) => string;
  deleteSelected: (count: number) => string;
  cancelSelected: (count: number) => string;
  downloadSelected: (count: number) => string;
  convertAll: (count: number) => string;
  cancelAll: (count: number) => string;
  conversionCancelledToast: (count: number) => string;
  downloadAllZip: (count: number) => string;
  searchPlaceholder: string;
  clearSearch: string;
  sectorAll: string;
  sectorAudio: string;
  sectorVideo: string;
  sectorImage: string;
  sectorDoc: string;
  badgeAllInOne: string;
  quickTarget: string;
  mainH1: string;
  mainSubtitle: string;
  dropzoneHint: string;
  dropTitle: string;
  dropSubtitlePrefix: string;
  dropSubtitleSuffix: string;
  chooseFilesBtn: string;
  clipboardActive: string;
  privacy100: string;
  magicByte: string;
  unlimitedSize: string;
  noGoogleAuth: string;
  zeroTelemetry: string;
  private100: string;
  ffmpegEngineDesc: string;
  privacyPolicy: string;
  termsOfService: string;
  aboutUsAndContacts: string;
  aboutPageTitle: string;
  aboutPageHeading: string;
  aboutPageDesc: string;
  aboutGoalTitle: string;
  aboutGoalDesc: string;
  contactHeading: string;
  contactDesc: string;
  contactEmailLabel: string;
  zeroServerUploads: string;
  legalPrivacyContent1: string;
  legalPrivacyContent2: string;
  legalPrivacyContent3: string;
  legalPrivacyContent4: string;
  legalPrivacyContent5: string;
  legalPrivacyContent6: string;
  legalPrivacyContent7: string;
  legalTermsContent1: string;
  legalTermsContent2: string;
  legalTermsContent3: string;
  legalTermsContent4: string;
  legalTermsContent5: string;
  legalTermsContent6: string;
  legalTermsContent7: string;
  aboutAdv1Title: string;
  aboutAdv1Desc: string;
  aboutAdv2Title: string;
  aboutAdv2Desc: string;
  understoodBtn: string;
  linkCopied: string;
  // Guide Modal & Page
  guideTitle: string;
  guideSub: string;
  guidePrivacyTitle: string;
  guidePrivacyDesc: string;
  guideWasmBadge: string;
  guideStepsTitle: string;
  guideStep1Title: string;
  guideStep1Desc: string;
  guideStep1Sub: string;
  guideStep2Title: string;
  guideStep2Desc: string;
  guideStep2Sub: string;
  guideStep3Title: string;
  guideStep3Desc: string;
  guideStep3Sub: string;
  guideSectorsTitle: string;
  guideSectorsItem1Title: string;
  guideSectorsItem1: string;
  guideSectorsItem2Title: string;
  guideSectorsItem2: string;
  guideSectorsItem3Title: string;
  guideSectorsItem3: string;
  guideSmartBatchTitle: string;
  guideSmartBatchSub: string;
  guideSmartBatchDesc: string;
  guideCategoryImages: string;
  guideCategoryVideo: string;
  guideCategoryAudio: string;
  guideCategoryDocs: string;
  guideOverwriteWarningTitle: string;
  guideOverwriteWarningDesc: string;
  guideZipTitle: string;
  guideZipDesc: string;
  guideRecommendedSizesTitle: string;
  guideRecommendedSizesDesc: string;
  guideSizeImagesDocs: string;
  guideSizeAudio: string;
  guideSizeVideo: string;
  guideFormatsTitle: string;
  guideNoAuth: string;
  guideBtn: string;
  guideCtaTitle: string;
  startConvertingNow: string;
  shareSiteBtn: string;
  shareFileTitle: string;
  shareFileDesc: string;
  shareFileNativeBtn: string;
  shareFileLocalNote: string;
  bookmarkBtn: string;
  bookmarkToast: string;
  onlineConverterBadge: string;
  aboutFormatTitle: (from: string, to: string) => string;
  howToConvertStepsTitle: (from: string, to: string) => string;
  faqTitle: string;
  homeBreadcrumb: string;
  converterBreadcrumb: string;
  footerDesc: string;
  footerCopyright: string;
  privacyPrinciple: string;
  privacySec1Title: string;
  privacySec1Text: string;
  privacySec2Title: string;
  privacySec2Text: string;
  privacySec3Title: string;
  privacySec3Text: string;
  privacySec4Title: string;
  privacySec5Title: string;
  privacySec6Title: string;
  privacySec7Title: string;
  termsSec1Title: string;
  termsSec1Text: string;
  termsSec2Title: string;
  termsSec2Text: string;
  termsSec3Title: string;
  termsSec3Text: string;
  termsSec4Title: string;
  termsSec4Text: string;
  termsSec5Title: string;
  termsSec6Title: string;
  termsSec7Title: string;
  queueSearchPlaceholder: string;
  queueClearSearch: string;
  queueNoFilesFound: (query: string) => string;
  queueSortLabel: string;
  queueSortDate: string;
  queueSortName: string;
  queueSortSize: string;
  queueSortStatus: string;
  queueSortFormat: string;
  queueFilesCount: (count: number) => string;
  queueTableHeaderInfo: string;
  queueTableHeaderOrig: string;
  queueTableHeaderTarget: string;
  queueTableHeaderStatus: string;
  queueTableHeaderActions: string;
  queueConvertAction: string;
  queueCancelAction: string;
  queueDownloadAction: string;
  queueRetryAction: string;
  queueReconvertTooltip: string;
  queuePreviewTooltip: string;
  queueShareTooltip: string;
  queueDeleteTooltip: string;
  queueCancelTooltip: string;
  queueSavedToDisk: string;
  queueSavedToDiskTooltip: string;
  queueOpenFolder: string;
  queueOpenFolderTooltip: string;
  queueOpenFolderFallbackToast: string;
  queueItemDuration: (duration: string) => string;
  queueTotalTime: (duration: string) => string;
  queueDiskStreamLabel: string;
  queuePageSettingsTooltip: string;
  queueClearCompleted: string;
  queueClearAll: string;
  queueReady: string;
  queueConverting: string;
  queueConverted: string;
  queueFailed: string;
  statusConverted: string;
  convertedCount: (count: number) => string;
  queueOverallProgress: string;
  queueFilesProcessed: (processed: number, total: number, completed: number) => string;
  queueConvertingFile: (name: string, progress: number, statusText: string) => string;
  queueAllProcessed: string;
  queueReadyStatus: string;
  popularDirectionsTitle: string;
  toDirection: (from: string, to: string) => string;
  audioSuffix: string;
  faviconSuffix: string;
  infoWhyBadge: string;
  infoWhyTitle: string;
  infoWhyDesc: string;
  infoBenefit1Title: string;
  infoBenefit1Desc: string;
  infoBenefit1Badge: string;
  infoBenefit2Title: string;
  infoBenefit2Desc: string;
  infoBenefit2Badge: string;
  infoBenefit3Title: string;
  infoBenefit3Desc: string;
  infoBenefit3Badge: string;
  infoStepsBadge: string;
  infoStepsTitle: string;
  infoStepsDesc: string;
  infoStep1Title: string;
  infoStep1Desc: string;
  infoStep2Title: string;
  infoStep2Desc: string;
  infoStep3Title: string;
  infoStep3Desc: string;
  infoFaqBadge: string;
  infoFaqTitle: string;
  infoFaqDesc: string;
  infoFaqQ1: string;
  infoFaqA1: string;
  infoFaqQ2: string;
  infoFaqA2: string;
  infoFaqQ3: string;
  infoFaqA3: string;
  infoFaqQ4: string;
  infoFaqA4: string;
  formatsCatalogLink: string;
  formatsCatalogTitle: string;
  formatsCatalogSubtitle: string;
  formatsCatalogBreadcrumb: string;
  relatedDirectionsTitle: string;
  allFormatsCta: string;
  supportedFormatsLabel: string;
  formatsMatrixSourceLabel: string;
  formatsMatrixTargetLabel: string;
  formatsMatrixToolsTitle: string;
  openConverterLabel: string;
  mobileQueueJumpCta: (count: number) => string;
}

const ruDict: TranslationDictionary = {
    appName: 'AllConvert',
    appSub: 'Бесплатный онлайн-конвертер файлов',
    noAuthBadge: '100% Анонимно • Без регистрации',
    noAuthTitle: 'Без Регистрации и Аккаунтов',
    noAuthDesc: 'Никаких входов через Google, Яндекс или пароли. Мы ценим ваше время и приватность. Конвертируйте сразу, без лишних барьеров и сбора данных.',
    localProcessTitle: '100% Обработка в Браузере',
    localProcessDesc: 'Ваши файлы никогда не покидают память вашего устройства. Вся работа выполняется локально через WebAssembly и FFmpeg.wasm.',
    magicTitle: 'Пакетная Конвертация Файлов (Batch)',
    magicDesc: 'Конвертируйте десятки и сотни файлов пачками в один клик. Мгновенная массовая обработка в браузере и скачивание готовых архивов ZIP.',
    unlimitedTitle: 'Безлимитные Конвертации',
    unlimitedDesc: 'Мгновенно перекодируйте готовые файлы в любые другие форматы без повторной загрузки исходников.',
    history: 'История',
    settings: 'Настройки',
    theme: 'Тема оформления',
    language: 'Язык интерфейса',
    selectFiles: 'Выбрать файлы',
    selectedCount: (count) => `Выбрано: ${count} файл(ов)`,
    selectAll: 'Выбрать все',
    deselectAll: 'Снять выбор со всех',
    clearSelection: 'Снять выбор',
    applyFormat: 'Применить формат',
    convertSelected: (count) => `Конвертировать выбранные (${count})`,
    deleteSelected: (count) => `Удалить выбранные (${count})`,
    cancelSelected: (count) => `Отменить (${count})`,
    downloadSelected: (count) => `Скачать выбранные (${count})`,
    convertAll: (count) => `Конвертировать все (${count})`,
    cancelAll: (count) => `Отменить все (${count})`,
    conversionCancelledToast: (count) => count === 1 ? 'Конвертация отменена — можно выбрать другой формат' : `Отменено конвертаций: ${count}`,
    downloadAllZip: (count) => `Скачать ZIP (${count})`,
    searchPlaceholder: 'Поиск файлов в очереди по имени или формату...',
    clearSearch: 'Очистить поиск',
    sectorAll: 'Универсальный',
    sectorAudio: 'Аудио',
    sectorVideo: 'Видео',
    sectorImage: 'Фото/Графика',
    sectorDoc: 'Документы',
    badgeAllInOne: 'Все в одном',
    quickTarget: 'Быстрый выбор:',
    mainH1: 'Онлайн-конвертер файлов и видео до\u00A01.5+\u00A0ГБ',
    mainSubtitle: 'Конвертируйте видео 1.5+\u00A0ГБ, аудио, фото и документы прямо в браузере — без загрузки на сервер, очередей и ограничений по размеру.',
    dropzoneHint: 'Перетащите файлы сюда или нажмите для выбора',
    dropTitle: 'Перетащите файлы сюда или нажмите для выбора',
    dropSubtitlePrefix: 'Или используйте ',
    dropSubtitleSuffix: ' для вставки напрямую из буфера обмена',
    chooseFilesBtn: 'Выбрать файлы',
    clipboardActive: 'Вставка из буфера активна',
    privacy100: '100% Приватность в браузере',
    magicByte: 'Автоопределение по сигнатурам',
    unlimitedSize: 'Любой размер файлов (через ОЗУ)',
    noGoogleAuth: 'Без входа через Google / Яндекс',
    zeroTelemetry: 'Ноль слежки и телеметрии',
    private100: '100% ПРИВАТНО',
    ffmpegEngineDesc: 'Движок FFmpeg.wasm и WebCodecs работает прямо в вашем браузере.',
    privacyPolicy: 'Политика конфиденциальности',
    termsOfService: 'Пользовательское соглашение',
    aboutUsAndContacts: 'О проекте и Контакты',
    aboutPageTitle: 'О проекте AllConvert',
    aboutPageHeading: 'О проекте AllConvert',
    aboutPageDesc: 'AllConvert — бесплатный онлайн-сервис для конвертации изображений, видео, аудио и документов. Все операции выполняются локально в вашем браузере с помощью WebAssembly и FFmpeg.wasm. Файлы не загружаются на сервер, что обеспечивает максимальную приватность и скорость.',
    aboutGoalTitle: 'Наша цель',
    aboutGoalDesc: 'Дать удобный и безопасный инструмент, который работает без регистрации, без ограничений по количеству файлов и без передачи данных третьим лицам.',
    contactHeading: 'Контакты',
    contactDesc: 'По всем вопросам работы сервиса, предложениям по новым форматам и сотрудничеству:',
    contactEmailLabel: 'E-mail:',
    zeroServerUploads: 'Без загрузки на сервер',
    legalPrivacyContent1: 'Все операции конвертации (изображения, видео, аудио, документы) выполняются исключительно в оперативной памяти вашего браузера с использованием технологий WebAssembly, FFmpeg.wasm и WebCodecs. Файлы не загружаются на серверы AllConvert и не передаются третьим лицам.',
    legalPrivacyContent2: 'Мы не получаем и не храним содержимое ваших файлов. Мы не требуем регистрации, не запрашиваем имя, email, телефон или другие персональные данные для использования сервиса.',
    legalPrivacyContent3: 'История конвертаций, выбранные настройки и предпочтения интерфейса (тема, язык) сохраняются только локально в IndexedDB и localStorage вашего браузера. Вы можете в любой момент очистить эти данные через настройки браузера или интерфейс сервиса.',
    legalPrivacyContent4: 'На сайте используется система аналитики в обезличенном режиме для учёта посещаемости и улучшения работы сервиса.\n\nФайлы cookies применяются:\n- для сохранения ваших настроек интерфейса (язык, тема);\n- сторонними рекламными партнёрами для показа релевантной рекламы.\n\nВы можете ограничить или отключить использование cookies в настройках своего браузера. Обратите внимание, что отключение cookies может повлиять на корректность работы некоторых функций сайта.',
    legalPrivacyContent5: 'Поскольку файлы обрабатываются локально, риск утечки данных через наш сервис минимален. Рекомендуем использовать актуальные версии браузеров и не оставлять важные файлы в открытых вкладках на чужих устройствах.',
    legalPrivacyContent6: 'Мы можем обновлять эту Политику. Актуальная версия всегда доступна на этой странице. Дата последнего обновления: 02.08.2026.',
    legalPrivacyContent7: 'По вопросам, связанным с конфиденциальностью, пишите на privacy@allconvert.ru.',
    legalTermsContent1: 'Используя сайт allconvert.ru (далее — Сервис), вы соглашаетесь с настоящими условиями. Сервис предоставляется бесплатно по принципу «как есть» (as is) для личного и профессионального использования.',
    legalTermsContent2: 'AllConvert — онлайн-инструмент для конвертации файлов, работающий полностью в браузере пользователя. Обработка происходит локально, без передачи файлов на сервер.',
    legalTermsContent3: 'Вы самостоятельно несёте ответственность за: законность исходных файлов, которые конвертируете; соблюдение авторских и смежных прав; последствия использования результатов конвертации. Запрещается использовать Сервис для обработки материалов, распространение которых нарушает законодательство Российской Федерации.',
    legalTermsContent4: 'Администрация Сервиса не несет ответственности за: сбои в работе браузера или нехватку оперативной памяти на устройстве пользователя; потерю несохранённых результатов конвертации; качество или совместимость выходных файлов с конкретными программами; любой косвенный или прямой ущерб, возникший в результате использования Сервиса.',
    legalTermsContent5: 'Дизайн, код, тексты и название AllConvert являются интеллектуальной собственностью правообладателя. Запрещается копировать, модифицировать или распространять элементы Сервиса без разрешения.',
    legalTermsContent6: 'Мы оставляем за собой право изменять настоящее Соглашение. Продолжение использования Сервиса после публикации изменений означает ваше согласие с новой редакцией.',
    legalTermsContent7: 'По вопросам работы Сервиса: info@allconvert.ru.',
    aboutAdv1Title: '100% Конфиденциальность',
    aboutAdv1Desc: 'Файлы обрабатываются прямо на вашем устройстве с помощью WebAssembly. Они никогда не отправляются на сервера.',
    aboutAdv2Title: 'Без лимитов и очередей',
    aboutAdv2Desc: 'Конвертируйте фото, аудио, документы и даже крупные видео 1,5+ ГБ без подписок и ожидания на сервере — с аппаратным WebCodecs и потоковой записью на диск в Chromium-браузерах.',
    understoodBtn: 'Понятно',
    linkCopied: 'Ссылка на сайт скопирована в буфер обмена!',
    guideTitle: 'Инструкция и Руководство пользователя',
    guideSub: 'Все возможности, правила работы и функции медиаконвертера AllConvert',
    guidePrivacyTitle: '100% Конфиденциальность и Безопасность',
    guidePrivacyDesc: 'Все ваши файлы обрабатываются исключительно внутри вашего браузера с помощью технологий WebAssembly (FFmpeg WASM) и HTML5 Canvas. Ни один файл не отправляется на сторонние серверы!',
    guideWasmBadge: '100% WebAssembly • Без загрузки на сервер',
    guideStepsTitle: 'Быстрый старт за 3 шага',
    guideStep1Title: 'Добавьте файлы',
    guideStep1Desc: 'Перетащите любые медиафайлы или документы в область загрузки или нажмите «Выберите файлы».',
    guideStep1Sub: '✓ Зона перетаскивания нескольких файлов',
    guideStep2Title: 'Выберите форматы',
    guideStep2Desc: 'Установите целевой формат индивидуально для каждого файла или воспользуйтесь кнопочной панелью для массовой настройки.',
    guideStep2Sub: '✓ Настройка отдельного файла или группы',
    guideStep3Title: 'Конвертируйте и Скачайте',
    guideStep3Desc: 'Нажмите «Конвертировать», следите за процессом и скачивайте готовые файлы по одному или единым ZIP-архивом.',
    guideStep3Sub: '✓ Быстрая конвертация в ОЗУ и ZIP-архив',
    guideSectorsTitle: 'Умные категории и изолированное массовое управление',
    guideSectorsItem1Title: 'Вкладка «Универсальный»',
    guideSectorsItem1: 'Отображает полную очередь всех добавленных файлов разных категорий (изображения, аудио, видео, документы).',
    guideSectorsItem2Title: 'Сохранение выделения при смене закладок',
    guideSectorsItem2: 'Отмеченные галочками файлы не сбрасываются при переключении между вкладками «Аудио», «Видео», «Фото» или «Документы».',
    guideSectorsItem3Title: 'Изолированное массовое управление',
    guideSectorsItem3: 'При переключении на конкретную категорию (например, «Видео»), все кнопки массового действия работают ТОЛЬКО с файлами этой категории.',
    guideSmartBatchTitle: 'Умный массовый выбор и матрица совместимости',
    guideSmartBatchSub: 'Защита совместимости типов',
    guideSmartBatchDesc: 'При выборе формата из списка массового назначения для группы выделенных файлов система автоматически фильтрует их по типам медиа: графический формат (.webp, .png, .jpg) применяется только к изображениям, аудиоформат (.mp3, .wav) — только к аудио, видеоформат (.mp4, .webm) — только к видео, документ (.pdf, .docx, .txt) — только к документам. Все остальные типы файлов сохраняют свои целевые форматы без изменений.',
    guideCategoryImages: 'Графика',
    guideCategoryVideo: 'Видео',
    guideCategoryAudio: 'Аудио',
    guideCategoryDocs: 'Документы',
    guideOverwriteWarningTitle: 'Предупреждение о массовой перезаписи форматов',
    guideOverwriteWarningDesc: 'Применение формата из списка массового назначения к выделенной группе или всей очереди обновляет форматы у всех подходящих файлов в этой группе.',
    guideZipTitle: 'Скачивание единым ZIP-архивом',
    guideZipDesc: 'После завершения конвертации вам не нужно кликать по каждому файлу отдельно. Нажмите «Скачать все ZIP», и все обработанные файлы мгновенно упакуются в один удобный архив прямо в памяти вашего устройства!',
    guideRecommendedSizesTitle: 'Рекомендуемые размеры файлов',
    guideRecommendedSizesDesc: 'Так как обработка происходит локально на вашем устройстве без загрузки на сервер, максимальный размер файлов зависит от мощности вашего компьютера и объема оперативной памяти.',
    guideSizeImagesDocs: 'Изображения и документы: Без ограничений (пакеты из 100+ файлов).',
    guideSizeAudio: 'Аудиофайлы: До 1–2 ГБ.',
    guideSizeVideo: 'Видеофайлы: Рекомендуется до 2 ГБ на один файл для стабильной и быстрой обработки.',
    guideFormatsTitle: 'Поддерживаемые форматы',
    guideNoAuth: 'Без регистрации и платных подписок',
    guideBtn: 'Гайд / Инфо',
    guideCtaTitle: 'Готовы начать локальную конвертацию файлов?',
    startConvertingNow: 'Начать конвертацию',
    shareSiteBtn: 'Поделиться ссылкой',
    shareFileTitle: 'Поделиться файлом',
    shareFileDesc: 'Файл конвертирован локально в браузере. Вы можете отправить его через системные приложения (Telegram, WhatsApp, Почта) или скачать.',
    shareFileNativeBtn: 'Отправить файл через браузер',
    shareFileLocalNote: '100% Приватность: файл передается напрямую из памяти браузера без загрузки на внешние серверы.',
    bookmarkBtn: 'В закладки',
    bookmarkToast: 'Нажмите Ctrl+D (Cmd+D на Mac), чтобы добавить сайт в закладки!',
    onlineConverterBadge: 'Онлайн Конвертер',
    aboutFormatTitle: (from, to) => `О формате ${from} и конвертации в ${to}`,
    howToConvertStepsTitle: (from, to) => `Как сконвертировать ${from} в ${to} за 3 простых шага`,
    faqTitle: 'Часто задаваемые вопросы (FAQ)',
    homeBreadcrumb: 'Главная',
    converterBreadcrumb: 'Конвертер',
    footerDesc: '100% клиентская конвертация файлов в браузере. Данные не передаются на сервер.',
    footerCopyright: 'Все права защищены.',
    privacyPrinciple: 'Главный принцип AllConvert — 100% локальная обработка файлов. Ваши данные никогда не покидают ваше устройство.',
    privacySec1Title: '1. Обработка файлов',
    privacySec1Text: 'Все операции конвертации выполняются исключительно в оперативной памяти браузера с использованием WebAssembly и FFmpeg.wasm.',
    privacySec2Title: '2. Какие данные мы не собираем',
    privacySec2Text: 'Мы не получаем и не храним содержимое ваших файлов. Регистрация не требуется.',
    privacySec3Title: '3. Локальное хранение',
    privacySec3Text: 'История и настройки сохраняются только локально в IndexedDB и localStorage вашего браузера.',
    privacySec4Title: '4. Аналитика, реклама и cookies',
    privacySec5Title: '5. Безопасность',
    privacySec6Title: '6. Изменения политики',
    privacySec7Title: '7. Контакты',
    termsSec1Title: '1. Общие положения',
    termsSec1Text: 'Сервис предоставляется бесплатно по принципу «как есть» (as is) для личного и профессионального использования.',
    termsSec2Title: '2. Описание сервиса',
    termsSec2Text: 'Онлайн-инструмент для конвертации файлов, работающий полностью в браузере пользователя.',
    termsSec3Title: '3. Ответственность пользователя',
    termsSec3Text: 'Вы самостоятельно несёте ответственность за законность файлов и соблюдение авторских прав.',
    termsSec4Title: '4. Ограничение ответственности',
    termsSec4Text: 'Администрация Сервиса не несет ответственности за сбои браузера или нехватку оперативной памяти.',
    termsSec5Title: '5. Интеллектуальная собственность',
    termsSec6Title: '6. Изменения условий',
    termsSec7Title: '7. Контакты',
    queueSearchPlaceholder: 'Поиск файлов в очереди...',
    queueClearSearch: 'Сбросить поиск',
    queueNoFilesFound: (query) => `Файлы по запросу "${query}" не найдены.`,
    queueSortLabel: 'Сортировка:',
    queueSortDate: 'Дата добавления',
    queueSortName: 'Имя файла',
    queueSortSize: 'Размер файла',
    queueSortStatus: 'Статус',
    queueSortFormat: 'Тип / Формат',
    queueFilesCount: (count) => `${count} файл(ов)`,
    queueTableHeaderInfo: 'Исходный файл',
    queueTableHeaderOrig: 'Формат',
    queueTableHeaderTarget: 'Целевой формат & режим',
    queueTableHeaderStatus: 'Конвертация & статус',
    queueTableHeaderActions: 'Опции',
    queueConvertAction: 'Конвертировать',
    queueCancelAction: 'Отменить',
    queueDownloadAction: 'Скачать',
    queueRetryAction: 'Повторить',
    queueReconvertTooltip: 'Переконвертировать в другой формат',
    queuePreviewTooltip: 'Предпросмотр файла',
    queueShareTooltip: 'Поделиться файлом',
    queueDeleteTooltip: 'Удалить из очереди',
    queueCancelTooltip: 'Отменить конвертацию и сохранить файл в очереди',
    queueSavedToDisk: 'Сохранено на диск',
    queueSavedToDiskTooltip: 'Файл записан напрямую на ваш диск без загрузки в оперативную память',
    queueOpenFolder: 'Открыть в папке',
    queueOpenFolderTooltip: 'Открыть системное окно в папке сохранения файла',
    queueOpenFolderFallbackToast: 'Браузер не разрешил открыть окно папки. Проверьте выбранную ранее папку на диске.',
    queueItemDuration: (duration) => `За ${duration}`,
    queueTotalTime: (duration) => `Общее время: ${duration}`,
    queueDiskStreamLabel: 'Поток на диск',
    queuePageSettingsTooltip: 'Настройки листов и страниц',
    queueClearCompleted: 'Очистить готовые',
    queueClearAll: 'Очистить очередь',
    queueReady: 'Готов к конвертации',
    queueConverting: 'Конвертируется...',
    queueConverted: 'Сконвертировано успешно',
    queueFailed: 'Ошибка конвертации',
    statusConverted: 'Сконвертировано',
    convertedCount: (count) => `Сконвертировано: ${count}`,
    queueOverallProgress: 'Общий прогресс конвертации',
    queueFilesProcessed: (processed, total, completed) => `${processed} из ${total} файлов (${completed} готово)`,
    queueConvertingFile: (name, progress, statusText) => `Конвертируется: ${name} (${progress}% — ${statusText})`,
    queueAllProcessed: 'Все файлы успешно обработаны',
    queueReadyStatus: 'Очередь готова к конвертации',
    popularDirectionsTitle: 'Популярные направления конвертации:',
    toDirection: (from, to) => `${from} в ${to}`,
    audioSuffix: ' (Аудио)',
    faviconSuffix: ' (Favicon)',
    infoWhyBadge: 'Надежность & Скорость',
    infoWhyTitle: 'Почему пользователи выбирают AllConvert',
    infoWhyDesc: 'Сочетание клиентских технологий WebAssembly и современного интерфейса без передачи данных сторонним сервисам.',
    infoBenefit1Title: '100% Абсолютная Приватность',
    infoBenefit1Desc: 'Ваши файлы никогда не покидают ваше устройство и не отправляются ни на какие внешние сервера. Вся обработка происходит локально в памяти браузера.',
    infoBenefit1Badge: 'Zero Server Upload',
    infoBenefit2Title: 'Пакетная Конвертация Файлов (Batch)',
    infoBenefit2Desc: 'Конвертируйте десятки и сотни файлов пачками в один клик. Мгновенная массовая обработка в браузере и скачивание готовых архивов ZIP.',
    infoBenefit2Badge: 'Batch & ZIP',
    infoBenefit3Title: 'Без Регистрации и Лимитов',
    infoBenefit3Desc: 'Никаких подписок, скрытых платежей и серверных ограничений в 100–500 МБ. Поддерживаются даже тяжелые видео 1,5+ ГБ (WebCodecs и потоковая запись сразу на диск в Chrome, Edge и Яндекс.Браузере).',
    infoBenefit3Badge: '100% Free',
    infoStepsBadge: 'Инструкция',
    infoStepsTitle: 'Как конвертировать файлы за 3 простых шага',
    infoStepsDesc: 'Интуитивно понятный процесс без сложной настройки',
    infoStep1Title: 'Загрузите файлы',
    infoStep1Desc: 'Перетащите нужные файлы в область загрузки или нажмите «Выбрать файлы». Поддерживается пакетная обработка нескольких файлов одновременно.',
    infoStep2Title: 'Выберите формат и настройки',
    infoStep2Desc: 'Укажите желаемый целевой формат для каждого файла или примените один формат ко всей очереди. Выберите пресет качества при необходимости.',
    infoStep3Title: 'Конвертируйте и скачайте',
    infoStep3Desc: 'Нажмите «Конвертировать». Все вычисления выполняются прямо в памяти вашего браузера. Сохраните файлы по отдельности или единым ZIP-архивом.',
    infoFaqBadge: 'Вопросы и ответы',
    infoFaqTitle: 'Часто задаваемые вопросы',
    infoFaqDesc: 'Все, что вам нужно знать о работе нашего сервиса',
    infoFaqQ1: 'Безопасно ли конвертировать конфиденциальные документы и фото?',
    infoFaqA1: 'Да, абсолютно безопасно. В отличие от традиционных онлайн-конвертеров, AllConvert обрабатывает файлы исключительно в оперативной памяти вашего браузера через WebAssembly. Ни один байт ваших данных не передается в сеть.',
    infoFaqQ2: 'Какие типы файлов и форматы поддерживаются?',
    infoFaqA2: 'AllConvert поддерживает более 50 медиа-форматов: Видео (MP4, WEBM, AVI, MOV, MKV, GIF), Аудио (MP3, WAV, AAC, OGG, FLAC), Изображения (JPG, PNG, WEBP, AVIF, HEIC, SVG) и Документы (PDF, TXT, HTML, XLSX, CSV).',
    infoFaqQ3: 'Нужна ли регистрация или установка сторонних программ?',
    infoFaqA3: 'Нет. Сервис полностью готов к работе сразу при открытии страницы. Вам не нужно регистрироваться, входить через Google/Яндекс или скачивать программы. Все библиотеки загружаются один раз в ваш браузер.',
    infoFaqQ4: 'Работает ли сервис без доступа к интернету?',
    infoFaqA4: 'Да! После первоначальной загрузки веб-страницы AllConvert может работать полностью автономно в оффлайн-режиме, так как все модули конвертации сохранены в кэше браузера.',
    formatsCatalogLink: 'Все форматы',
    formatsCatalogTitle: 'Каталог форматов и направлений конвертации',
    formatsCatalogSubtitle: 'Все поддерживаемые конвертации изображений, аудио, видео и документов онлайн в браузере без отправки на сервер.',
    formatsCatalogBreadcrumb: 'Все форматы',
    relatedDirectionsTitle: 'Похожие направления конвертации',
    allFormatsCta: 'Смотреть все форматы',
    supportedFormatsLabel: 'Поддерживаются:',
    formatsMatrixSourceLabel: 'Входные форматы',
    formatsMatrixTargetLabel: 'Целевые форматы',
    formatsMatrixToolsTitle: 'Готовые направления с описанием и FAQ',
    openConverterLabel: 'Открыть конвертер',
    mobileQueueJumpCta: (count) => `В очереди: ${count} • Перейти к файлам ↓`,
  };

const enDict: TranslationDictionary = {
    appName: 'AllConvert',
    appSub: 'Free Online File Converter',
    noAuthBadge: '100% Anonymous • Zero Registration',
    noAuthTitle: 'No Registration Required',
    noAuthDesc: 'No login walls, no Google or Yandex auth hassle. We respect your privacy and time. Start converting instantly without creating any accounts.',
    localProcessTitle: '100% Client-Side Processing',
    localProcessDesc: 'Your files never leave your browser memory. Processing runs locally via WebAssembly, FFmpeg.wasm, and Canvas WebCodecs.',
    magicTitle: 'Batch File Conversion',
    magicDesc: 'Convert dozens or hundreds of files simultaneously in one click. Instant batch processing in browser with ZIP archive downloads.',
    unlimitedTitle: 'Unlimited Re-conversions',
    unlimitedDesc: 'Re-convert converted outputs to any target format instantly without re-uploading original files.',
    history: 'History',
    settings: 'Settings',
    theme: 'Theme',
    language: 'Language',
    selectFiles: 'Select files',
    selectedCount: (count) => `${count} file${count === 1 ? '' : 's'} selected`,
    selectAll: 'Select All',
    deselectAll: 'Deselect All',
    clearSelection: 'Clear Selection',
    applyFormat: 'Apply Format',
    convertSelected: (count) => `Convert Selected (${count})`,
    deleteSelected: (count) => `Delete Selected (${count})`,
    cancelSelected: (count) => `Cancel (${count})`,
    downloadSelected: (count) => `Download Selected (${count})`,
    convertAll: (count) => `Convert All (${count})`,
    cancelAll: (count) => `Cancel All (${count})`,
    conversionCancelledToast: (count) => count === 1 ? 'Conversion cancelled — you can choose another format' : `Cancelled conversions: ${count}`,
    downloadAllZip: (count) => `Download All ZIP (${count})`,
    searchPlaceholder: 'Search queue files by name or format...',
    clearSearch: 'Clear Search',
    sectorAll: 'Universal',
    sectorAudio: 'Audio',
    sectorVideo: 'Video',
    sectorImage: 'Image',
    sectorDoc: 'Documents',
    badgeAllInOne: 'All-in-One',
    quickTarget: 'Quick Target:',
    mainH1: 'Online File & Large Video Converter (1.5+\u00A0GB)',
    mainSubtitle: 'Convert 1.5+\u00A0GB videos, audio, photos, and documents directly in your browser — no server uploads, queues, or file size limits.',
    dropzoneHint: 'Drag & drop files here or click to browse',
    dropTitle: 'Drag & drop files here or click to browse',
    dropSubtitlePrefix: 'Or use ',
    dropSubtitleSuffix: ' to paste directly from clipboard',
    chooseFilesBtn: 'Choose Files',
    clipboardActive: 'Clipboard Paste Active',
    privacy100: '100% In-Browser Privacy',
    magicByte: 'Magic Byte Auto-Detection',
    unlimitedSize: 'Unlimited File Size (RAM-driven)',
    noGoogleAuth: 'No Google / Yandex Auth',
    zeroTelemetry: 'Zero Telemetry',
    private100: '100% PRIVATE',
    ffmpegEngineDesc: 'FFmpeg.wasm & WebCodecs Engine running directly in your browser.',
    privacyPolicy: 'Privacy Policy',
    termsOfService: 'Terms of Service',
    aboutUsAndContacts: 'About & Contacts',
    aboutPageTitle: 'About AllConvert Project',
    aboutPageHeading: 'About AllConvert',
    aboutPageDesc: 'AllConvert is a free online file converter for images, video, audio, and documents. All operations are processed locally in your browser using WebAssembly and FFmpeg.wasm. Files are never uploaded to any server, guaranteeing maximum privacy and speed.',
    aboutGoalTitle: 'Our Goal',
    aboutGoalDesc: 'To provide a convenient and safe tool that works without registration, without file quantity limits, and without sending data to third parties.',
    contactHeading: 'Contacts',
    contactDesc: 'For any questions about the service, new format suggestions, or collaboration:',
    contactEmailLabel: 'E-mail:',
    zeroServerUploads: 'Zero Server Uploads',
    legalPrivacyContent1: 'All conversion operations (images, video, audio, documents) are performed strictly inside your browser memory using WebAssembly, FFmpeg.wasm, and WebCodecs technologies. Files are never uploaded to AllConvert servers or shared with third parties.',
    legalPrivacyContent2: 'We do not receive or store your file content. We do not require registration, name, email, phone number, or any other personal data to use the service.',
    legalPrivacyContent3: 'Conversion history, selected options, and interface preferences (theme, language) are stored locally in your browser IndexedDB and localStorage. You can clear this data at any time via browser settings or the app interface.',
    legalPrivacyContent4: 'An anonymized analytics system is used on the website to measure traffic and improve service performance.\n\nCookies are used:\n- to save your interface preferences (language, theme);\n- by third-party advertising partners to display relevant ads.\n\nYou can limit or disable the use of cookies in your browser settings. Please note that disabling cookies may affect the proper functionality of certain site features.',
    legalPrivacyContent5: 'Because files are processed locally, the risk of data leaks via our service is minimal. We recommend using up-to-date browsers and avoiding leaving sensitive files open in tabs on shared devices.',
    legalPrivacyContent6: 'We may update this Privacy Policy. The latest version is always available on this page. Last updated: 02.08.2026.',
    legalPrivacyContent7: 'For privacy inquiries, please contact privacy@allconvert.ru.',
    legalTermsContent1: 'By using allconvert.ru (hereinafter — Service), you agree to these terms. The Service is provided free of charge on an "As Is" basis for personal and professional use.',
    legalTermsContent2: 'AllConvert is an online file converter running entirely inside the user browser. Processing occurs locally with zero server uploads.',
    legalTermsContent3: 'You are solely responsible for: the legality of the source files you convert; compliance with copyright laws; and the consequences of using conversion outputs. Using the Service for illegal materials is strictly prohibited.',
    legalTermsContent4: 'Service administration is not liable for: browser crashes or device RAM insufficiency; loss of unsaved conversion outputs; output file quality or software compatibility; or any direct or indirect damage arising from Service usage.',
    legalTermsContent5: 'Design, code, text, and the AllConvert name are intellectual property of the owner. Copying, modifying, or distributing Service elements without permission is prohibited.',
    legalTermsContent6: 'We reserve the right to modify this Agreement. Continued usage of the Service after changes are published constitutes acceptance of the new terms.',
    legalTermsContent7: 'For support and service questions: info@allconvert.ru.',
    aboutAdv1Title: '100% Privacy',
    aboutAdv1Desc: 'Files are processed directly on your device using WebAssembly. They are never sent to any servers.',
    aboutAdv2Title: 'No Limits or Queues',
    aboutAdv2Desc: 'Convert photos, audio, documents, and even large 1.5+ GB videos without subscriptions or cloud queues — powered by WebCodecs hardware acceleration and direct disk streaming in Chromium browsers.',
    understoodBtn: 'Got it',
    linkCopied: 'Website link copied to clipboard!',
    guideTitle: 'User Guide & Instructions',
    guideSub: 'All features, rules, and capabilities of the AllConvert media converter',
    guidePrivacyTitle: '100% Privacy & Security',
    guidePrivacyDesc: 'All your files are processed exclusively inside your browser using WebAssembly (FFmpeg WASM) and HTML5 Canvas. Zero files are sent to external servers!',
    guideWasmBadge: '100% WebAssembly • Zero Server Uploads',
    guideStepsTitle: 'Quick Start in 3 Steps',
    guideStep1Title: 'Add Files',
    guideStep1Desc: 'Drag and drop media or documents into the drop zone or click "Choose Files".',
    guideStep1Sub: '✓ Multi-file drop zone',
    guideStep2Title: 'Select Formats',
    guideStep2Desc: 'Set target formats individually per file or use the control bar for batch setup.',
    guideStep2Sub: '✓ Individual or batch settings',
    guideStep3Title: 'Convert & Download',
    guideStep3Desc: 'Click "Convert", watch progress, and download converted files individually or as a single ZIP archive.',
    guideStep3Sub: '✓ Fast RAM conversion & ZIP archive',
    guideSectorsTitle: 'Smart Categories & Isolated Batch Management',
    guideSectorsItem1Title: 'Universal Tab',
    guideSectorsItem1: 'Shows the full queue of all added files across all categories (images, audio, video, documents).',
    guideSectorsItem2Title: 'Persistent Selection across Tabs',
    guideSectorsItem2: 'Checked files are retained when switching between Audio, Video, Image, or Document tabs.',
    guideSectorsItem3Title: 'Isolated Batch Actions',
    guideSectorsItem3: 'When switching to a specific category (e.g. Video), bulk action buttons apply ONLY to that category\'s files.',
    guideSmartBatchTitle: 'Smart Batch Selection & Strict Compatibility Matrix',
    guideSmartBatchSub: 'Strict Type Compatibility Protection',
    guideSmartBatchDesc: 'When selecting a format from the batch dropdown for a group of selected files, the system automatically filters by media type: graphics formats (.webp, .png, .jpg) apply ONLY to Images, audio formats (.mp3, .wav) apply ONLY to Audio, video formats (.mp4, .webm) apply ONLY to Video, and document formats (.pdf, .docx, .txt) apply ONLY to Documents. All other files retain their current target formats unchanged.',
    guideCategoryImages: 'Images',
    guideCategoryVideo: 'Video',
    guideCategoryAudio: 'Audio',
    guideCategoryDocs: 'Documents',
    guideOverwriteWarningTitle: 'Batch Format Overwrite Warning',
    guideOverwriteWarningDesc: 'Applying a format from the batch dropdown to a selected group or queue updates the target format for all matching files in that group.',
    guideZipTitle: 'Download All in One ZIP Archive',
    guideZipDesc: 'After conversion completes, no need to click files one by one. Click "Download All ZIP" to bundle all processed files into a single convenient archive right inside browser memory!',
    guideRecommendedSizesTitle: 'Recommended File Sizes',
    guideRecommendedSizesDesc: 'Since processing occurs locally on your device without uploading to a server, the maximum file size depends on your computer\'s performance and RAM capacity.',
    guideSizeImagesDocs: 'Images and Documents: Unlimited (batch processing of 100+ files).',
    guideSizeAudio: 'Audio files: Up to 1–2 GB.',
    guideSizeVideo: 'Video files: Recommended up to 2 GB per file for stable and fast processing.',
    guideFormatsTitle: 'Supported Formats',
    guideNoAuth: 'No registration & no paid subscriptions',
    guideBtn: 'Guide / Info',
    guideCtaTitle: 'Ready to start local file conversion?',
    startConvertingNow: 'Start Converting Now',
    shareSiteBtn: 'Share link',
    shareFileTitle: 'Share File',
    shareFileDesc: 'File converted locally in your browser. You can share it directly via system apps (Telegram, WhatsApp, Mail) or download it.',
    shareFileNativeBtn: 'Share file via Browser',
    shareFileLocalNote: '100% Privacy: File is shared directly from browser memory without uploading to external servers.',
    bookmarkBtn: 'Bookmark',
    bookmarkToast: 'Press Ctrl+D (Cmd+D on Mac) to bookmark this page!',
    onlineConverterBadge: 'Online Converter',
    aboutFormatTitle: (from, to) => `About ${from} format and conversion to ${to}`,
    howToConvertStepsTitle: (from, to) => `How to convert ${from} to ${to} in 3 simple steps`,
    faqTitle: 'Frequently Asked Questions (FAQ)',
    homeBreadcrumb: 'Home',
    converterBreadcrumb: 'Converter',
    footerDesc: '100% client-side file conversion in browser. Zero server uploads.',
    footerCopyright: 'All rights reserved.',
    privacyPrinciple: 'The core principle of AllConvert is 100% local file processing. Your data never leaves your device.',
    privacySec1Title: '1. File Processing',
    privacySec1Text: 'All conversion operations are performed strictly in browser RAM using WebAssembly and FFmpeg.wasm.',
    privacySec2Title: '2. Data We Do Not Collect',
    privacySec2Text: 'We do not receive or store file contents. No registration required.',
    privacySec3Title: '3. Local Storage',
    privacySec3Text: 'History and options are saved strictly locally in your browser IndexedDB and localStorage.',
    privacySec4Title: '4. Analytics, Advertising, and Cookies',
    privacySec5Title: '5. Security',
    privacySec6Title: '6. Policy Updates',
    privacySec7Title: '7. Contacts',
    termsSec1Title: '1. General Provisions',
    termsSec1Text: 'The Service is provided free of charge on an "as is" basis for personal and professional use.',
    termsSec2Title: '2. Service Description',
    termsSec2Text: 'Online file converter operating entirely within the user browser.',
    termsSec3Title: '3. User Responsibility',
    termsSec3Text: 'You are solely responsible for file legality and copyright compliance.',
    termsSec4Title: '4. Limitation of Liability',
    termsSec4Text: 'Administration is not liable for browser crashes or memory limitations.',
    termsSec5Title: '5. Intellectual Property',
    termsSec6Title: '6. Terms Updates',
    termsSec7Title: '7. Contacts',
    queueSearchPlaceholder: 'Search queue files by name or format...',
    queueClearSearch: 'Clear search',
    queueNoFilesFound: (query) => `No files found matching your search filter "${query}".`,
    queueSortLabel: 'Sort:',
    queueSortDate: 'Date Added',
    queueSortName: 'File Name',
    queueSortSize: 'File Size',
    queueSortStatus: 'Status',
    queueSortFormat: 'Type / Format',
    queueFilesCount: (count) => `${count} ${count === 1 ? 'file' : 'files'}`,
    queueTableHeaderInfo: 'Source File',
    queueTableHeaderOrig: 'Format',
    queueTableHeaderTarget: 'Target Format & Mode',
    queueTableHeaderStatus: 'Conversion & Status',
    queueTableHeaderActions: 'Options',
    queueConvertAction: 'Convert',
    queueCancelAction: 'Cancel',
    queueDownloadAction: 'Download',
    queueRetryAction: 'Retry',
    queueReconvertTooltip: 'Re-convert to another format',
    queuePreviewTooltip: 'Preview file',
    queueShareTooltip: 'Share file',
    queueDeleteTooltip: 'Remove from queue',
    queueCancelTooltip: 'Cancel conversion and keep file in queue',
    queueSavedToDisk: 'Saved to disk',
    queueSavedToDiskTooltip: 'File was streamed directly to your disk without filling RAM',
    queueOpenFolder: 'Open in folder',
    queueOpenFolderTooltip: 'Open the folder dialog where the file was saved',
    queueOpenFolderFallbackToast: 'The browser did not allow opening the folder dialog. Check the folder you chose earlier.',
    queueItemDuration: (duration) => `In ${duration}`,
    queueTotalTime: (duration) => `Total time: ${duration}`,
    queueDiskStreamLabel: 'Disk stream',
    queuePageSettingsTooltip: 'Sheet & page settings',
    queueClearCompleted: 'Clear completed',
    queueClearAll: 'Clear queue',
    queueReady: 'Ready for conversion',
    queueConverting: 'Converting...',
    queueConverted: 'Converted successfully',
    queueFailed: 'Conversion failed',
    statusConverted: 'Converted',
    convertedCount: (count) => `Converted: ${count}`,
    queueOverallProgress: 'Overall Batch Progress',
    queueFilesProcessed: (processed, total, completed) => `${processed} of ${total} files (${completed} completed)`,
    queueConvertingFile: (name, progress, statusText) => `Converting: ${name} (${progress}% — ${statusText})`,
    queueAllProcessed: 'All files processed successfully',
    queueReadyStatus: 'Queue is ready for conversion',
    popularDirectionsTitle: 'Popular conversion directions:',
    toDirection: (from, to) => `${from} to ${to}`,
    audioSuffix: ' (Audio)',
    faviconSuffix: ' (Favicon)',
    infoWhyBadge: 'Reliability & Speed',
    infoWhyTitle: 'Why Users Choose AllConvert',
    infoWhyDesc: 'Combining client-side WebAssembly technology and modern interface without sending data to third parties.',
    infoBenefit1Title: '100% Complete Privacy',
    infoBenefit1Desc: 'Your files never leave your device or travel to external servers. All processing happens locally in browser memory.',
    infoBenefit1Badge: 'Zero Server Upload',
    infoBenefit2Title: 'Batch File Conversion',
    infoBenefit2Desc: 'Convert dozens or hundreds of files at once in one click. Instant batch processing in browser and ZIP downloading.',
    infoBenefit2Badge: 'Batch & ZIP',
    infoBenefit3Title: 'No Registration & Limits',
    infoBenefit3Desc: 'No subscriptions, account sign-ups, or 100–500 MB cloud upload caps. Even heavy 1.5+ GB videos convert smoothly via WebCodecs hardware acceleration and direct disk streaming in Chrome and Edge.',
    infoBenefit3Badge: '100% Free',
    infoStepsBadge: 'Quick Guide',
    infoStepsTitle: 'How to Convert Files in 3 Easy Steps',
    infoStepsDesc: 'Intuitive process without complex configuration',
    infoStep1Title: 'Upload Files',
    infoStep1Desc: 'Drag & drop your files into the upload area or click "Choose Files". Batch processing of multiple files is supported.',
    infoStep2Title: 'Select Format & Settings',
    infoStep2Desc: 'Select the target format for each file or apply one format to the entire queue. Choose quality presets if needed.',
    infoStep3Title: 'Convert & Download',
    infoStep3Desc: 'Click "Convert". All computations occur locally in your browser RAM. Save files individually or as a single ZIP archive.',
    infoFaqBadge: 'FAQ',
    infoFaqTitle: 'Frequently Asked Questions',
    infoFaqDesc: 'Everything you need to know about our service',
    infoFaqQ1: 'Is it safe to convert sensitive documents and photos?',
    infoFaqA1: 'Yes, 100% safe. Unlike traditional online converters, AllConvert processes files strictly within your browser RAM using WebAssembly. Not a single byte of your data is sent over the network.',
    infoFaqQ2: 'What file types and formats are supported?',
    infoFaqA2: 'AllConvert supports over 50 formats: Video (MP4, WEBM, AVI, MOV, MKV, GIF), Audio (MP3, WAV, AAC, OGG, FLAC), Images (JPG, PNG, WEBP, AVIF, HEIC, SVG), and Documents (PDF, TXT, HTML, XLSX, CSV).',
    infoFaqQ3: 'Is registration or software installation required?',
    infoFaqA3: 'No. The service is ready immediately upon opening the page. No registration, login, or software installation is needed. All libraries load directly into your browser memory.',
    infoFaqQ4: 'Does the service work without an internet connection?',
    infoFaqA4: 'Yes! After the initial page load, AllConvert can work completely offline as all conversion modules are stored locally in your browser cache.',
    formatsCatalogLink: 'All Formats',
    formatsCatalogTitle: 'Supported Formats & Conversion Catalog',
    formatsCatalogSubtitle: 'Browse all online image, audio, video, and document conversion pairs processed 100% locally in your browser.',
    formatsCatalogBreadcrumb: 'All Formats',
    relatedDirectionsTitle: 'Related Conversion Tools',
    allFormatsCta: 'Browse all formats',
    supportedFormatsLabel: 'Supported:',
    formatsMatrixSourceLabel: 'Input formats',
    formatsMatrixTargetLabel: 'Output targets',
    formatsMatrixToolsTitle: 'Dedicated Conversion Guides',
    openConverterLabel: 'Open converter',
    mobileQueueJumpCta: (count) => `In queue: ${count} • Go to files ↓`,
  };

export const translations: Record<LanguageCode, TranslationDictionary> = {
  ru: ruDict,
  en: enDict,
  es: {
    appName: 'AllConvert',
    appSub: 'Convertidor de archivos online gratuito',
    noAuthBadge: '100% Anónimo • Sin Registro',
    noAuthTitle: 'Sin Registro ni Cuentas',
    noAuthDesc: 'Sin inicios de sesión con Google o Yandex. Respetamos su tiempo y privacidad. Convierta al instante sin barreras.',
    localProcessTitle: '100% Procesamiento en el Navegador',
    localProcessDesc: 'Sus archivos nunca salen de la memoria de su navegador. Todo el procesamiento se realiza localmente mediante WebAssembly.',
    magicTitle: 'Conversión de Archivos en Lote (Batch)',
    magicDesc: 'Convierta decenas o cientos de archivos simultáneamente con un solo clic. Procesamiento masivo en el navegador con descarga en ZIP.',
    unlimitedTitle: 'Reconversiones Ilimitadas',
    unlimitedDesc: 'Vuelva a convertir los archivos resultantes a cualquier formato sin tener que subir los originales de nuevo.',
    history: 'Historial',
    settings: 'Ajustes',
    theme: 'Tema visual',
    language: 'Idioma',
    selectFiles: 'Seleccionar archivos',
    selectedCount: (count) => `${count} archivo(s) seleccionado(s)`,
    selectAll: 'Seleccionar todo',
    deselectAll: 'Deseleccionar todo',
    clearSelection: 'Limpiar selección',
    applyFormat: 'Aplicar formato',
    convertSelected: (count) => `Convertir seleccionados (${count})`,
    deleteSelected: (count) => `Eliminar seleccionados (${count})`,
    cancelSelected: (count) => `Cancelar (${count})`,
    downloadSelected: (count) => `Descargar seleccionados (${count})`,
    convertAll: (count) => `Convertir todo (${count})`,
    cancelAll: (count) => `Cancelar todo (${count})`,
    conversionCancelledToast: (count) => count === 1 ? 'Conversión cancelada: puedes elegir otro formato' : `Conversiones canceladas: ${count}`,
    downloadAllZip: (count) => `Descargar ZIP (${count})`,
    searchPlaceholder: 'Buscar archivos en la cola por nombre...',
    clearSearch: 'Limpiar búsqueda',
    sectorAll: 'Universal',
    sectorAudio: 'Audio',
    sectorVideo: 'Video',
    sectorImage: 'Imagen',
    sectorDoc: 'Documentos',
    badgeAllInOne: 'Todo en Uno',
    quickTarget: 'Atajo rápido:',
    mainH1: 'Convertidor online de archivos y videos de 1.5+\u00A0GB',
    mainSubtitle: 'Convierta videos de 1.5+\u00A0GB, audio, fotos y documentos directamente en su navegador, sin subidas al servidor, colas ni límites de tamaño.',
    dropzoneHint: 'Arrastre y suelte archivos aquí o haga clic para seleccionar',
    dropTitle: 'Arrastre y suelte archivos aquí o haga clic para seleccionar',
    dropSubtitlePrefix: 'O use ',
    dropSubtitleSuffix: ' para pegar directamente desde el portapapeles',
    chooseFilesBtn: 'Elegir Archivos',
    clipboardActive: 'Pegado desde portapapeles activo',
    privacy100: '100% Privacidad en el navegador',
    magicByte: 'Detección automática de Magic Bytes',
    unlimitedSize: 'Tamaño ilimitado (memoria RAM)',
    noGoogleAuth: 'Sin inicio con Google / Yandex',
    zeroTelemetry: 'Cero telemetría y rastreo',
    private100: '100% PRIVADO',
    ffmpegEngineDesc: 'Motor FFmpeg.wasm y WebCodecs ejecutándose en su navegador.',
    privacyPolicy: 'Política de Privacidad',
    termsOfService: 'Términos de Servicio',
    aboutUsAndContacts: 'Acerca de y Contactos',
    aboutPageTitle: 'Acerca del proyecto AllConvert',
    aboutPageHeading: 'Acerca de AllConvert',
    aboutPageDesc: 'AllConvert es un servicio en línea gratuito para la conversión de imágenes, video, audio y documentos. Todas las operaciones se ejecutan localmente en su navegador mediante WebAssembly y FFmpeg.wasm. Los archivos no se suben a ningún servidor, garantizando máxima privacidad y velocidad.',
    aboutGoalTitle: 'Nuestra Meta',
    aboutGoalDesc: 'Proporcionar una herramienta cómoda y segura que funcione sin registro, sin límites en la cantidad de archivos y sin enviar datos a terceros.',
    contactHeading: 'Contactos',
    contactDesc: 'Para cualquier pregunta sobre el servicio, sugerencias de nuevos formatos o colaboración:',
    contactEmailLabel: 'E-mail:',
    zeroServerUploads: 'Cero subidas al servidor',
    legalPrivacyContent1: 'Todas las operaciones de conversión (imágenes, video, audio, documentos) se ejecutan estrictamente en la memoria de su navegador mediante WebAssembly, FFmpeg.wasm y WebCodecs. Los archivos no se cargan a los servidores de AllConvert ni se comparten con terceros.',
    legalPrivacyContent2: 'No recibimos ni almacenamos el contenido de sus archivos. No requerimos registro, nombre, correo electrónico, teléfono ni ningún otro dato personal.',
    legalPrivacyContent3: 'El historial de conversión, la configuración y las preferencias de interfaz (tema, idioma) se guardan únicamente en IndexedDB y localStorage de su navegador. Puede borrar estos datos en cualquier momento.',
    legalPrivacyContent4: 'En el sitio web se utiliza un sistema de analítica de forma anónima para medir el tráfico y mejorar el rendimiento del servicio.\n\nLas cookies se utilizan:\n- para guardar sus preferencias de interfaz (idioma, tema);\n- por socios publicitarios de terceros para mostrar anuncios relevantes.\n\nPuede limitar o desactivar el uso de cookies en la configuración de su navegador. Tenga en cuenta que desactivar las cookies puede afectar el correcto funcionamiento de algunas funciones del sitio.',
    legalPrivacyContent5: 'Dado que los archivos se procesan localmente, el riesgo de filtraciones de datos es mínimo. Recomendamos utilizar navegadores actualizados y no dejar archivos sensibles abiertos en pestañas en dispositivos compartidos.',
    legalPrivacyContent6: 'Podemos actualizar esta Política de Privacidad. La versión más reciente estará siempre disponible en esta página. Última actualización: 02.08.2026.',
    legalPrivacyContent7: 'Para consultas sobre privacidad, escriba a privacy@allconvert.ru.',
    legalTermsContent1: 'Al utilizar allconvert.ru (en adelante — Servicio), usted acepta estos términos. El Servicio se proporciona de forma gratuita "tal cual" (as is) para uso personal y profesional.',
    legalTermsContent2: 'AllConvert es un convertidor de archivos en línea que funciona completamente en el navegador del usuario. El procesamiento ocurre localmente sin subidas al servidor.',
    legalTermsContent3: 'Usted es el único responsable de: la legalidad de los archivos que convierte; el cumplimiento de las leyes de derechos de autor; y las consecuencias del uso de los resultados de la conversión.',
    legalTermsContent4: 'La administración del Servicio no se hace responsable por: bloqueos del navegador o falta de memoria RAM; pérdida de resultados de conversión no guardados; calidad de archivos de salida o compatibilidad con programas.',
    legalTermsContent5: 'El diseño, el código, los textos y el nombre AllConvert son propiedad intelectual del titular. Queda prohibido copiar o distribuir elementos del Servicio sin permiso.',
    legalTermsContent6: 'Nos reservamos el derecho de modificar este Acuerdo. El uso continuado del Servicio tras la publicación de cambios implica la aceptación de los nuevos términos.',
    legalTermsContent7: 'Para preguntas sobre el Servicio: info@allconvert.ru.',
    aboutAdv1Title: '100% Privacidad',
    aboutAdv1Desc: 'Los archivos se procesan directamente en su dispositivo mediante WebAssembly. Nunca se envían a ningún servidor.',
    aboutAdv2Title: 'Sin límites ni colas',
    aboutAdv2Desc: 'Convierta fotos, audio, documentos e incluso vídeos pesados de más de 1,5 GB sin suscripciones ni colas — con aceleración WebCodecs y escritura directa a disco en navegadores Chromium.',
    understoodBtn: 'Entendido',
    linkCopied: '¡Enlace del sitio copiado al portapapeles!',
    guideTitle: 'Guía de Usuario e Instrucciones',
    guideSub: 'Todas las funciones, reglas y capacidades del convertidor AllConvert',
    guidePrivacyTitle: '100% Privacidad y Seguridad',
    guidePrivacyDesc: '¡Todos sus archivos se procesan exclusivamente dentro de su navegador mediante WebAssembly (FFmpeg WASM) y HTML5 Canvas. Ningún archivo se envía a servidores externos!',
    guideWasmBadge: '100% WebAssembly • Sin envíos al servidor',
    guideStepsTitle: 'Inicio rápido en 3 pasos',
    guideStep1Title: 'Añadir archivos',
    guideStep1Desc: 'Arrastre archivos o documentos a la zona de carga o haga clic en "Elegir archivos".',
    guideStep1Sub: '✓ Zona de arrastre de múltiples archivos',
    guideStep2Title: 'Seleccionar formatos',
    guideStep2Desc: 'Establezca formatos individualmente o use la barra de control para configuración en lote.',
    guideStep2Sub: '✓ Ajustes individuales o por lotes',
    guideStep3Title: 'Convertir y descargar',
    guideStep3Desc: 'Haga clic en "Convertir", siga el progreso y descargue los archivos individualmente o en un archivo ZIP.',
    guideStep3Sub: '✓ Conversión rápida en RAM y archivo ZIP',
    guideSectorsTitle: 'Categorías inteligentes y gestión aislada en lote',
    guideSectorsItem1Title: 'Pestaña Universal',
    guideSectorsItem1: 'Muestra la cola completa de todos los archivos de distintas categorías (imágenes, audio, video, documentos).',
    guideSectorsItem2Title: 'Selección persistente entre pestañas',
    guideSectorsItem2: 'Los archivos marcados no se pierden al cambiar entre pestañas de Audio, Video, Foto o Documentos.',
    guideSectorsItem3Title: 'Acciones en lote aisladas',
    guideSectorsItem3: 'Al cambiar a una categoría específica, los botones de acción masiva se aplican SOLO a los archivos de esa categoría.',
    guideSmartBatchTitle: 'Selección por lotes inteligente y matriz de compatibilidad',
    guideSmartBatchSub: 'Protección de compatibilidad de tipos',
    guideSmartBatchDesc: 'Al seleccionar un formato de la lista desplegable por lotes, el sistema filtra automáticamente por tipo de medio: formatos gráficos (.webp, .png, .jpg) se aplican SOLO a Imágenes, audio (.mp3, .wav) SOLO a Audio, video (.mp4, .webm) SOLO a Video, y documentos (.pdf, .docx, .txt) SOLO a Documentos. Todos los demás archivos conservan su formato de destino sin cambios.',
    guideCategoryImages: 'Imágenes',
    guideCategoryVideo: 'Video',
    guideCategoryAudio: 'Audio',
    guideCategoryDocs: 'Documentos',
    guideOverwriteWarningTitle: 'Advertencia de sobrescritura de formato por lotes',
    guideOverwriteWarningDesc: 'Aplicar un formato de la lista desplegable por lotes a un grupo seleccionado actualiza el formato de destino de todos los archivos compatibles en ese grupo.',
    guideZipTitle: 'Descarga en un solo archivo ZIP',
    guideZipDesc: 'Una vez completada la conversión, no es necesario hacer clic en cada archivo. ¡Haga clic en "Descargar ZIP" para agrupar todos los archivos procesados en un solo archivo directo en la memoria!',
    guideRecommendedSizesTitle: 'Tamaños de archivo recomendados',
    guideRecommendedSizesDesc: 'Dado que el procesamiento se realiza localmente en su dispositivo sin cargarlo a un servidor, el tamaño máximo de archivo depende del rendimiento de su computadora y la capacidad de memoria RAM.',
    guideSizeImagesDocs: 'Imágenes y documentos: Sin límites (procesamiento en lote de 100+ archivos).',
    guideSizeAudio: 'Archivos de audio: Hasta 1–2 GB.',
    guideSizeVideo: 'Archivos de video: Se recomiendan hasta 2 GB por archivo para un procesamiento estable y rápido.',
    guideFormatsTitle: 'Formatos soportados',
    guideNoAuth: 'Sin registro ni suscripciones de pago',
    guideBtn: 'Guía / Info',
    guideCtaTitle: '¿Listo para empezar la conversión local de archivos?',
    startConvertingNow: 'Empezar a convertir',
    shareSiteBtn: 'Compartir enlace',
    shareFileTitle: 'Compartir archivo',
    shareFileDesc: 'Archivo convertido localmente en su navegador. Puede compartirlo directamente a través de aplicaciones o descargarlo.',
    shareFileNativeBtn: 'Compartir archivo vía Navegador',
    shareFileLocalNote: '100% Privacidad: El archivo se comparte directamente desde la memoria del navegador sin subirlo a servidores.',
    bookmarkBtn: 'Añadir a marcadores',
    bookmarkToast: '¡Presione Ctrl+D (Cmd+D en Mac) para guardar en marcadores!',
    onlineConverterBadge: 'Convertidor en línea',
    aboutFormatTitle: (from, to) => `Acerca del formato ${from} y la conversión a ${to}`,
    howToConvertStepsTitle: (from, to) => `Cómo convertir ${from} a ${to} en 3 sencillos pasos`,
    faqTitle: 'Preguntas Frecuentes (FAQ)',
    homeBreadcrumb: 'Inicio',
    converterBreadcrumb: 'Convertidor',
    footerDesc: 'Conversión de archivos 100% en el navegador del cliente. Cero subidas a servidores.',
    footerCopyright: 'Todos los derechos reservados.',
    privacyPrinciple: 'El principio fundamental de AllConvert es el procesamiento 100% local de archivos. Sus datos nunca salen de su dispositivo.',
    privacySec1Title: '1. Procesamiento de archivos',
    privacySec1Text: 'Todas las operaciones de conversión se realizan exclusivamente en la RAM del navegador.',
    privacySec2Title: '2. Datos que no recopilamos',
    privacySec2Text: 'No recibimos ni almacenamos el contenido de sus archivos. No se requiere registro.',
    privacySec3Title: '3. Almacenamiento local',
    privacySec3Text: 'El historial y los ajustes se guardan únicamente de forma local en IndexedDB y localStorage.',
    privacySec4Title: '4. Analítica, publicidad y cookies',
    privacySec5Title: '5. Seguridad',
    privacySec6Title: '6. Cambios en la política',
    privacySec7Title: '7. Contactos',
    termsSec1Title: '1. Disposiciones generales',
    termsSec1Text: 'El Servicio se proporciona de forma gratuita "tal cual" (as is) para uso personal y profesional.',
    termsSec2Title: '2. Descripción del servicio',
    termsSec2Text: 'Herramienta en línea de conversión que opera completamente en el navegador del usuario.',
    termsSec3Title: '3. Responsabilidad del usuario',
    termsSec3Text: 'Usted es el único responsable de la legalidad de los archivos y los derechos de autor.',
    termsSec4Title: '4. Limitación de responsabilidad',
    termsSec4Text: 'La administración no se responsabiliza por fallos del navegador o falta de memoria RAM.',
    termsSec5Title: '5. Propiedad intelectual',
    termsSec6Title: '6. Cambios en los términos',
    termsSec7Title: '7. Contactos',
    queueSearchPlaceholder: 'Buscar archivos en la cola por nombre o formato...',
    queueClearSearch: 'Borrar búsqueda',
    queueNoFilesFound: (query) => `No se encontraron archivos para "${query}".`,
    queueSortLabel: 'Ordenar:',
    queueSortDate: 'Fecha',
    queueSortName: 'Nombre',
    queueSortSize: 'Tamaño',
    queueSortStatus: 'Estado',
    queueSortFormat: 'Tipo / Formato',
    queueFilesCount: (count) => `${count} archivo(s)`,
    queueTableHeaderInfo: 'Archivo de origen',
    queueTableHeaderOrig: 'Formato',
    queueTableHeaderTarget: 'Formato destino y modo',
    queueTableHeaderStatus: 'Conversión y estado',
    queueTableHeaderActions: 'Opciones',
    queueConvertAction: 'Convertir',
    queueCancelAction: 'Cancelar',
    queueDownloadAction: 'Descargar',
    queueRetryAction: 'Reintentar',
    queueReconvertTooltip: 'Reconvertir a otro formato',
    queuePreviewTooltip: 'Vista previa del archivo',
    queueShareTooltip: 'Compartir archivo',
    queueDeleteTooltip: 'Eliminar de la cola',
    queueCancelTooltip: 'Cancelar conversión y mantener el archivo en la cola',
    queueSavedToDisk: 'Guardado en disco',
    queueSavedToDiskTooltip: 'El archivo se escribió directamente en tu disco sin saturar la memoria RAM',
    queueOpenFolder: 'Abrir en carpeta',
    queueOpenFolderTooltip: 'Abrir la ventana de la carpeta donde se guardó el archivo',
    queueOpenFolderFallbackToast: 'El navegador no permitió abrir la ventana de la carpeta. Revisa la carpeta elegida anteriormente.',
    queueItemDuration: (duration) => `En ${duration}`,
    queueTotalTime: (duration) => `Tiempo total: ${duration}`,
    queueDiskStreamLabel: 'Flujo a disco',
    queuePageSettingsTooltip: 'Configuración de hojas y páginas',
    queueClearCompleted: 'Limpiar completados',
    queueClearAll: 'Limpiar cola',
    queueReady: 'Listo para convertir',
    queueConverting: 'Convirtiendo...',
    queueConverted: 'Convertido con éxito',
    queueFailed: 'Error en la conversión',
    statusConverted: 'Convertido',
    convertedCount: (count) => `Convertidos: ${count}`,
    queueOverallProgress: 'Progreso General del Lote',
    queueFilesProcessed: (processed, total, completed) => `${processed} de ${total} archivos (${completed} listos)`,
    queueConvertingFile: (name, progress, statusText) => `Convirtiendo: ${name} (${progress}% — ${statusText})`,
    queueAllProcessed: 'Todos los archivos se procesaron con éxito',
    queueReadyStatus: 'La cola está lista para convertir',
    popularDirectionsTitle: 'Direcciones de conversión populares:',
    toDirection: (from, to) => `${from} to ${to}`,
    audioSuffix: ' (Audio)',
    faviconSuffix: ' (Favicon)',
    infoWhyBadge: 'Fiabilidad y Velocidad',
    infoWhyTitle: 'Por qué los usuarios eligen AllConvert',
    infoWhyDesc: 'Combinación de tecnología WebAssembly del cliente e interfaz moderna sin enviar datos a terceros.',
    infoBenefit1Title: 'Privacidad 100% Absoluta',
    infoBenefit1Desc: 'Sus archivos nunca salen de su dispositivo ni se envían a servidores externos. Todo el procesamiento ocurre localmente en la memoria del navegador.',
    infoBenefit1Badge: 'Sin subida al servidor',
    infoBenefit2Title: 'Conversión de archivos por lotes',
    infoBenefit2Desc: 'Convierta docenas o cientos de archivos a la vez en un solo clic. Procesamiento por lotes instantáneo en el navegador y descarga ZIP.',
    infoBenefit2Badge: 'Lotes y ZIP',
    infoBenefit3Title: 'Sin Registro ni Límites',
    infoBenefit3Desc: 'Sin suscripciones ni límites en la nube de 100–500 MB. Incluso vídeos grandes de más de 1,5 GB se procesan con aceleración WebCodecs y guardado directo a disco en Chrome y Edge.',
    infoBenefit3Badge: '100% Gratis',
    infoStepsBadge: 'Guía Rápida',
    infoStepsTitle: 'Cómo convertir archivos en 3 sencillos pasos',
    infoStepsDesc: 'Proceso intuitivo sin configuraciones complejas',
    infoStep1Title: 'Suba los archivos',
    infoStep1Desc: 'Arrastre y suelte sus archivos en la zona de carga o haga clic en "Elegir archivos". Se admite el procesamiento por lotes.',
    infoStep2Title: 'Seleccione el formato y los ajustes',
    infoStep2Desc: 'Seleccione el formato de destino para cada archivo o aplique un formato a toda la cola. Elija ajustes predeterminados de calidad si lo desea.',
    infoStep3Title: 'Convierta y descargue',
    infoStep3Desc: 'Haga clic en "Convertir". Todos los cálculos se realizan localmente en la memoria de su navegador. Guarde los archivos individualmente o en un archivo ZIP.',
    infoFaqBadge: 'Preguntas Frecuentes',
    infoFaqTitle: 'Preguntas Frecuentes',
    infoFaqDesc: 'Todo lo que necesita saber sobre nuestro servicio',
    infoFaqQ1: '¿Es seguro convertir documentos y fotos confidenciales?',
    infoFaqA1: 'Sí, 100% seguro. A diferencia de los convertidores en línea tradicionales, AllConvert procesa los archivos estrictamente en la memoria RAM de su navegador mediante WebAssembly. Ningún byte se envía a la red.',
    infoFaqQ2: '¿Qué tipos de archivos y formatos son compatibles?',
    infoFaqA2: 'AllConvert admite más de 50 formatos: Vídeo (MP4, WEBM, AVI, MOV, MKV, GIF), Audio (MP3, WAV, AAC, OGG, FLAC), Imágenes (JPG, PNG, WEBP, AVIF, HEIC, SVG) y Documentos (PDF, TXT, HTML, XLSX, CSV).',
    infoFaqQ3: '¿Se requiere registro o instalación de programas?',
    infoFaqA3: 'No. El servicio está listo para usarse inmediatamente. No se requiere registro, inicio de sesión ni instalación de software. Todas las bibliotecas se cargan en la memoria del navegador.',
    infoFaqQ4: '¿Funciona el servicio sin conexión a Internet?',
    infoFaqA4: '¡Sí! Después de la carga inicial de la página, AllConvert puede funcionar completamente fuera de línea, ya que todos los módulos de conversión se guardan en la caché de su navegador.',
    formatsCatalogLink: 'Todos los formatos',
    formatsCatalogTitle: 'Catálogo de formatos y conversiones',
    formatsCatalogSubtitle: 'Todas las rutas de conversión en línea para imágenes, audio, vídeo y documentos procesadas 100% localmente en el navegador.',
    formatsCatalogBreadcrumb: 'Formatos',
    relatedDirectionsTitle: 'Conversiones relacionadas',
    allFormatsCta: 'Ver todos los formatos',
    supportedFormatsLabel: 'Compatibles:',
    formatsMatrixSourceLabel: 'Formatos de entrada',
    formatsMatrixTargetLabel: 'Formatos de salida',
    formatsMatrixToolsTitle: 'Guías de conversión destacadas',
    openConverterLabel: 'Abrir convertidor',
    mobileQueueJumpCta: (count) => `En cola: ${count} • Ver archivos ↓`,
  },
  de: {
    appName: 'AllConvert',
    appSub: 'Kostenloser Online-Dateikonverter',
    noAuthBadge: '100% Anonym • Keine Registrierung',
    noAuthTitle: 'Keine Registrierung erforderlich',
    noAuthDesc: 'Kein Login-Zwang, kein Google- oder Yandex-Konto nötig. Konvertieren Sie sofort ohne Hürden oder Datensammlung.',
    localProcessTitle: '100% Lokale Browser-Verarbeitung',
    localProcessDesc: 'Ihre Dateien verlassen niemals Ihren Browser. Die gesamte Verarbeitung erfolgt lokal über WebAssembly und FFmpeg.wasm.',
    magicTitle: 'Stapelverarbeitung (Batch-Konvertierung)',
    magicDesc: 'Konvertieren Sie Dutzende oder Hunderte von Dateien gleichzeitig mit einem Klick. Sofortige Massenverarbeitung im Browser mit ZIP-Download.',
    unlimitedTitle: 'Unbegrenzte Neukonvertierungen',
    unlimitedDesc: 'Konvertieren Sie fertige Dateien sofort in jedes andere Format, ohne sie erneut hochladen zu müssen.',
    history: 'Verlauf',
    settings: 'Einstellungen',
    theme: 'Design',
    language: 'Sprache',
    selectFiles: 'Dateien auswählen',
    selectedCount: (count) => `${count} Datei(en) ausgewählt`,
    selectAll: 'Alle auswählen',
    deselectAll: 'Auswahl aufheben',
    clearSelection: 'Auswahl löschen',
    applyFormat: 'Format anwenden',
    convertSelected: (count) => `Ausgewählte konvertieren (${count})`,
    deleteSelected: (count) => `Ausgewählte löschen (${count})`,
    cancelSelected: (count) => `Abbrechen (${count})`,
    downloadSelected: (count) => `Ausgewählte herunterladen (${count})`,
    convertAll: (count) => `Alle konvertieren (${count})`,
    cancelAll: (count) => `Alle abbrechen (${count})`,
    conversionCancelledToast: (count) => count === 1 ? 'Konvertierung abgebrochen — anderes Format wählbar' : `Abgebrochene Konvertierungen: ${count}`,
    downloadAllZip: (count) => `Alle als ZIP (${count})`,
    searchPlaceholder: 'Warteschlange durchsuchen...',
    clearSearch: 'Suche löschen',
    sectorAll: 'Universal',
    sectorAudio: 'Audio',
    sectorVideo: 'Video',
    sectorImage: 'Bild',
    sectorDoc: 'Dokumente',
    badgeAllInOne: 'Alles in Einem',
    quickTarget: 'Schnellziel:',
    mainH1: 'Online-Konverter für Dateien & Videos bis 1,5+\u00A0GB',
    mainSubtitle: 'Konvertieren Sie 1,5+\u00A0GB Videos, Audio, Fotos und Dokumente direkt im Browser — ohne Server-Upload, Warteschlangen oder Größenlimits.',
    dropzoneHint: 'Dateien hierher ziehen oder zum Auswählen klicken',
    dropTitle: 'Dateien hierher ziehen oder zum Auswählen klicken',
    dropSubtitlePrefix: 'Oder nutzen Sie ',
    dropSubtitleSuffix: ' zum direkten Einfügen aus der Zwischenablage',
    chooseFilesBtn: 'Dateien auswählen',
    clipboardActive: 'Zwischenablage aktiv',
    privacy100: '100% Browser-Datenschutz',
    magicByte: 'Automatische Magic-Byte-Erkennung',
    unlimitedSize: 'Unbegrenzte Dateigröße (RAM)',
    noGoogleAuth: 'Kein Google- / Yandex-Login',
    zeroTelemetry: 'Keine Telemetrie oder Tracking',
    private100: '100% PRIVAT',
    ffmpegEngineDesc: 'FFmpeg.wasm- & WebCodecs-Engine direkt in Ihrem Browser.',
    privacyPolicy: 'Datenschutzerklärung',
    termsOfService: 'Nutzungsbedingungen',
    aboutUsAndContacts: 'Über uns & Kontakte',
    aboutPageTitle: 'Über das Projekt AllConvert',
    aboutPageHeading: 'Über AllConvert',
    aboutPageDesc: 'AllConvert ist ein kostenloser Online-Dienst zur Konvertierung von Bildern, Videos, Audio und Dokumenten. Alle Vorgänge werden lokal in Ihrem Browser mittels WebAssembly und FFmpeg.wasm ausgeführt. Dateien werden nicht auf Server hochgeladen, was maximale Privatsphäre und Geschwindigkeit garantiert.',
    aboutGoalTitle: 'Unser Ziel',
    aboutGoalDesc: 'Ein einfaches und sicheres Werkzeug anzubieten, das ohne Registrierung, ohne Dateianzahlbeschränkungen und ohne Datenübertragung an Dritte funktioniert.',
    contactHeading: 'Kontakte',
    contactDesc: 'Bei Fragen zum Dienst, Vorschlägen für neue Formate oder Zusammenarbeit:',
    contactEmailLabel: 'E-Mail:',
    zeroServerUploads: 'Kein Server-Upload',
    legalPrivacyContent1: 'Alle Konvertierungsvorgänge (Bilder, Videos, Audio, Dokumente) werden ausschließlich im Arbeitsspeicher Ihres Browsers mittels WebAssembly, FFmpeg.wasm und WebCodecs ausgeführt. Dateien werden nicht auf AllConvert-Server hochgeladen oder an Dritte weitergegeben.',
    legalPrivacyContent2: 'Wir empfangen und speichern den Inhalt Ihrer Dateien nicht. Wir verlangen keine Registrierung, keinen Namen, keine E-Mail, Telefonnummer oder sonstige personenbezogene Daten.',
    legalPrivacyContent3: 'Der Konvertierungsverlauf, Einstellungen und Benutzeroberflächen-Präferenzen (Theme, Sprache) werden nur lokal in der IndexedDB und im localStorage Ihres Browsers gespeichert. Sie können diese Daten jederzeit löschen.',
    legalPrivacyContent4: 'Auf der Website wird ein anonymisiertes Analysesystem verwendet, um die Besucherzahlen zu erfassen und die Leistung des Dienstes zu verbessern.\n\nCookies werden verwendet:\n- um Ihre Einstellungen der Benutzeroberfläche (Sprache, Theme) zu speichern;\n- von Werbepartnern von Drittanbietern, um relevante Werbung anzuzeigen.\n\nSie können die Verwendung von Cookies in Ihren Browsereinstellungen einschränken oder deaktivieren. Bitte beachten Sie, dass das Deaktivieren von Cookies die korrekte Funktion einiger Website-Funktionen beeinträchtigen kann.',
    legalPrivacyContent5: 'Da Dateien lokal verarbeitet werden, ist das Risiko von Datenlecks minimal. Wir empfehlen die Verwendung aktueller Browser und das Schließen vertraulicher Dateien auf gemeinsam genutzten Geräten.',
    legalPrivacyContent6: 'Wir können diese Datenschutzerklärung aktualisieren. Die aktuelle Version ist stets auf dieser Seite verfügbar. Letzte Aktualisierung: 02.08.2026.',
    legalPrivacyContent7: 'Bei Fragen zum Datenschutz schreiben Sie bitte an privacy@allconvert.ru.',
    legalTermsContent1: 'Durch die Nutzung von allconvert.ru (nachfolgend — Dienst) stimmen Sie diesen Bedingungen zu. Der Dienst wird kostenlos "wie besehen" (as is) für den privaten und beruflichen Gebrauch bereitgestellt.',
    legalTermsContent2: 'AllConvert ist ein Online-Dateikonverter, der vollständig im Browser des Nutzers läuft. Die Verarbeitung erfolgt lokal ohne Server-Uploads.',
    legalTermsContent3: 'Sie sind allein verantwortlich für: die Rechtmäßigkeit der konvertierten Dateien; die Einhaltung des Urheberrechts; und die Folgen der Nutzung der Konvertierungsergebnisse.',
    legalTermsContent4: 'Die Dienstverwaltung haftet nicht für: Browserabstürze oder unzureichenden Arbeitsspeicher; Verlust ungespeicherter Ergebnisse; Ausgabequalität oder Softwarekompatibilität.',
    legalTermsContent5: 'Design, Code, Texte und der Name AllConvert sind geistiges Eigentum des Rechteinhabers. Das Kopieren oder Verbreiten von Elementen des Dienstes ohne Genehmigung ist untersagt.',
    legalTermsContent6: 'Wir behalten uns das Recht vor, diese Vereinbarung zu ändern. Die fortgesetzte Nutzung nach Veröffentlichung von Änderungen gilt als Zustimmung zur neuen Version.',
    legalTermsContent7: 'Bei Fragen zum Dienst: info@allconvert.ru.',
    aboutAdv1Title: '100% Datenschutz',
    aboutAdv1Desc: 'Dateien werden mittels WebAssembly direkt auf Ihrem Gerät verarbeitet. Sie werden niemals an Server gesendet.',
    aboutAdv2Title: 'Keine Limits oder Warteschlangen',
    aboutAdv2Desc: 'Konvertieren Sie Fotos, Audio, Dokumente und sogar große 1,5+ GB Videos ohne Abos oder Warteschlangen — per WebCodecs-Hardwarebeschleunigung und direktem Disk-Streaming in Chromium-Browsern.',
    understoodBtn: 'Verstanden',
    linkCopied: 'Link in die Zwischenablage kopiert!',
    guideTitle: 'Benutzerhandbuch & Anleitung',
    guideSub: 'Alle Funktionen, Regeln und Möglichkeiten des AllConvert-Medienkonverters',
    guidePrivacyTitle: '100% Datenschutz & Sicherheit',
    guidePrivacyDesc: 'Alle Ihre Dateien werden ausschließlich in Ihrem Browser über WebAssembly (FFmpeg WASM) und HTML5 Canvas verarbeitet. Keine Datei wird an Server gesendet!',
    guideWasmBadge: '100% WebAssembly • Keine Server-Uploads',
    guideStepsTitle: 'Schnellstart in 3 Schritten',
    guideStep1Title: 'Dateien hinzufügen',
    guideStep1Desc: 'Ziehen Sie Dateien in den Bereich oder klicken Sie auf "Dateien auswählen".',
    guideStep1Sub: '✓ Mehrere Dateien per Drag & Drop',
    guideStep2Title: 'Formate wählen',
    guideStep2Desc: 'Legen Sie Zielformate einzeln fest oder nutzen Sie die Kontrollleiste für die Stapelverarbeitung.',
    guideStep2Sub: '✓ Einzel- oder Gruppeneinstellungen',
    guideStep3Title: 'Konvertieren & herunterladen',
    guideStep3Desc: 'Klicken Sie auf "Konvertieren" und laden Sie fertige Dateien einzeln oder als ZIP-Archiv herunter.',
    guideStep3Sub: '✓ Schnelle RAM-Konvertierung & ZIP-Archiv',
    guideSectorsTitle: 'Intelligente Kategorien & isolierte Stapelsteuerung',
    guideSectorsItem1Title: 'Registerkarte Universal',
    guideSectorsItem1: 'Zeigt die gesamte Warteschlange aller Dateitypen an (Bilder, Audio, Video, Dokumente).',
    guideSectorsItem2Title: 'Dauerhafte Auswahl',
    guideSectorsItem2: 'Ausgewählte Dateien bleiben beim Wechsel zwischen Audio, Video, Bild oder Dokumenten erhalten.',
    guideSectorsItem3Title: 'Isolierte Stapelaktionen',
    guideSectorsItem3: 'Bei Auswahl einer Kategorie wirken Massen-Buttons NUR auf Dateien dieser Kategorie.',
    guideSmartBatchTitle: 'Intelligente Stapelauswahl & Kompatibilitätsmatrix',
    guideSmartBatchSub: 'Typenkompatibilitätsschutz',
    guideSmartBatchDesc: 'Bei der Formatauswahl aus dem Stapel-Dropdown filtert das System automatisch nach Medientyp: Grafikformate (.webp, .png, .jpg) gelten NUR für Bilder, Audioformate (.mp3, .wav) NUR für Audio, Videoformate (.mp4, .webm) NUR für Video und Dokumentenformate (.pdf, .docx, .txt) NUR für Dokumente. Alle anderen Dateien behalten ihr Zielformat bei.',
    guideCategoryImages: 'Bilder',
    guideCategoryVideo: 'Video',
    guideCategoryAudio: 'Audio',
    guideCategoryDocs: 'Dokumente',
    guideOverwriteWarningTitle: 'Warnung vor Überschreiben im Stapelmodus',
    guideOverwriteWarningDesc: 'Das Anwenden eines Formats aus dem Stapel-Dropdown auf eine ausgewählte Gruppe aktualisiert das Zielformat für alle passenden Dateien in dieser Gruppe.',
    guideZipTitle: 'Download als ein ZIP-Archiv',
    guideZipDesc: 'Nach der Konvertierung müssen Sie nicht jede Datei einzeln anklicken. Klicken Sie auf "Alle als ZIP", um alle verarbeiteten Dateien direkt im Speicher in ein Archiv zu packen!',
    guideRecommendedSizesTitle: 'Empfohlene Dateigrößen',
    guideRecommendedSizesDesc: 'Da die Verarbeitung lokal auf Ihrem Gerät ohne Upload auf einen Server erfolgt, hängt die maximale Dateigröße von der Leistung Ihres Computers und der RAM-Kapazität ab.',
    guideSizeImagesDocs: 'Bilder und Dokumente: Unbegrenzt (Stapelverarbeitung von 100+ Dateien).',
    guideSizeAudio: 'Audiodateien: Bis zu 1–2 GB.',
    guideSizeVideo: 'Videodateien: Empfohlen bis zu 2 GB pro Datei für eine stabile und schnelle Verarbeitung.',
    guideFormatsTitle: 'Unterstützte Formate',
    guideNoAuth: 'Ohne Registrierung und ohne kostenpflichtige Abos',
    guideBtn: 'Anleitung / Info',
    guideCtaTitle: 'Bereit für die lokale Dateikonvertierung?',
    startConvertingNow: 'Jetzt konvertieren',
    shareSiteBtn: 'Link teilen',
    shareFileTitle: 'Datei teilen',
    shareFileDesc: 'Datei lokal im Browser konvertiert. Sie können sie direkt über System-Apps (Telegram, WhatsApp, E-Mail) teilen oder herunterladen.',
    shareFileNativeBtn: 'Datei über Browser teilen',
    shareFileLocalNote: '100% Datenschutz: Die Datei wird direkt aus dem Browser-Speicher ohne Server-Upload geteilt.',
    bookmarkBtn: 'Lesezeichen',
    bookmarkToast: 'Drücken Sie Strg+D (Cmd+D auf Mac), um die Seite zu speichern!',
    onlineConverterBadge: 'Online-Konverter',
    aboutFormatTitle: (from, to) => `Über das ${from}-Format und die Konvertierung in ${to}`,
    howToConvertStepsTitle: (from, to) => `In 3 einfachen Schritten ${from} in ${to} konvertieren`,
    faqTitle: 'Häufig gestellte Fragen (FAQ)',
    homeBreadcrumb: 'Startseite',
    converterBreadcrumb: 'Konverter',
    footerDesc: '100% clientseitige Dateikonvertierung im Browser. Keine Server-Uploads.',
    footerCopyright: 'Alle Rechte vorbehalten.',
    privacyPrinciple: 'Das Grundprinzip von AllConvert ist die 100% lokale Dateiverarbeitung. Ihre Daten verlassen niemals Ihr Gerät.',
    privacySec1Title: '1. Dateiverarbeitung',
    privacySec1Text: 'Alle Konvertierungsvorgänge werden ausschließlich im Arbeitsspeicher des Browsers ausgeführt.',
    privacySec2Title: '2. Daten, die wir nicht erfassen',
    privacySec2Text: 'Wir empfangen und speichern keine Dateiinhalte. Keine Registrierung erforderlich.',
    privacySec3Title: '3. Lokale Speicherung',
    privacySec3Text: 'Verlauf und Einstellungen werden nur lokal in IndexedDB und localStorage gespeichert.',
    privacySec4Title: '4. Analytik, Werbung und Cookies',
    privacySec5Title: '5. Sicherheit',
    privacySec6Title: '6. Richtlinienaktualisierungen',
    privacySec7Title: '7. Kontakte',
    termsSec1Title: '1. Allgemeine Bestimmungen',
    termsSec1Text: 'Der Dienst wird kostenlos "wie besehen" (as is) für den privaten und beruflichen Gebrauch bereitgestellt.',
    termsSec2Title: '2. Dienstbeschreibung',
    termsSec2Text: 'Online-Dateikonverter, der vollständig im Browser des Nutzers läuft.',
    termsSec3Title: '3. Nutzerverantwortung',
    termsSec3Text: 'Sie sind allein für die Rechtmäßigkeit der Dateien und die Einhaltung des Urheberrechts verantwortlich.',
    termsSec4Title: '4. Haftungsbeschränkung',
    termsSec4Text: 'Die Verwaltung haftet nicht für Browserabstürze oder Speicherengpässe.',
    termsSec5Title: '5. Geistiges Eigentum',
    termsSec6Title: '6. Bedingungsänderungen',
    termsSec7Title: '7. Kontakte',
    queueSearchPlaceholder: 'Dateien nach Name oder Format suchen...',
    queueClearSearch: 'Suche zurücksetzen',
    queueNoFilesFound: (query) => `Keine Dateien für "${query}" gefunden.`,
    queueSortLabel: 'Sortierung:',
    queueSortDate: 'Hinzugefügt am',
    queueSortName: 'Dateiname',
    queueSortSize: 'Dateigröße',
    queueSortStatus: 'Status',
    queueSortFormat: 'Typ / Format',
    queueFilesCount: (count) => `${count} Datei(en)`,
    queueTableHeaderInfo: 'Quelldatei',
    queueTableHeaderOrig: 'Format',
    queueTableHeaderTarget: 'Zielformat & Modus',
    queueTableHeaderStatus: 'Konvertierung & Status',
    queueTableHeaderActions: 'Optionen',
    queueConvertAction: 'Konvertieren',
    queueCancelAction: 'Abbrechen',
    queueDownloadAction: 'Herunterladen',
    queueRetryAction: 'Wiederholen',
    queueReconvertTooltip: 'In anderes Format konvertieren',
    queuePreviewTooltip: 'Dateivorschau',
    queueShareTooltip: 'Datei teilen',
    queueDeleteTooltip: 'Aus Warteschlange entfernen',
    queueCancelTooltip: 'Konvertierung abbrechen und Datei in Warteschlange behalten',
    queueSavedToDisk: 'Auf Datenträger gespeichert',
    queueSavedToDiskTooltip: 'Datei wurde direkt auf Ihren Datenträger gestreamt, ohne den Arbeitsspeicher zu belasten',
    queueOpenFolder: 'Im Ordner öffnen',
    queueOpenFolderTooltip: 'Ordnerdialog am Speicherort der Datei öffnen',
    queueOpenFolderFallbackToast: 'Der Browser hat das Öffnen des Ordnerdialogs nicht erlaubt. Prüfen Sie den zuvor gewählten Ordner.',
    queueItemDuration: (duration) => `In ${duration}`,
    queueTotalTime: (duration) => `Gesamtzeit: ${duration}`,
    queueDiskStreamLabel: 'Direkt auf Disk',
    queuePageSettingsTooltip: 'Blatt- und Seiteneinstellungen',
    queueClearCompleted: 'Fertige löschen',
    queueClearAll: 'Warteschlange leeren',
    queueReady: 'Bereit zur Konvertierung',
    queueConverting: 'Wird konvertiert...',
    queueConverted: 'Erfolgreich konvertiert',
    queueFailed: 'Konvertierungsfehler',
    statusConverted: 'Konvertiert',
    convertedCount: (count) => `Konvertiert: ${count}`,
    queueOverallProgress: 'Gesamtfortschritt der Stapelverarbeitung',
    queueFilesProcessed: (processed, total, completed) => `${processed} von ${total} Dateien (${completed} fertig)`,
    queueConvertingFile: (name, progress, statusText) => `Wird konvertiert: ${name} (${progress}% — ${statusText})`,
    queueAllProcessed: 'Alle Dateien erfolgreich verarbeitet',
    queueReadyStatus: 'Warteschlange bereit zur Konvertierung',
    popularDirectionsTitle: 'Beliebte Konvertierungsrichtungen:',
    toDirection: (from, to) => `${from} to ${to}`,
    audioSuffix: ' (Audio)',
    faviconSuffix: ' (Favicon)',
    infoWhyBadge: 'Zuverlässigkeit & Geschwindigkeit',
    infoWhyTitle: 'Warum Benutzer AllConvert wählen',
    infoWhyDesc: 'Kombination aus clientseitiger WebAssembly-Technologie und moderner Benutzeroberfläche ohne Datenübertragung an Dritte.',
    infoBenefit1Title: '100% Absolute Privatsphäre',
    infoBenefit1Desc: 'Ihre Dateien verlassen niemals Ihr Gerät und werden nicht an externe Server gesendet. Die gesamte Verarbeitung erfolgt lokal im Arbeitsspeicher des Browsers.',
    infoBenefit1Badge: 'Kein Server-Upload',
    infoBenefit2Title: 'Stapelverarbeitung von Dateien',
    infoBenefit2Desc: 'Konvertieren Sie Dutzende oder Hunderte von Dateien auf einmal mit einem Klick. Sofortige Stapelverarbeitung im Browser und ZIP-Download.',
    infoBenefit2Badge: 'Stapel & ZIP',
    infoBenefit3Title: 'Ohne Registrierung & Limits',
    infoBenefit3Desc: 'Keine Abonnements und keine 100–500 MB Server-Limits. Selbst große Videos ab 1,5 GB lassen sich in Chrome oder Edge per WebCodecs und Disk-Streaming flüssig umwandeln.',
    infoBenefit3Badge: '100% Kostenlos',
    infoStepsBadge: 'Anleitung',
    infoStepsTitle: 'In 3 einfachen Schritten Dateien konvertieren',
    infoStepsDesc: 'Intuitiver Prozess ohne komplexe Konfiguration',
    infoStep1Title: 'Dateien hochladen',
    infoStep1Desc: 'Ziehen Sie Ihre Dateien per Drag & Drop in den Upload-Bereich oder klicken Sie auf „Dateien auswählen“. Stapelverarbeitung wird unterstützt.',
    infoStep2Title: 'Format & Einstellungen wählen',
    infoStep2Desc: 'Wählen Sie das Zielformat für jede Datei oder wenden Sie ein Format auf die gesamte Warteschlange an.',
    infoStep3Title: 'Konvertieren & Herunterladen',
    infoStep3Desc: 'Klicken Sie auf „Konvertieren“. Alle Berechnungen erfolgen lokal im Arbeitsspeicher Ihres Browsers. Speichern Sie Dateien einzeln oder als ZIP-Archiv.',
    infoFaqBadge: 'Häufige Fragen',
    infoFaqTitle: 'Häufig gestellte Fragen',
    infoFaqDesc: 'Alles, was Sie über unseren Service wissen müssen',
    infoFaqQ1: 'Ist das Konvertieren vertraulicher Dokumente und Fotos sicher?',
    infoFaqA1: 'Ja, 100% sicher. Im Gegensatz zu herkömmlichen Online-Konvertern verarbeitet AllConvert Dateien ausschließlich im Arbeitsspeicher Ihres Browsers über WebAssembly. Kein einziger Byte wird übertragen.',
    infoFaqQ2: 'Welche Dateitypen und Formate werden unterstützt?',
    infoFaqA2: 'AllConvert unterstützt über 50 Formate: Video (MP4, WEBM, AVI, MOV, MKV, GIF), Audio (MP3, WAV, AAC, OGG, FLAC), Bilder (JPG, PNG, WEBP, AVIF, HEIC, SVG) und Dokumente (PDF, TXT, HTML, XLSX, CSV).',
    infoFaqQ3: 'Ist eine Registrierung oder Softwareinstallation erforderlich?',
    infoFaqA3: 'Nein. Der Dienst ist sofort einsatzbereit. Keine Registrierung, Anmeldung oder Softwareinstallation erforderlich. Alle Bibliotheken werden direkt geladen.',
    infoFaqQ4: 'Funktioniert der Dienst ohne Internetverbindung?',
    infoFaqA4: 'Ja! Nach dem ersten Laden der Seite kann AllConvert vollständig offline arbeiten, da alle Konvertierungsmodule lokal im Cache gespeichert sind.',
    formatsCatalogLink: 'Alle Formate',
    formatsCatalogTitle: 'Katalog aller Formate und Konvertierungen',
    formatsCatalogSubtitle: 'Alle unterstützten Online-Konvertierungen für Bilder, Audio, Video und Dokumente direkt im Browser ohne Server-Upload.',
    formatsCatalogBreadcrumb: 'Alle Formate',
    relatedDirectionsTitle: 'Ähnliche Konvertierungsrichtungen',
    allFormatsCta: 'Alle Formate anzeigen',
    supportedFormatsLabel: 'Unterstützt:',
    formatsMatrixSourceLabel: 'Eingabeformate',
    formatsMatrixTargetLabel: 'Zielformate',
    formatsMatrixToolsTitle: 'Spezialisierte Konverter-Seiten',
    openConverterLabel: 'Konverter öffnen',
    mobileQueueJumpCta: (count) => `In Warteschlange: ${count} • Zu Dateien ↓`,
  },
  zh: {
    appName: 'AllConvert',
    appSub: '免费在线文件转换器',
    noAuthBadge: '100% 匿名 • 无需注册',
    noAuthTitle: '无需注册账号',
    noAuthDesc: '无需登录 Google 或 Yandex 账号，尊重您的隐私与时间。',
    localProcessTitle: '100% 浏览器本地处理',
    localProcessDesc: '您的文件绝不会离开浏览器。所有转换工作均通过 WebAssembly 和 FFmpeg.wasm 在本地执行。',
    magicTitle: '批量文件处理',
    magicDesc: '一键同时转换数十或数百个文件。本地高速批量处理并支持 ZIP 压缩包下载。',
    unlimitedTitle: '无限次重新转换',
    unlimitedDesc: '无需重新上传源文件，可随时将结果文件直接转换为其他任意格式。',
    history: '转换历史',
    settings: '设置',
    theme: '外观主题',
    language: '界面语言',
    selectFiles: '选择文件',
    selectedCount: (count) => `已选择 ${count} 个文件`,
    selectAll: '全选',
    deselectAll: '取消全选',
    clearSelection: '清除选中',
    applyFormat: '应用格式',
    convertSelected: (count) => `转换选中 (${count})`,
    deleteSelected: (count) => `删除选中 (${count})`,
    cancelSelected: (count) => `取消 (${count})`,
    downloadSelected: (count) => `下载选中 (${count})`,
    convertAll: (count) => `全部转换 (${count})`,
    cancelAll: (count) => `全部取消 (${count})`,
    conversionCancelledToast: (count) => count === 1 ? '已取消转换 — 可重新选择格式' : `已取消转换：${count} 个文件`,
    downloadAllZip: (count) => `打包下载 ZIP (${count})`,
    searchPlaceholder: '在队列中搜索文件...',
    clearSearch: '清除搜索',
    sectorAll: '全能',
    sectorAudio: '音频',
    sectorVideo: '视频',
    sectorImage: '图片',
    sectorDoc: '文档',
    badgeAllInOne: '全能一体',
    quickTarget: '快速目标:',
    mainH1: '在线文件与 1.5+\u00A0GB 大视频转换器',
    mainSubtitle: '直接在浏览器中转换 1.5+\u00A0GB 视频、音频、照片和文档——无需上传服务器、无需排队，无文件大小限制。',
    dropzoneHint: '将文件拖放到此处或点击选择',
    dropTitle: '将文件拖放到此处或点击选择',
    dropSubtitlePrefix: '或使用 ',
    dropSubtitleSuffix: ' 从剪贴板直接粘贴',
    chooseFilesBtn: '选择文件',
    clipboardActive: '剪贴板已激活',
    privacy100: '100% 浏览器隐私保护',
    magicByte: '自动 Magic-Byte 文件头识别',
    unlimitedSize: '无文件大小限制 (受限于内存)',
    noGoogleAuth: '免 Google / Yandex 登录',
    zeroTelemetry: '零遥测与数据追踪',
    private100: '100% 私密',
    ffmpegEngineDesc: '直接运行在浏览器中的 FFmpeg.wasm 与 WebCodecs 引擎。',
    privacyPolicy: '隐私政策',
    termsOfService: '服务条款',
    aboutUsAndContacts: '关于与联系',
    aboutPageTitle: '关于 AllConvert 项目',
    aboutPageHeading: '关于 AllConvert',
    aboutPageDesc: 'AllConvert 是一款免费在线图像、视频、音频和文档转换服务。所有操作均通过 WebAssembly 和 FFmpeg.wasm 在浏览器本地执行。文件绝不上传到服务器，保障极佳隐私与转换速度。',
    aboutGoalTitle: '我们的目标',
    aboutGoalDesc: '提供便捷安全的转换工具，无需注册，无文件数量限制，无需向第三方传输任何数据。',
    contactHeading: '联系方式',
    contactDesc: '关于服务使用、新格式建议或商务合作，请通过电子邮件联系：',
    contactEmailLabel: '电子邮箱：',
    zeroServerUploads: '零服务器上传',
    legalPrivacyContent1: '所有转换操作（图像、视频、音频、文档）均严格在您的浏览器内存中通过 WebAssembly、FFmpeg.wasm 和 WebCodecs 技术完成。文件绝不会上传到 AllConvert 服务器或共享给第三方。',
    legalPrivacyContent2: '我们不会接收或存储您的文件内容。使用本服务无需注册，无需提供姓名、邮箱、电话或任何其他个人信息。',
    legalPrivacyContent3: '转换历史、选项设置与界面偏好（主题、语言）仅保存在您浏览器的 IndexedDB 和 localStorage 本地存储中。您可以随时清空这些数据。',
    legalPrivacyContent4: '本网站使用匿名分析系统以统计访问量并改进服务性能。\n\nCookie 的用途包括：\n- 保存您的界面设置（语言、主题）；\n- 第三方广告合作伙伴用于展示相关广告。\n\n您可以在浏览器设置中限制或禁用 Cookie。请注意，禁用 Cookie 可能会影响网站某些功能的正常运行。',
    legalPrivacyContent5: '由于文件在本地处理，数据泄露风险极低。建议保持浏览器版本更新，并在公共设备上及时关闭敏感页面。',
    legalPrivacyContent6: '我们可能会更新本隐私政策。最新版本将随时在本页面发布。最后更新日期：2026年8月2日。',
    legalPrivacyContent7: '如需咨询隐私相关问题，请发送邮件至 privacy@allconvert.ru。',
    legalTermsContent1: '使用 allconvert.ru（以下简称“本服务”）即表示您同意本条款。本服务按“原样”(as is) 免费提供，供个人与专业用途使用。',
    legalTermsContent2: 'AllConvert 是一款完全运行在用户浏览器内部的在线文件转换器。本地处理，零服务器上传。',
    legalTermsContent3: '您需对以下事项独立承担责任：所转换源文件的合法性；遵守版权法；以及使用转换结果带来的后果。',
    legalTermsContent4: '本服务管理方不对以下情况承担责任：浏览器崩溃或设备内存不足；未保存转换结果的丢失；输出文件质量或特定软件兼容性。',
    legalTermsContent5: 'AllConvert 的设计、代码、文本和名称均为版权方知识产权。未经许可不得复制或分发。',
    legalTermsContent6: '我们保留修改本协议的权利。变更发布后继续使用本服务即视为接受新条款。',
    legalTermsContent7: '服务支持与咨询：info@allconvert.ru。',
    aboutAdv1Title: '100% 隐私保护',
    aboutAdv1Desc: '所有文件直接在您的设备上通过 WebAssembly 进行处理，绝不发送至任何服务器。',
    aboutAdv2Title: '无限制与排队',
    aboutAdv2Desc: '无需订阅或服务器排队，轻松转换照片、音频、文档乃至 1.5+ GB 大体积视频——支持 Chromium 浏览器 WebCodecs 硬件加速与磁盘流式直写。',
    understoodBtn: '我已了解',
    linkCopied: '网站链接已成功复制到剪贴板！',
    guideTitle: '用户指南与使用说明',
    guideSub: '使用 AllConvert 在浏览器中进行本地文件转换的详细指南',
    guidePrivacyTitle: '100% 隐私与安全保障',
    guidePrivacyDesc: '您的所有文件均使用 WebAssembly (FFmpeg WASM) 和 HTML5 Canvas 在浏览器内部本地处理，绝对不会上传到任何第三方服务器！',
    guideWasmBadge: '100% WebAssembly • 零服务器上传',
    guideStepsTitle: '3 步快速上手',
    guideStep1Title: '添加文件',
    guideStep1Desc: '将任何媒体文件或文档拖入顶部区域，或点击“选择文件”。',
    guideStep1Sub: '✓ 多文件拖拽区域',
    guideStep2Title: '选择格式',
    guideStep2Desc: '可为每个文件单独指定目标格式，或使用批量控制栏一键应用。',
    guideStep2Sub: '✓ 单个或批量设置',
    guideStep3Title: '转换与下载',
    guideStep3Desc: '点击“转换”，完成后可单独下载文件，或一键打包下载整批 ZIP 压缩包。',
    guideStep3Sub: '✓ 高速内存转换与 ZIP 压缩包',
    guideSectorsTitle: '智能分类与隔离式批量管理',
    guideSectorsItem1Title: '“全能”标签页',
    guideSectorsItem1: '展示所有不同类型（图片、音频、视频、文档）文件的总队列。',
    guideSectorsItem2Title: '切换分类保留选中状态',
    guideSectorsItem2: '在“音频”、“视频”、“图片”或“文档”标签页之间切换时，已勾选的文件不会被误清空。',
    guideSectorsItem3Title: '隔离式批量按钮操作',
    guideSectorsItem3: '当您切换到某个特定分类（例如“视频”）时，所有批量按钮仅作用于当前分类下的文件，互不干扰。',
    guideSmartBatchTitle: '智能批量选择与类型兼容性矩阵',
    guideSmartBatchSub: '类型兼容性保护',
    guideSmartBatchDesc: '从批量下拉菜单中选择格式时，系统会自动按媒体类型过滤：图形格式（.webp, .png, .jpg）仅应用于图片，音频格式（.mp3, .wav）仅应用于音频，视频格式（.mp4, .webm）仅应用于视频，文档格式（.pdf, .docx, .txt）仅应用于文档。所有其他类型的文件将保持现有的目标格式不变。',
    guideCategoryImages: '图片',
    guideCategoryVideo: '视频',
    guideCategoryAudio: '音频',
    guideCategoryDocs: '文档',
    guideOverwriteWarningTitle: '批量格式覆盖警告',
    guideOverwriteWarningDesc: '从批量下拉菜单应用格式时，将更新选中组中所有匹配文件的目标格式。',
    guideZipTitle: '一键打包 ZIP 压缩包下载',
    guideZipDesc: '转换完成后，无需逐个手动点击下载。只需点击“打包下载 ZIP”，系统就会在设备内存中瞬间将所有转换好的文件缝合为一个压缩包供您快速保存！',
    guideRecommendedSizesTitle: '推荐文件大小',
    guideRecommendedSizesDesc: '由于处理在您的设备上本地进行，无需上传到服务器，因此最大文件大小取决于您的计算机性能和内存容量。',
    guideSizeImagesDocs: '图像和文档：无限制（支持 100+ 文件的批量处理）。',
    guideSizeAudio: '音频文件：高达 1–2 GB。',
    guideSizeVideo: '视频文件：建议每个文件不超过 2 GB，以实现稳定快速的处理。',
    guideFormatsTitle: '支持的格式列表',
    guideNoAuth: '无需注册，零付费订阅',
    guideBtn: '指南 / 说明',
    guideCtaTitle: '准备好开始本地文件转换了吗？',
    startConvertingNow: '立即开始转换',
    shareSiteBtn: '分享链接',
    shareFileTitle: '分享文件',
    shareFileDesc: '文件已在您的浏览器中本地转换完成。您可以直接通过系统应用 (微信/Telegram/邮件) 分享或直接下载。',
    shareFileNativeBtn: '通过浏览器发送文件',
    shareFileLocalNote: '100% 隐私保护：文件直接从浏览器内存中共享，绝不会上传到任何外部服务器。',
    bookmarkBtn: '收藏本站',
    bookmarkToast: '按 Ctrl+D (Mac 请按 Cmd+D) 即可将本站加入书签！',
    onlineConverterBadge: '在线转换器',
    aboutFormatTitle: (from, to) => `关于 ${from} 格式与转换为 ${to}`,
    howToConvertStepsTitle: (from, to) => `只需 3 个简单步骤即可将 ${from} 转换为 ${to}`,
    faqTitle: '常见问题解答 (FAQ)',
    homeBreadcrumb: '首页',
    converterBreadcrumb: '转换器',
    footerDesc: '100% 浏览器客户端文件转换，数据绝不上传服务器。',
    footerCopyright: '保留所有权利。',
    privacyPrinciple: 'AllConvert 的核心原则是 100% 本地文件处理。您的数据绝不会离开您的设备。',
    privacySec1Title: '1. 文件处理方式',
    privacySec1Text: '所有转换操作均在浏览器内存中通过 WebAssembly 和 FFmpeg.wasm 本地完成。',
    privacySec2Title: '2. 我们不收集的数据',
    privacySec2Text: '我们不会接收或存储您的文件内容。使用无需注册。',
    privacySec3Title: '3. 本地存储',
    privacySec3Text: '转换历史与设置仅保存在您浏览器的 IndexedDB 和 localStorage 中。',
    privacySec4Title: '4. 分析、广告与 Cookie',
    privacySec5Title: '5. 安全保障',
    privacySec6Title: '6. 政策更新',
    privacySec7Title: '7. 联系方式',
    termsSec1Title: '1. 总则',
    termsSec1Text: '本服务按“原样”(as is) 免费提供，供个人与专业用途使用。',
    termsSec2Title: '2. 服务说明',
    termsSec2Text: '完全运行在用户浏览器内部的在线文件转换工具。',
    termsSec3Title: '3. 用户责任',
    termsSec3Text: '您需对转换文件的合法性及版权遵守承担全部责任。',
    termsSec4Title: '4. 责任限制',
    termsSec4Text: '管理方不对浏览器崩溃或设备内存不足承担责任。',
    termsSec5Title: '5. 知识产权',
    termsSec6Title: '6. 条款变更',
    termsSec7Title: '7. 联系方式',
    queueSearchPlaceholder: '按名称或格式搜索队列文件...',
    queueClearSearch: '清除搜索',
    queueNoFilesFound: (query) => `未找到与 "${query}" 匹配的文件。`,
    queueSortLabel: '排序:',
    queueSortDate: '添加日期',
    queueSortName: '文件名',
    queueSortSize: '文件大小',
    queueSortStatus: '状态',
    queueSortFormat: '类型 / 格式',
    queueFilesCount: (count) => `${count} 个文件`,
    queueTableHeaderInfo: '源文件',
    queueTableHeaderOrig: '格式',
    queueTableHeaderTarget: '目标格式与模式',
    queueTableHeaderStatus: '转换与状态',
    queueTableHeaderActions: '选项',
    queueConvertAction: '转换',
    queueCancelAction: '取消',
    queueDownloadAction: '下载',
    queueRetryAction: '重试',
    queueReconvertTooltip: '重新转换为其他格式',
    queuePreviewTooltip: '预览文件',
    queueShareTooltip: '分享文件',
    queueDeleteTooltip: '从队列中移除',
    queueCancelTooltip: '取消转换并在队列中保留文件',
    queueSavedToDisk: '已保存到磁盘',
    queueSavedToDiskTooltip: '文件已直接流式写入您的磁盘，未占用大量运行内存',
    queueOpenFolder: '在文件夹中打开',
    queueOpenFolderTooltip: '在保存文件的文件夹中打开系统窗口',
    queueOpenFolderFallbackToast: '浏览器不允许打开文件夹窗口，请在您之前选择的文件夹中查看文件。',
    queueItemDuration: (duration) => `用时 ${duration}`,
    queueTotalTime: (duration) => `总用时: ${duration}`,
    queueDiskStreamLabel: '流式写入磁盘',
    queuePageSettingsTooltip: '工作表与页面设置',
    queueClearCompleted: '清除已完成',
    queueClearAll: '清空队列',
    queueReady: '准备转换',
    queueConverting: '正在转换...',
    queueConverted: '转换成功',
    queueFailed: '转换失败',
    statusConverted: '已转换',
    convertedCount: (count) => `已转换: ${count}`,
    queueOverallProgress: '批量转换总进度',
    queueFilesProcessed: (processed, total, completed) => `${processed} / ${total} 个文件 (${completed} 个完成)`,
    queueConvertingFile: (name, progress, statusText) => `正在转换: ${name} (${progress}% — ${statusText})`,
    queueAllProcessed: '所有文件均已成功处理',
    queueReadyStatus: '队列已准备好进行转换',
    popularDirectionsTitle: '热门转换方向：',
    toDirection: (from, to) => `${from} 转 ${to}`,
    audioSuffix: ' (音频)',
    faviconSuffix: ' (Favicon)',
    infoWhyBadge: '可靠与高效',
    infoWhyTitle: '为什么选择 AllConvert',
    infoWhyDesc: '结合前端 WebAssembly 技术与现代界面，无需将数据传输至第三方服务器。',
    infoBenefit1Title: '100% 绝对隐私保护',
    infoBenefit1Desc: '您的文件绝不会离开您的设备或传送到外部服务器。所有处理都在浏览器内存中本地完成。',
    infoBenefit1Badge: '零服务器上传',
    infoBenefit2Title: '批量文件转换 (Batch)',
    infoBenefit2Desc: '一键同时转换数十或数百个文件。在浏览器中进行即时批量处理并下载 ZIP 压缩包。',
    infoBenefit2Badge: '批量与 ZIP',
    infoBenefit3Title: '无需注册，无限制',
    infoBenefit3Desc: '无需订阅，无 100–500 MB 云端上传限制。支持通过 WebCodecs 硬件加速与磁盘流式写入在 Chrome、Edge 中流畅处理 1.5+ GB 大型视频文件。',
    infoBenefit3Badge: '100% 免费',
    infoStepsBadge: '操作指南',
    infoStepsTitle: '只需 3 个简单步骤即可转换文件',
    infoStepsDesc: '直观便捷的过程，无需复杂配置',
    infoStep1Title: '上传文件',
    infoStep1Desc: '将文件拖放至上传区域或点击“选择文件”。支持多文件同时批量处理。',
    infoStep2Title: '选择格式与设置',
    infoStep2Desc: '为每个文件选择目标格式，或将统一格式应用于整个队列。需要时可选择质量预设。',
    infoStep3Title: '转换并下载',
    infoStep3Desc: '点击“转换”。所有计算都在您的浏览器内存中本地完成。可单独保存文件或下载 ZIP 压缩包。',
    infoFaqBadge: '常见问题',
    infoFaqTitle: '常见问题解答',
    infoFaqDesc: '关于我们服务您需要了解的一切',
    infoFaqQ1: '转换敏感文档和照片安全吗？',
    infoFaqA1: '是的，100% 安全。与传统在线转换器不同，AllConvert 通过 WebAssembly 完全在您的浏览器内存中处理文件，绝不向网络传输任何字节。',
    infoFaqQ2: '支持哪些文件类型和格式？',
    infoFaqA2: 'AllConvert 支持 50 多种格式：视频 (MP4, WEBM, AVI, MOV, MKV, GIF)，音频 (MP3, WAV, AAC, OGG, FLAC)，图像 (JPG, PNG, WEBP, AVIF, HEIC, SVG) 以及文档 (PDF, TXT, HTML, XLSX, CSV)。',
    infoFaqQ3: '需要注册或安装第三方软件吗？',
    infoFaqA3: '不需要。打开页面即可直接使用，无需注册、登录或下载安装任何软件。所有模块均直接加载至浏览器中。',
    infoFaqQ4: '服务可以在没有网络连接的情况下工作吗？',
    infoFaqA4: '是的！首次加载网页后，AllConvert 即可完全离线工作，因为所有转换模块都已保存在浏览器缓存中。',
    formatsCatalogLink: '全部格式',
    formatsCatalogTitle: '支持格式与转换方向目录',
    formatsCatalogSubtitle: '浏览所有在浏览器本地 100% 离线安全处理的图像、音频、视频与文档在线转换工具。',
    formatsCatalogBreadcrumb: '全部格式',
    relatedDirectionsTitle: '相关转换推荐',
    allFormatsCta: '查看全部格式',
    supportedFormatsLabel: '支持格式：',
    formatsMatrixSourceLabel: '支持输入格式',
    formatsMatrixTargetLabel: '支持导出格式',
    formatsMatrixToolsTitle: '专项转换工具页面',
    openConverterLabel: '打开转换器',
    mobileQueueJumpCta: (count) => `队列中: ${count} • 查看文件 ↓`,
  },
};

export const getTranslation = (langCode: string): TranslationDictionary => {
  return translations[langCode as LanguageCode] || translations.ru;
};

export function formatDirectionLabel(
  from: string,
  to: string,
  suffixKey?: 'audio' | 'favicon',
  language: string = 'ru'
): string {
  const t = getTranslation(language);
  const displayFrom = from === 'GIF_VID' ? 'GIF' : from;
  const displayTo = to === 'GIF_VID' ? 'GIF' : to;
  let result = t.toDirection(displayFrom, displayTo);
  if (suffixKey === 'audio') {
    result += t.audioSuffix;
  } else if (suffixKey === 'favicon') {
    result += t.faviconSuffix;
  }
  return result;
}

export function getLocalizedPath(path: string, lang?: string): string {
  if (!path || path === '/') {
    return !lang || lang === 'ru' ? '/' : `/${lang}/`;
  }
  let cleanPath = path.startsWith('/') ? path : '/' + path;
  cleanPath = cleanPath.replace(/^\/(ru|en|zh|es|de)(\/|$)/, '/');
  if (!cleanPath.startsWith('/')) cleanPath = '/' + cleanPath;
  if (!cleanPath.endsWith('/')) {
    cleanPath = cleanPath + '/';
  }
  if (!lang || lang === 'ru') {
    return cleanPath;
  }
  if (cleanPath === '/') {
    return `/${lang}/`;
  }
  return `/${lang}${cleanPath}`;
}

export function formatEtaSeconds(seconds?: number | null, lang: string = 'ru'): string {
  if (seconds === null || seconds === undefined || !Number.isFinite(seconds) || seconds <= 0) {
    return '';
  }
  const total = Math.max(1, Math.round(seconds));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;

  const units: Record<string, { h: string; m: string; s: string }> = {
    ru: { h: 'ч', m: 'м', s: 'с' },
    en: { h: 'h', m: 'm', s: 's' },
    es: { h: 'h', m: 'm', s: 's' },
    de: { h: 'Std', m: 'Min', s: 'Sek' },
    zh: { h: '时', m: '分', s: '秒' },
  };
  const u = units[lang] || units.ru;

  if (h > 0) {
    return `~${h}${u.h} ${m}${u.m}`;
  }
  if (m > 0) {
    return `~${m}${u.m} ${s}${u.s}`;
  }
  return `~${s}${u.s}`;
}

export function formatDurationMs(ms?: number | null, lang: string = 'ru'): string {
  if (ms === null || ms === undefined || !Number.isFinite(ms) || ms <= 0) {
    return '';
  }

  const units: Record<string, { h: string; m: string; s: string }> = {
    ru: { h: 'ч', m: 'м', s: 'с' },
    en: { h: 'h', m: 'm', s: 's' },
    es: { h: 'h', m: 'm', s: 's' },
    de: { h: 'Std', m: 'Min', s: 'Sek' },
    zh: { h: '时', m: '分', s: '秒' },
  };
  const u = units[lang] || units.ru;

  if (ms < 10_000) {
    const sec = Math.max(0.1, ms / 1000);
    return `${sec.toFixed(1)}${u.s}`;
  }

  const total = Math.max(1, Math.round(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;

  if (h > 0) {
    return `${h}${u.h} ${m}${u.m}`;
  }
  if (m > 0) {
    return `${m}${u.m} ${s}${u.s}`;
  }
  return `${s}${u.s}`;
}


