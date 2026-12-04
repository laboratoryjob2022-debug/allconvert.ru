const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

const distDir = path.join(__dirname, '..', 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');
const sitemapPath = path.join(__dirname, '..', 'public', 'sitemap.xml');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('Error: dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');

// Compile TypeScript helpers to temporary CommonJS directory
const tmpBundleDir = path.join(__dirname, '.tmp-bundle');
try {
  esbuild.buildSync({
    entryPoints: [
      path.join(__dirname, '..', 'src', 'lib', 'seoPages.ts'),
      path.join(__dirname, '..', 'src', 'lib', 'i18n.ts'),
      path.join(__dirname, '..', 'src', 'lib', 'formatDossier.ts')
    ],
    bundle: true,
    outdir: tmpBundleDir,
    format: 'cjs',
    platform: 'node',
    outExtension: { '.js': '.cjs' }
  });
} catch (err) {
  console.error('Failed to bundle TypeScript modules for prerender:', err);
  process.exit(1);
}

const seoPagesModule = require(path.join(tmpBundleDir, 'seoPages.cjs'));
const i18nModule = require(path.join(tmpBundleDir, 'i18n.cjs'));
const formatDossierModule = require(path.join(tmpBundleDir, 'formatDossier.cjs'));

const { POPULAR_SEO_ROUTES, getSeoPageDataBySlug, getLocalizedSeoRoute } = seoPagesModule;
const { translations, formatDirectionLabel } = i18nModule;
const { getDetailedConversionDossier } = formatDossierModule;

const SUPPORTED_LANGS = ['ru', 'en', 'zh', 'es', 'de'];

const OG_LOCALE_MAP = {
  ru: 'ru_RU',
  en: 'en_US',
  zh: 'zh_CN',
  es: 'es_ES',
  de: 'de_DE'
};

const FEATURE_LIST_MAP = {
  ru: [
    "100% локальная обработка файлов в браузере без отправки на сервер",
    "Конвертация видео, аудио, графики и документов любых размеров в ОЗУ",
    "Технологии FFmpeg.wasm и WebCodecs для максимальной скорости",
    "Без регистрации, без Google / Yandex Auth и без слежки"
  ],
  en: [
    "100% local browser file processing without server uploads",
    "Convert video, audio, graphics, and documents of any size in RAM",
    "FFmpeg.wasm and WebCodecs technologies for maximum speed",
    "No registration, no Google/Yandex Auth, and no tracking"
  ],
  zh: [
    "100% 浏览器本地文件处理，无需上传至服务器",
    "在内存中转换任意大小的视频、音频、图像和文档",
    "采用 FFmpeg.wasm 和 WebCodecs 技术实现极速转换",
    "无需注册，无 Google / Yandex 登录，零追踪"
  ],
  es: [
    "Procesamiento de archivos 100% local en el navegador sin envíos al servidor",
    "Convierta video, audio, imágenes y documentos de cualquier tamaño en memoria RAM",
    "Tecnología FFmpeg.wasm y WebCodecs para máxima velocidad",
    "Sin registro, sin autenticación de Google/Yandex y sin seguimiento"
  ],
  de: [
    "100% lokale Dateiverarbeitung im Browser ohne Server-Uploads",
    "Konvertieren Sie Videos, Audio, Grafiken und Dokumente jeder Größe im Arbeitsspeicher",
    "FFmpeg.wasm- und WebCodecs-Technologien für maximale Geschwindigkeit",
    "Ohne Registrierung, ohne Google / Yandex Auth und ohne Tracking"
  ]
};

// Collect all normalized routes
const routes = new Set(['/', '/formats', '/privacy', '/terms', '/about', '/guide']);

// Add all routes from POPULAR_SEO_ROUTES
for (const slug of Object.keys(POPULAR_SEO_ROUTES)) {
  routes.add(`/convert/${slug}`);
}

// Add all routes from existing sitemap.xml
if (fs.existsSync(sitemapPath)) {
  const sitemapContent = fs.readFileSync(sitemapPath, 'utf-8');
  const matches = sitemapContent.match(/<loc>https?:\/\/[^\/]+(\/[^<]*)<\/loc>/g);
  if (matches) {
    for (const m of matches) {
      let route = m.replace(/<loc>https?:\/\/[^\/]+/, '').replace('</loc>', '').split('?')[0];
      route = route.replace(/^\/(en|zh|es|de)(\/|$)/, '$2');
      if (route) {
        if (route.includes('pdf-to-docx')) continue;
        routes.add(route.endsWith('/') && route !== '/' ? route.slice(0, -1) : route);
      }
    }
  }
}

// Generate updated multilingual sitemap.xml
function generateSitemap(routesSet, supportedLangs) {
  const today = new Date().toISOString().split('T')[0];
  const urlEntries = [];

  for (const routePath of routesSet) {
    if (routePath.includes('pdf-to-docx')) continue;

    let cleanRoute = routePath;
    if (!cleanRoute.startsWith('/')) cleanRoute = '/' + cleanRoute;
    if (cleanRoute !== '/' && !cleanRoute.endsWith('/')) {
      cleanRoute = cleanRoute + '/';
    }

    let changefreq = 'daily';
    let priority = '0.8';

    if (cleanRoute === '/') {
      priority = '1.0';
      changefreq = 'daily';
    } else if (cleanRoute === '/privacy/' || cleanRoute === '/terms/') {
      priority = '0.5';
      changefreq = 'monthly';
    } else if (cleanRoute === '/about/') {
      priority = '0.6';
      changefreq = 'monthly';
    } else if (cleanRoute === '/guide/' || cleanRoute === '/formats/') {
      priority = '0.9';
      changefreq = 'weekly';
    }

    for (const lang of supportedLangs) {
      const loc = lang === 'ru' 
        ? `https://allconvert.ru${cleanRoute}`
        : `https://allconvert.ru/${lang}${cleanRoute}`;

      const alternates = [
        `<xhtml:link rel="alternate" hreflang="ru" href="https://allconvert.ru${cleanRoute}" />`,
        `<xhtml:link rel="alternate" hreflang="en" href="https://allconvert.ru/en${cleanRoute}" />`,
        `<xhtml:link rel="alternate" hreflang="zh" href="https://allconvert.ru/zh${cleanRoute}" />`,
        `<xhtml:link rel="alternate" hreflang="es" href="https://allconvert.ru/es${cleanRoute}" />`,
        `<xhtml:link rel="alternate" hreflang="de" href="https://allconvert.ru/de${cleanRoute}" />`,
        `<xhtml:link rel="alternate" hreflang="x-default" href="https://allconvert.ru${cleanRoute}" />`
      ].join('\n    ');

      urlEntries.push(`  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
    ${alternates}
  </url>`);
    }
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlEntries.join('\n')}
</urlset>
`;
}

const freshSitemapContent = generateSitemap(routes, SUPPORTED_LANGS);
fs.writeFileSync(sitemapPath, freshSitemapContent, 'utf-8');
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), freshSitemapContent, 'utf-8');
console.log(`[SITEMAP] Generated updated sitemap.xml with ${routes.size * SUPPORTED_LANGS.length} localized URLs and lastmod=${new Date().toISOString().split('T')[0]}`);

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getLocPath(rawPath, lang) {
  if (!rawPath || rawPath === '/') return lang === 'ru' ? '/' : `/${lang}/`;
  let normalized = rawPath.startsWith('/') ? rawPath : '/' + rawPath;
  if (!normalized.endsWith('/')) normalized = normalized + '/';
  if (lang === 'ru') return normalized;
  return `/${lang}${normalized}`;
}

function injectMetadata(html, { lang, title, description, keywords, canonicalUrl, bodyContent, additionalJsonLd }) {
  let output = html;

  // Replace or inject <html lang="...">
  output = output.replace(/<html(\s+[^>]*)lang="[^"]*"/i, `<html$1lang="${lang}"`);
  if (!/<html[^>]*lang=/i.test(output)) {
    output = output.replace(/<html/i, `<html lang="${lang}"`);
  }

  // Replace Title tag
  output = output.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);

  // Strip pre-existing meta tags that we will clean-generate
  output = output.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>\n?/gi, '');
  output = output.replace(/<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>\n?/gi, '');
  output = output.replace(/<meta\s+property="og:[^"]*"\s+content="[^"]*"\s*\/?>\n?/gi, '');
  output = output.replace(/<meta\s+name="twitter:[^"]*"\s+content="[^"]*"\s*\/?>\n?/gi, '');
  output = output.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>\n?/gi, '');
  output = output.replace(/<link\s+rel="alternate"\s+hreflang="[^"]*"\s+href="[^"]*"\s*\/?>\n?/gi, '');

  // Strip legacy script tags if present
  output = output.replace(/<script>\s*window\.__PRERENDER_LANG_DATA__[\s\S]*?<\/script>\n?/gi, '');

  // Strip pre-existing JSON-LD script from base index.html
  output = output.replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>\n?/gi, '');

  const ogLocale = OG_LOCALE_MAP[lang] || 'ru_RU';
  const rawBasePath = canonicalUrl.split('?')[0].replace('https://allconvert.ru', '').replace(/^\/(en|zh|es|de)/, '');
  let basePath = rawBasePath === '' ? '/' : rawBasePath;
  if (!basePath.startsWith('/')) basePath = '/' + basePath;
  if (basePath !== '/' && !basePath.endsWith('/')) basePath = basePath + '/';

  const hreflangTags = [
    `<link rel="alternate" hreflang="ru" href="https://allconvert.ru${basePath}">`,
    `<link rel="alternate" hreflang="en" href="https://allconvert.ru/en${basePath}">`,
    `<link rel="alternate" hreflang="zh" href="https://allconvert.ru/zh${basePath}">`,
    `<link rel="alternate" hreflang="es" href="https://allconvert.ru/es${basePath}">`,
    `<link rel="alternate" hreflang="de" href="https://allconvert.ru/de${basePath}">`,
    `<link rel="alternate" hreflang="x-default" href="https://allconvert.ru${basePath}">`
  ].join('\n  ');

  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "AllConvert",
    "url": canonicalUrl,
    "image": "https://allconvert.ru/og-image.png",
    "logo": "https://allconvert.ru/android-chrome-512x512.png",
    "description": description,
    "applicationCategory": "MultimediaApplication",
    "operatingSystem": "All",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "featureList": FEATURE_LIST_MAP[lang] || FEATURE_LIST_MAP.ru
  };

  const jsonLdScript = `<script type="application/ld+json">\n${JSON.stringify(jsonLdData, null, 2)}\n</script>`;
  const additionalJsonLdScripts = (additionalJsonLd || []).map(
    (item) => `<script type="application/ld+json">\n${JSON.stringify(item, null, 2)}\n</script>`
  ).join('\n  ');

  const metaTags = [
    `<meta name="description" content="${escapeHtml(description)}">`,
    keywords ? `<meta name="keywords" content="${escapeHtml(keywords)}">` : '',
    `<meta property="og:locale" content="${ogLocale}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:title" content="${escapeHtml(title)}">`,
    `<meta property="og:description" content="${escapeHtml(description)}">`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}">`,
    `<meta property="og:site_name" content="AllConvert">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escapeHtml(title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(description)}">`,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}">`,
    hreflangTags,
    jsonLdScript,
    additionalJsonLdScripts
  ].filter(Boolean).join('\n  ');

  output = output.replace('</head>', `  ${metaTags}\n</head>`);

  // Body content pre-rendering directly into #root
  if (bodyContent) {
    output = output.replace('<div id="root"></div>', `<div id="root">${bodyContent}</div>`);
  }

  return output;
}

// Helper to construct pre-rendered HTML structure for each route and language
function renderRouteContent(routePath, lang = 'ru') {
  const t = translations[lang] || translations.ru;
  let normalizedRoute = routePath === '/' ? '/' : routePath;
  if (!normalizedRoute.startsWith('/')) normalizedRoute = '/' + normalizedRoute;
  if (normalizedRoute !== '/' && !normalizedRoute.endsWith('/')) normalizedRoute = normalizedRoute + '/';

  const canonicalUrl = lang === 'ru' 
    ? `https://allconvert.ru${normalizedRoute}`
    : `https://allconvert.ru/${lang}${normalizedRoute}`;

  const homeHref = getLocPath('/', lang);
  const formatsHref = getLocPath('/formats', lang);
  const guideHref = getLocPath('/guide', lang);
  const privacyHref = getLocPath('/privacy', lang);
  const termsHref = getLocPath('/terms', lang);
  const aboutHref = getLocPath('/about', lang);

  if (routePath === '/' || routePath === '') {
    const title = `${t.appName} — ${t.appSub}`;
    const description = t.mainSubtitle;
    const keywordsDict = {
      ru: 'онлайн конвертер, конвертировать файлы, конвертер видео, конвертер аудио, конвертер изображений, бесплатно',
      en: 'free online file converter, video converter, audio converter, image converter, convert files online',
      zh: '在线文件转换器, 免费视频转换, 音频转换, 图像转换, 在线转换',
      es: 'convertidor de archivos en línea, convertidor de video, convertidor de audio, convertidor de imágenes',
      de: 'kostenloser online dateiumwandler, video konverter, audio konverter, bild konverter'
    };
    const keywords = keywordsDict[lang] || keywordsDict.ru;

    const featuredSlugs = [
      'heic-to-jpg', 'png-to-jpg', 'webp-to-jpg', 'pdf-to-word',
      'mp4-to-mp3', 'mov-to-mp3', 'wav-to-mp3', 'xlsx-to-csv',
      'pdf-to-txt', 'avif-to-jpg', 'pdf-to-png', 'mov-to-mp4'
    ];
    const featuredLinksHtml = featuredSlugs
      .map((slug) => POPULAR_SEO_ROUTES[slug])
      .filter(Boolean)
      .map((route) => {
        const href = getLocPath(`/convert/${route.slug}`, lang);
        const label = formatDirectionLabel(route.fromFormat, route.toFormat, undefined, lang);
        return `<a href="${href}" style="display:inline-block;padding:0.5rem 0.875rem;border-radius:0.75rem;background:#1e293b;color:#e2e8f0;text-decoration:none;border:1px solid #334155;">${escapeHtml(label)}</a>`;
      })
      .join(' ');

    const bodyContent = `
      <header style="padding:1rem;background:#0f172a;color:#fff;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1rem;">
        <a href="${homeHref}" style="font-weight:bold;font-size:1.25rem;color:#fff;text-decoration:none;">All<span style="color:#38bdf8;">Convert</span></a>
        <nav><a href="${formatsHref}" style="color:#38bdf8;margin-right:1rem;">${escapeHtml(t.formatsCatalogLink)}</a><a href="${guideHref}" style="color:#94a3b8;margin-right:1rem;">${escapeHtml(t.guideBtn)}</a><a href="${privacyHref}" style="color:#94a3b8;margin-right:1rem;">${escapeHtml(t.privacyPolicy)}</a><a href="${termsHref}" style="color:#94a3b8;margin-right:1rem;">${escapeHtml(t.termsOfService)}</a><a href="${aboutHref}" style="color:#94a3b8;">${escapeHtml(t.aboutUsAndContacts)}</a></nav>
      </header>
      <main style="max-width:1200px;margin:2rem auto;padding:0 1rem;font-family:sans-serif;color:#f8fafc;">
        <h1 style="font-size:2rem;font-weight:800;margin-bottom:0.5rem;">${escapeHtml(t.appName)} — ${escapeHtml(t.appSub)}</h1>
        <p style="font-size:1.125rem;color:#cbd5e1;margin-bottom:2rem;">${escapeHtml(t.mainSubtitle)}</p>
        <section style="margin-bottom:2rem;">
          <h2 style="font-size:1.125rem;font-weight:700;color:#e2e8f0;margin-bottom:0.75rem;">${escapeHtml(t.popularDirectionsTitle)}</h2>
          <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">${featuredLinksHtml}</div>
          <p style="margin-top:0.875rem;"><a href="${formatsHref}" style="color:#38bdf8;font-weight:600;text-decoration:none;">${escapeHtml(t.allFormatsCta)} →</a></p>
        </section>
        <section style="background:#1e293b;padding:1.5rem;border-radius:1rem;margin-bottom:2rem;">
          <h2 style="font-size:1.25rem;font-weight:700;color:#38bdf8;margin-bottom:0.5rem;">${escapeHtml(t.noAuthTitle)}</h2>
          <p style="color:#94a3b8;">${escapeHtml(t.noAuthDesc)}</p>
        </section>
        <section style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1.5rem;margin-bottom:2rem;">
          <div style="background:#1e293b;padding:1.25rem;border-radius:1rem;">
            <h3 style="font-weight:bold;color:#f8fafc;margin-bottom:0.5rem;">${escapeHtml(t.aboutAdv1Title)}</h3>
            <p style="font-size:0.875rem;color:#94a3b8;">${escapeHtml(t.aboutAdv1Desc)}</p>
          </div>
          <div style="background:#1e293b;padding:1.25rem;border-radius:1rem;">
            <h3 style="font-weight:bold;color:#f8fafc;margin-bottom:0.5rem;">${escapeHtml(t.aboutAdv2Title)}</h3>
            <p style="font-size:0.875rem;color:#94a3b8;">${escapeHtml(t.aboutAdv2Desc)}</p>
          </div>
        </section>
      </main>
      <footer style="border-top:1px solid #334155;padding:2rem 1rem;color:#64748b;font-size:0.875rem;text-align:center;">
        <nav style="margin-bottom:0.75rem;"><a href="${formatsHref}" style="color:#94a3b8;margin:0 0.5rem;">${escapeHtml(t.formatsCatalogLink)}</a><a href="${privacyHref}" style="color:#94a3b8;margin:0 0.5rem;">${escapeHtml(t.privacyPolicy)}</a><a href="${termsHref}" style="color:#94a3b8;margin:0 0.5rem;">${escapeHtml(t.termsOfService)}</a><a href="${aboutHref}" style="color:#94a3b8;margin:0 0.5rem;">${escapeHtml(t.aboutUsAndContacts)}</a></nav>
        <p>© ${new Date().getFullYear()} AllConvert.ru. ${escapeHtml(t.footerCopyright)}</p>
      </footer>
    `;
    return { lang, title, description, keywords, canonicalUrl, bodyContent };
  }

  if (routePath === '/formats') {
    const title = `${t.formatsCatalogTitle} — AllConvert`;
    const description = t.formatsCatalogSubtitle;
    const keywords = `${t.formatsCatalogTitle}, AllConvert`;
    const allRoutes = Object.values(POPULAR_SEO_ROUTES);
    const categories = [
      { id: 'image', title: t.sectorImage },
      { id: 'audio', title: t.sectorAudio },
      { id: 'video', title: t.sectorVideo },
      { id: 'document', title: t.sectorDoc },
    ];

    const sectionsHtml = categories.map((cat) => {
      const catRoutes = allRoutes.filter((r) => r.category === cat.id);
      if (catRoutes.length === 0) return '';
      const cardsHtml = catRoutes.map((route) => {
        const localized = getLocalizedSeoRoute(route, lang);
        const href = getLocPath(`/convert/${route.slug}`, lang);
        const label = formatDirectionLabel(route.fromFormat, route.toFormat, undefined, lang);
        return `<a href="${href}" style="display:block;background:#1e293b;padding:1rem;border-radius:0.75rem;text-decoration:none;border:1px solid #334155;"><strong style="color:#38bdf8;display:block;margin-bottom:0.25rem;">${escapeHtml(label)}</strong><span style="font-size:0.875rem;color:#94a3b8;">${escapeHtml(localized.subtitle)}</span></a>`;
      }).join('');

      return `<section style="margin:2rem 0;"><h2 style="font-size:1.5rem;font-weight:bold;color:#fff;margin-bottom:1rem;">${escapeHtml(cat.title)}</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1rem;">${cardsHtml}</div></section>`;
    }).join('');

    const bodyContent = `
      <header style="padding:1rem;background:#0f172a;color:#fff;display:flex;align-items:center;justify-content:space-between;">
        <a href="${homeHref}" style="font-weight:bold;font-size:1.25rem;color:#fff;text-decoration:none;">All<span style="color:#38bdf8;">Convert</span></a>
        <nav><a href="${guideHref}" style="color:#94a3b8;margin-right:1rem;">${escapeHtml(t.guideBtn)}</a><a href="${privacyHref}" style="color:#94a3b8;margin-right:1rem;">${escapeHtml(t.privacyPolicy)}</a><a href="${aboutHref}" style="color:#94a3b8;">${escapeHtml(t.aboutUsAndContacts)}</a></nav>
      </header>
      <main style="max-width:1100px;margin:2rem auto;padding:0 1rem;font-family:sans-serif;color:#f8fafc;">
        <nav style="font-size:0.875rem;color:#94a3b8;margin-bottom:1.5rem;"><a href="${homeHref}" style="color:#38bdf8;">${escapeHtml(t.homeBreadcrumb)}</a> / <span>${escapeHtml(t.formatsCatalogBreadcrumb)}</span></nav>
        <h1 style="font-size:2.25rem;font-weight:800;margin-bottom:0.75rem;">${escapeHtml(t.formatsCatalogTitle)}</h1>
        <p style="font-size:1.125rem;color:#cbd5e1;margin-bottom:2rem;line-height:1.6;">${escapeHtml(t.formatsCatalogSubtitle)}</p>
        ${sectionsHtml}
      </main>
      <footer style="border-top:1px solid #334155;padding:2rem 1rem;color:#64748b;font-size:0.875rem;text-align:center;margin-top:3rem;">
        <p>© ${new Date().getFullYear()} AllConvert.ru. ${escapeHtml(t.footerCopyright)}</p>
      </footer>
    `;

    const additionalJsonLd = [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': t.homeBreadcrumb,
            'item': `https://allconvert.ru${homeHref}`
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': t.formatsCatalogBreadcrumb,
            'item': canonicalUrl
          }
        ]
      }
    ];

    return { lang, title, description, keywords, canonicalUrl, bodyContent, additionalJsonLd };
  }

  if (routePath === '/privacy') {
    const title = `${t.privacyPolicy} — AllConvert`;
    const description = `${t.privacyPrinciple} ${t.privacySec1Text}`;
    const keywords = `privacy policy AllConvert, ${t.privacyPolicy}`;
    const bodyContent = `
      <header style="padding:1rem;background:#0f172a;color:#fff;">
        <a href="${homeHref}" style="font-weight:bold;font-size:1.25rem;color:#fff;text-decoration:none;">All<span style="color:#38bdf8;">Convert</span></a>
      </header>
      <main style="max-width:900px;margin:2rem auto;padding:0 1rem;font-family:sans-serif;color:#f8fafc;">
        <h1 style="font-size:2.25rem;font-weight:800;margin-bottom:1rem;">${escapeHtml(t.privacyPolicy)}</h1>
        <p style="font-size:1.125rem;color:#34d399;font-weight:600;margin-bottom:1.5rem;">${escapeHtml(t.privacyPrinciple)}</p>
        <div style="display:flex;flex-direction:column;gap:1.5rem;line-height:1.6;color:#cbd5e1;">
          <section><h2 style="font-size:1.25rem;font-weight:bold;color:#fff;">${escapeHtml(t.privacySec1Title)}</h2><p>${escapeHtml(t.legalPrivacyContent1)}</p></section>
          <section><h2 style="font-size:1.25rem;font-weight:bold;color:#fff;">${escapeHtml(t.privacySec2Title)}</h2><p>${escapeHtml(t.legalPrivacyContent2)}</p></section>
          <section><h2 style="font-size:1.25rem;font-weight:bold;color:#fff;">${escapeHtml(t.privacySec3Title)}</h2><p>${escapeHtml(t.legalPrivacyContent3)}</p></section>
          <section><h2 style="font-size:1.25rem;font-weight:bold;color:#fff;">${escapeHtml(t.privacySec4Title)}</h2><p style="white-space:pre-line;">${escapeHtml(t.legalPrivacyContent4)}</p></section>
          <section><h2 style="font-size:1.25rem;font-weight:bold;color:#fff;">${escapeHtml(t.privacySec5Title)}</h2><p>${escapeHtml(t.legalPrivacyContent5)}</p></section>
          <section><h2 style="font-size:1.25rem;font-weight:bold;color:#fff;">${escapeHtml(t.privacySec6Title)}</h2><p>${escapeHtml(t.legalPrivacyContent6)}</p></section>
          <section><h2 style="font-size:1.25rem;font-weight:bold;color:#fff;">${escapeHtml(t.privacySec7Title)}</h2><p>${escapeHtml(t.legalPrivacyContent7)}</p></section>
        </div>
      </main>
      <footer style="border-top:1px solid #334155;padding:2rem 1rem;color:#64748b;font-size:0.875rem;text-align:center;margin-top:3rem;">
        <p>© ${new Date().getFullYear()} AllConvert.ru. ${escapeHtml(t.footerCopyright)}</p>
      </footer>
    `;
    return { lang, title, description, keywords, canonicalUrl, bodyContent };
  }

  if (routePath === '/terms') {
    const title = `${t.termsOfService} — AllConvert`;
    const description = `${t.termsSec1Text} ${t.termsSec2Text}`;
    const keywords = `terms of service AllConvert, ${t.termsOfService}`;
    const bodyContent = `
      <header style="padding:1rem;background:#0f172a;color:#fff;">
        <a href="${homeHref}" style="font-weight:bold;font-size:1.25rem;color:#fff;text-decoration:none;">All<span style="color:#38bdf8;">Convert</span></a>
      </header>
      <main style="max-width:900px;margin:2rem auto;padding:0 1rem;font-family:sans-serif;color:#f8fafc;">
        <h1 style="font-size:2.25rem;font-weight:800;margin-bottom:1rem;">${escapeHtml(t.termsOfService)}</h1>
        <div style="display:flex;flex-direction:column;gap:1.5rem;line-height:1.6;color:#cbd5e1;">
          <section><h2 style="font-size:1.25rem;font-weight:bold;color:#fff;">${escapeHtml(t.termsSec1Title)}</h2><p>${escapeHtml(t.legalTermsContent1)}</p></section>
          <section><h2 style="font-size:1.25rem;font-weight:bold;color:#fff;">${escapeHtml(t.termsSec2Title)}</h2><p>${escapeHtml(t.legalTermsContent2)}</p></section>
          <section><h2 style="font-size:1.25rem;font-weight:bold;color:#fff;">${escapeHtml(t.termsSec3Title)}</h2><p>${escapeHtml(t.legalTermsContent3)}</p></section>
          <section><h2 style="font-size:1.25rem;font-weight:bold;color:#fff;">${escapeHtml(t.termsSec4Title)}</h2><p>${escapeHtml(t.legalTermsContent4)}</p></section>
          <section><h2 style="font-size:1.25rem;font-weight:bold;color:#fff;">${escapeHtml(t.termsSec5Title)}</h2><p>${escapeHtml(t.legalTermsContent5)}</p></section>
          <section><h2 style="font-size:1.25rem;font-weight:bold;color:#fff;">${escapeHtml(t.termsSec6Title)}</h2><p>${escapeHtml(t.legalTermsContent6)}</p></section>
          <section><h2 style="font-size:1.25rem;font-weight:bold;color:#fff;">${escapeHtml(t.termsSec7Title)}</h2><p>${escapeHtml(t.legalTermsContent7)}</p></section>
        </div>
      </main>
      <footer style="border-top:1px solid #334155;padding:2rem 1rem;color:#64748b;font-size:0.875rem;text-align:center;margin-top:3rem;">
        <p>© ${new Date().getFullYear()} AllConvert.ru. ${escapeHtml(t.footerCopyright)}</p>
      </footer>
    `;
    return { lang, title, description, keywords, canonicalUrl, bodyContent };
  }

  if (routePath === '/about') {
    const title = t.aboutPageTitle;
    const description = t.aboutPageDesc;
    const keywords = `about AllConvert, ${t.aboutPageHeading}`;
    const bodyContent = `
      <header style="padding:1rem;background:#0f172a;color:#fff;">
        <a href="${homeHref}" style="font-weight:bold;font-size:1.25rem;color:#fff;text-decoration:none;">All<span style="color:#38bdf8;">Convert</span></a>
      </header>
      <main style="max-width:900px;margin:2rem auto;padding:0 1rem;font-family:sans-serif;color:#f8fafc;">
        <h1 style="font-size:2.25rem;font-weight:800;margin-bottom:1rem;">${escapeHtml(t.aboutPageHeading)}</h1>
        <p style="font-size:1.125rem;color:#cbd5e1;line-height:1.6;margin-bottom:2rem;">${escapeHtml(t.aboutPageDesc)}</p>
        <section style="background:#1e293b;padding:1.5rem;border-radius:1rem;margin-bottom:2rem;">
          <h2 style="font-size:1.25rem;font-weight:bold;color:#fff;margin-bottom:0.5rem;">${escapeHtml(t.aboutGoalTitle)}</h2>
          <p style="color:#cbd5e1;">${escapeHtml(t.aboutGoalDesc)}</p>
        </section>
        <section style="background:#1e293b;padding:1.5rem;border-radius:1rem;margin-bottom:2rem;">
          <h2 style="font-size:1.25rem;font-weight:bold;color:#fff;margin-bottom:0.5rem;">${escapeHtml(t.contactHeading)}</h2>
          <p style="color:#cbd5e1;">${escapeHtml(t.contactDesc)} <a href="mailto:info@allconvert.ru" style="color:#38bdf8;font-weight:bold;">info@allconvert.ru</a></p>
          <p style="color:#64748b;font-size:0.75rem;margin-top:0.75rem;font-family:monospace;">Verification ID: iu5kcxhy5ipl1gak</p>
        </section>
      </main>
      <footer style="border-top:1px solid #334155;padding:2rem 1rem;color:#64748b;font-size:0.875rem;text-align:center;margin-top:3rem;">
        <p>© ${new Date().getFullYear()} AllConvert.ru. ${escapeHtml(t.footerCopyright)}</p>
      </footer>
    `;
    return { lang, title, description, keywords, canonicalUrl, bodyContent };
  }

  if (routePath === '/guide') {
    const title = `${t.guideTitle} — AllConvert`;
    const description = `${t.guidePrivacyDesc} ${t.guideStepsTitle}`;
    const keywords = `инструкция AllConvert, гайд AllConvert, как конвертировать файлы, AllConvert guide`;
    const bodyContent = `
      <header style="padding:1rem;background:#0f172a;color:#fff;">
        <a href="${homeHref}" style="font-weight:bold;font-size:1.25rem;color:#fff;text-decoration:none;">All<span style="color:#38bdf8;">Convert</span></a>
      </header>
      <main style="max-width:900px;margin:2rem auto;padding:0 1rem;font-family:sans-serif;color:#f8fafc;">
        <h1 style="font-size:2.25rem;font-weight:800;margin-bottom:1rem;">${escapeHtml(t.guideTitle)}</h1>
        <p style="font-size:1.125rem;color:#cbd5e1;line-height:1.6;margin-bottom:2rem;">${escapeHtml(t.guideSub)}</p>
        <section style="background:#1e293b;padding:1.5rem;border-radius:1rem;margin-bottom:1.5rem;border:1px solid #10b981;">
          <h2 style="font-size:1.25rem;font-weight:bold;color:#34d399;margin-bottom:0.5rem;">${escapeHtml(t.guidePrivacyTitle)}</h2>
          <p style="color:#cbd5e1;">${escapeHtml(t.guidePrivacyDesc)}</p>
        </section>
        <section style="background:#1e293b;padding:1.5rem;border-radius:1rem;margin-bottom:1.5rem;">
          <h2 style="font-size:1.25rem;font-weight:bold;color:#38bdf8;margin-bottom:0.75rem;">${escapeHtml(t.guideStepsTitle)}</h2>
          <ol style="padding-left:1.25rem;color:#cbd5e1;line-height:1.8;">
            <li><strong>${escapeHtml(t.guideStep1Title)}</strong>: ${escapeHtml(t.guideStep1Desc)}</li>
            <li><strong>${escapeHtml(t.guideStep2Title)}</strong>: ${escapeHtml(t.guideStep2Desc)}</li>
            <li><strong>${escapeHtml(t.guideStep3Title)}</strong>: ${escapeHtml(t.guideStep3Desc)}</li>
          </ol>
        </section>
        <section style="background:#1e293b;padding:1.5rem;border-radius:1rem;margin-bottom:1.5rem;">
          <h2 style="font-size:1.25rem;font-weight:bold;color:#38bdf8;margin-bottom:0.5rem;">${escapeHtml(t.guideSectorsTitle)}</h2>
          <ul style="padding-left:1.25rem;color:#cbd5e1;line-height:1.8;">
            <li>${escapeHtml(t.guideSectorsItem1)}</li>
            <li>${escapeHtml(t.guideSectorsItem2)}</li>
            <li>${escapeHtml(t.guideSectorsItem3)}</li>
          </ul>
        </section>
        <section style="background:#1e293b;padding:1.5rem;border-radius:1rem;margin-bottom:1.5rem;border:1px solid #06b6d4;">
          <h2 style="font-size:1.25rem;font-weight:bold;color:#22d3ee;margin-bottom:0.5rem;">${escapeHtml(t.guideSmartBatchTitle || 'Умный массовый выбор')}</h2>
          <p style="color:#cbd5e1;line-height:1.6;">${escapeHtml(t.guideSmartBatchDesc || 'Массовое применение форматов защищено строгой матрицей типов.')}</p>
        </section>
        <section style="background:#1e293b;padding:1.5rem;border-radius:1rem;margin-bottom:1.5rem;border:1px solid #f59e0b;">
          <h2 style="font-size:1.25rem;font-weight:bold;color:#fbbf24;margin-bottom:0.5rem;">${escapeHtml(t.guideOverwriteWarningTitle || 'Предупреждение о массовой перезаписи')}</h2>
          <p style="color:#cbd5e1;line-height:1.6;">${escapeHtml(t.guideOverwriteWarningDesc || 'Применение формата обновляет все подходящие файлы в группе.')}</p>
        </section>
        <section style="background:#1e293b;padding:1.5rem;border-radius:1rem;margin-bottom:1.5rem;">
          <h2 style="font-size:1.25rem;font-weight:bold;color:#34d399;margin-bottom:0.5rem;">${escapeHtml(t.guideZipTitle)}</h2>
          <p style="color:#cbd5e1;">${escapeHtml(t.guideZipDesc)}</p>
        </section>
      </main>
      <footer style="border-top:1px solid #334155;padding:2rem 1rem;color:#64748b;font-size:0.875rem;text-align:center;margin-top:3rem;">
        <p>© ${new Date().getFullYear()} AllConvert.ru. ${escapeHtml(t.footerCopyright)}</p>
      </footer>
    `;
    return { lang, title, description, keywords, canonicalUrl, bodyContent };
  }

  if (routePath.startsWith('/convert/')) {
    const slug = routePath.replace('/convert/', '');
    const rawData = getSeoPageDataBySlug(slug);
    const seoData = getLocalizedSeoRoute(rawData, lang);
    const dossier = getDetailedConversionDossier(
      seoData.fromFormat,
      seoData.toFormat,
      seoData.category,
      lang
    );

    // Combine dossier FAQs with route-specific FAQs without duplicates
    const allFaqs = [...(dossier.faqs || [])];
    if (seoData.faqs && seoData.faqs.length > 0) {
      seoData.faqs.forEach((customFaq) => {
        if (!allFaqs.some((item) => item.q.toLowerCase() === customFaq.q.toLowerCase())) {
          allFaqs.push(customFaq);
        }
      });
    }

    const title = seoData.title;
    const description = seoData.metaDescription;

    const keywordsDict = {
      ru: `${seoData.fromFormat} в ${seoData.toFormat}, конвертер ${seoData.fromFormat} в ${seoData.toFormat}, перевести ${seoData.fromFormat} в ${seoData.toFormat} онлайн бесплатно`,
      en: `convert ${seoData.fromFormat} to ${seoData.toFormat}, ${seoData.fromFormat} to ${seoData.toFormat} converter, free online ${seoData.fromFormat} to ${seoData.toFormat}`,
      zh: `${seoData.fromFormat} 转 ${seoData.toFormat}, ${seoData.fromFormat} 转 ${seoData.toFormat} 转换器, 在线免费 ${seoData.fromFormat} 转 ${seoData.toFormat}`,
      es: `convertir ${seoData.fromFormat} a ${seoData.toFormat}, convertidor ${seoData.fromFormat} a ${seoData.toFormat} gratis en línea`,
      de: `${seoData.fromFormat} in ${seoData.toFormat} umwandeln, ${seoData.fromFormat} in ${seoData.toFormat} konverter kostenlos`
    };
    const keywords = keywordsDict[lang] || keywordsDict.ru;

    const stepsHtml = seoData.steps
      ? seoData.steps.map(s => `<li style="margin-bottom:0.5rem;"><strong>${escapeHtml(s.title)}</strong> — ${escapeHtml(s.text)}</li>`).join('')
      : '';

    const featuresHtml = seoData.features
      ? seoData.features.map(f => `<div style="background:#1e293b;padding:1rem;border-radius:0.75rem;"><h3 style="font-weight:bold;color:#f8fafc;margin-bottom:0.25rem;">${escapeHtml(f.title)}</h3><p style="font-size:0.875rem;color:#94a3b8;">${escapeHtml(f.text)}</p></div>`).join('')
      : '';

    const renderProfileHtml = (profile) => {
      if (!profile) return '';
      const prosList = (profile.pros || []).map((p) => `<li>${escapeHtml(p)}</li>`).join('');
      const consList = (profile.cons || []).map((c) => `<li>${escapeHtml(c)}</li>`).join('');
      const specs = profile.technicalSpecs || {};
      return `
        <div style="background:#1e293b;padding:1.25rem;border-radius:0.75rem;margin-bottom:1.25rem;">
          <h3 style="font-size:1.125rem;font-weight:bold;color:#38bdf8;margin-bottom:0.5rem;">${escapeHtml(profile.fullName)} (${escapeHtml(profile.name)})</h3>
          <p style="color:#cbd5e1;line-height:1.6;margin-bottom:0.75rem;">${escapeHtml(profile.definition)}</p>
          <p style="color:#94a3b8;line-height:1.6;margin-bottom:0.75rem;">${escapeHtml(profile.applications)}</p>
          <ul style="color:#cbd5e1;font-size:0.875rem;padding-left:1.25rem;margin-bottom:0.75rem;">
            ${specs.compression ? `<li>${escapeHtml(specs.compression)}</li>` : ''}
            ${specs.bitDepthOrColor ? `<li>${escapeHtml(specs.bitDepthOrColor)}</li>` : ''}
            ${specs.sampleRateOrResolution ? `<li>${escapeHtml(specs.sampleRateOrResolution)}</li>` : ''}
            ${specs.channelsOrAlpha ? `<li>${escapeHtml(specs.channelsOrAlpha)}</li>` : ''}
            ${specs.standards ? `<li>${escapeHtml(specs.standards)}</li>` : ''}
          </ul>
          ${prosList ? `<ul style="color:#86efac;font-size:0.875rem;padding-left:1.25rem;margin-bottom:0.5rem;">${prosList}</ul>` : ''}
          ${consList ? `<ul style="color:#fda4af;font-size:0.875rem;padding-left:1.25rem;">${consList}</ul>` : ''}
        </div>
      `;
    };

    const dossierHtml = `
      <section style="margin:2rem 0;">
        <h2 style="font-size:1.5rem;font-weight:bold;margin-bottom:1rem;">${escapeHtml(t.aboutFormatTitle(seoData.fromFormat, seoData.toFormat))}</h2>
        ${renderProfileHtml(dossier.fromProfile)}
        ${renderProfileHtml(dossier.toProfile)}
      </section>
    `;

    const faqsHtml = allFaqs.length > 0
      ? allFaqs.map(faq => `<details open style="background:#1e293b;padding:1rem;border-radius:0.75rem;margin-bottom:0.5rem;"><summary style="font-weight:bold;color:#f8fafc;cursor:pointer;">${escapeHtml(faq.q)}</summary><p style="margin-top:0.5rem;color:#cbd5e1;font-size:0.875rem;">${escapeHtml(faq.a)}</p></details>`).join('')
      : '';

    const relatedRoutes = Object.values(POPULAR_SEO_ROUTES)
      .filter((r) => r.slug !== seoData.slug && r.category === seoData.category)
      .slice(0, 6);
    const relatedHtml = relatedRoutes.length > 0
      ? `<section style="margin:2rem 0;"><h2 style="font-size:1.25rem;font-weight:bold;margin-bottom:0.75rem;">${escapeHtml(t.relatedDirectionsTitle)}</h2><div style="display:flex;flex-wrap:wrap;gap:0.5rem;">${relatedRoutes.map((rel) => `<a href="${getLocPath(`/convert/${rel.slug}`, lang)}" style="padding:0.5rem 0.875rem;border-radius:0.75rem;background:#1e293b;color:#38bdf8;text-decoration:none;border:1px solid #334155;">${escapeHtml(formatDirectionLabel(rel.fromFormat, rel.toFormat, undefined, lang))}</a>`).join(' ')}</div><p style="margin-top:0.75rem;"><a href="${formatsHref}" style="color:#38bdf8;">${escapeHtml(t.allFormatsCta)} →</a></p></section>`
      : '';

    const bodyContent = `
      <header style="padding:1rem;background:#0f172a;color:#fff;display:flex;align-items:center;justify-content:space-between;">
        <a href="${homeHref}" style="font-weight:bold;font-size:1.25rem;color:#fff;text-decoration:none;">All<span style="color:#38bdf8;">Convert</span></a>
        <nav><a href="${formatsHref}" style="color:#38bdf8;margin-right:1rem;">${escapeHtml(t.formatsCatalogLink)}</a><a href="${privacyHref}" style="color:#94a3b8;">${escapeHtml(t.privacyPolicy)}</a></nav>
      </header>
      <main style="max-width:1000px;margin:2rem auto;padding:0 1rem;font-family:sans-serif;color:#f8fafc;">
        <nav style="font-size:0.875rem;color:#94a3b8;margin-bottom:1.5rem;"><a href="${homeHref}" style="color:#38bdf8;">AllConvert</a> / <span>${escapeHtml(seoData.fromFormat)} → ${escapeHtml(seoData.toFormat)}</span></nav>
        <h1 style="font-size:2.25rem;font-weight:800;margin-bottom:0.75rem;">${escapeHtml(seoData.h1)}</h1>
        <p style="font-size:1.125rem;color:#cbd5e1;margin-bottom:2rem;line-height:1.6;">${escapeHtml(seoData.subtitle)}</p>
        
        ${seoData.descriptionParagraphs ? seoData.descriptionParagraphs.map(p => `<p style="margin-bottom:1rem;color:#94a3b8;line-height:1.6;">${escapeHtml(p)}</p>`).join('') : ''}

        ${stepsHtml ? `<section style="margin:2rem 0;"><h2 style="font-size:1.5rem;font-weight:bold;margin-bottom:1rem;">${escapeHtml(t.howToConvertStepsTitle(seoData.fromFormat, seoData.toFormat))}</h2><ol style="padding-left:1.25rem;color:#cbd5e1;">${stepsHtml}</ol></section>` : ''}

        ${featuresHtml ? `<section style="margin:2rem 0;"><h2 style="font-size:1.5rem;font-weight:bold;margin-bottom:1rem;">AllConvert</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:1rem;">${featuresHtml}</div></section>` : ''}

        ${dossierHtml}

        ${faqsHtml ? `<section style="margin:2rem 0;"><h2 style="font-size:1.5rem;font-weight:bold;margin-bottom:1rem;">${escapeHtml(t.faqTitle)}</h2><div>${faqsHtml}</div></section>` : ''}

        ${relatedHtml}
      </main>
      <footer style="border-top:1px solid #334155;padding:2rem 1rem;color:#64748b;font-size:0.875rem;text-align:center;margin-top:3rem;">
        <nav style="margin-bottom:0.75rem;"><a href="${formatsHref}" style="color:#94a3b8;margin:0 0.5rem;">${escapeHtml(t.formatsCatalogLink)}</a><a href="${privacyHref}" style="color:#94a3b8;margin:0 0.5rem;">${escapeHtml(t.privacyPolicy)}</a><a href="${termsHref}" style="color:#94a3b8;margin:0 0.5rem;">${escapeHtml(t.termsOfService)}</a><a href="${aboutHref}" style="color:#94a3b8;margin:0 0.5rem;">${escapeHtml(t.aboutUsAndContacts)}</a></nav>
        <p>© ${new Date().getFullYear()} AllConvert.ru. ${escapeHtml(t.footerCopyright)}</p>
      </footer>
    `;

    const additionalJsonLd = [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': t.homeBreadcrumb || 'Главная',
            'item': `https://allconvert.ru${getLocPath('/', lang)}`
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': `${seoData.fromFormat} → ${seoData.toFormat}`,
            'item': canonicalUrl
          }
        ]
      }
    ];

    if (allFaqs.length > 0) {
      additionalJsonLd.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': allFaqs.map(faq => ({
          '@type': 'Question',
          'name': faq.q,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': faq.a
          }
        }))
      });
    }

    return { lang, title, description, keywords, canonicalUrl, bodyContent, additionalJsonLd };
  }

  return {
    lang,
    title: `${t.appName} — ${t.appSub}`,
    description: t.mainSubtitle,
    keywords: '',
    canonicalUrl,
    bodyContent: ''
  };
}

console.log(`[PRERENDER] Found ${routes.size} static routes to prerender in ${SUPPORTED_LANGS.length} languages.`);

let count = 0;
for (const routePath of routes) {
  for (const lang of SUPPORTED_LANGS) {
    const pageMeta = renderRouteContent(routePath, lang);
    const renderedHtml = injectMetadata(baseHtml, pageMeta);

    if (lang === 'ru') {
      if (routePath === '/' || routePath === '') {
        fs.writeFileSync(indexHtmlPath, renderedHtml, 'utf-8');
      } else {
        const segments = routePath.split('/').filter(Boolean);
        const targetDir = path.join(distDir, ...segments);
        fs.mkdirSync(targetDir, { recursive: true });

        const targetFile = path.join(targetDir, 'index.html');
        fs.writeFileSync(targetFile, renderedHtml, 'utf-8');
      }
    } else {
      if (routePath === '/' || routePath === '') {
        const targetDir = path.join(distDir, lang);
        fs.mkdirSync(targetDir, { recursive: true });
        fs.writeFileSync(path.join(targetDir, 'index.html'), renderedHtml, 'utf-8');
      } else {
        const segments = routePath.split('/').filter(Boolean);
        const targetDir = path.join(distDir, lang, ...segments);
        fs.mkdirSync(targetDir, { recursive: true });

        const targetFile = path.join(targetDir, 'index.html');
        fs.writeFileSync(targetFile, renderedHtml, 'utf-8');
      }
    }
    count++;
  }
}

// Clean up temporary bundle directory
try {
  fs.rmSync(tmpBundleDir, { recursive: true, force: true });
} catch (e) {}

console.log(`[PRERENDER] Successfully prerendered ${count} clean localized static HTML files into dist!`);
