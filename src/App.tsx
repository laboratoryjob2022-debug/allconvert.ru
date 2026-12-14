import React, { Suspense, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { SectorNav } from './components/SectorNav';
import { DropZone } from './components/DropZone';
import { ToastNotification } from './components/ToastNotification';
import { FooterAdZone } from './components/FooterAdZone';
import { YandexDesktopAd } from './components/YandexDesktopAd';
import { YandexDesktopLeftAd } from './components/YandexDesktopLeftAd';
import { YandexMobileTopAd } from './components/YandexMobileTopAd';
import { YandexSearchBar } from './components/YandexSearchBar';
import { InfoSection } from './components/InfoSection';
import { useConverterStore } from './store/useConverterStore';

const BatchControls = React.lazy(() =>
  import('./components/BatchControls').then((m) => ({ default: m.BatchControls }))
);
const QueueTable = React.lazy(() =>
  import('./components/QueueTable').then((m) => ({ default: m.QueueTable }))
);
const FilePreviewModal = React.lazy(() =>
  import('./components/FilePreviewModal').then((m) => ({ default: m.FilePreviewModal }))
);
const ShareModal = React.lazy(() =>
  import('./components/ShareModal').then((m) => ({ default: m.ShareModal }))
);
const HistoryDrawer = React.lazy(() =>
  import('./components/HistoryDrawer').then((m) => ({ default: m.HistoryDrawer }))
);
const SettingsModal = React.lazy(() =>
  import('./components/SettingsModal').then((m) => ({ default: m.SettingsModal }))
);
const GuideModal = React.lazy(() =>
  import('./components/GuideModal').then((m) => ({ default: m.GuideModal }))
);
const SeoConversionPage = React.lazy(() =>
  import('./components/SeoConversionPage').then((m) => ({ default: m.SeoConversionPage }))
);
const LegalPages = React.lazy(() =>
  import('./components/LegalPages').then((m) => ({ default: m.LegalPages }))
);
const GuidePage = React.lazy(() =>
  import('./components/GuidePage').then((m) => ({ default: m.GuidePage }))
);
const FormatsCatalogPage = React.lazy(() =>
  import('./components/FormatsCatalogPage').then((m) => ({ default: m.FormatsCatalogPage }))
);
import { getTranslation, getLocalizedPath } from './lib/i18n';
import { getSeoPageDataBySlug, SeoConversionRoute, getLocalizedSeoRoute } from './lib/seoPages';
import { Lock, CheckCircle2 } from 'lucide-react';

export type RouteType = 'home' | 'convert' | 'formats' | 'privacy' | 'terms' | 'about' | 'guide';

export interface RouteState {
  type: RouteType;
  slug: string;
}

export function getLanguageFromURL(): string {
  const pathPrefixMatch = window.location.pathname.match(/^\/(ru|en|zh|es|de)(\/|$)/);
  if (pathPrefixMatch && pathPrefixMatch[1]) {
    return pathPrefixMatch[1];
  }
  const hashPrefixMatch = window.location.hash.match(/^#?\/(ru|en|zh|es|de)(\/|$)/);
  if (hashPrefixMatch && hashPrefixMatch[1]) {
    return hashPrefixMatch[1];
  }
  const urlParams = new URLSearchParams(window.location.search);
  const langParam = urlParams.get('lang');
  if (langParam && ['ru', 'en', 'es', 'de', 'zh'].includes(langParam)) {
    return langParam;
  }
  // URL is the Single Source of Truth: if no prefix or param is present, default strictly to 'ru'
  return 'ru';
}

function getRouteStateFromPath(): RouteState {
  let rawPath = window.location.pathname.replace(/^\/+|\/+$/g, '');
  // Strip language prefix if present (e.g. zh/convert/ -> convert/ or zh -> '')
  rawPath = rawPath.replace(/^(ru|en|zh|es|de)(\/|$)/, '');

  if (rawPath === 'formats') return { type: 'formats', slug: 'formats' };
  if (rawPath === 'privacy') return { type: 'privacy', slug: 'privacy' };
  if (rawPath === 'terms') return { type: 'terms', slug: 'terms' };
  if (rawPath === 'about' || rawPath === 'contact' || rawPath === 'contacts') return { type: 'about', slug: 'about' };
  if (rawPath === 'guide') return { type: 'guide', slug: 'guide' };

  if (rawPath.startsWith('convert/')) {
    return { type: 'convert', slug: rawPath.replace(/^convert\//, '') };
  }
  if (rawPath.includes('-to-')) {
    return { type: 'convert', slug: rawPath };
  }

  let rawHash = window.location.hash.replace(/^#+|\/+$/g, '');
  rawHash = rawHash.replace(/^(ru|en|zh|es|de)(\/|$)/, '');
  if (rawHash === 'formats') return { type: 'formats', slug: 'formats' };
  if (rawHash === 'privacy') return { type: 'privacy', slug: 'privacy' };
  if (rawHash === 'terms') return { type: 'terms', slug: 'terms' };
  if (rawHash === 'about' || rawHash === 'contact' || rawHash === 'contacts') return { type: 'about', slug: 'about' };
  if (rawHash === 'guide') return { type: 'guide', slug: 'guide' };
  if (rawHash.startsWith('convert/')) {
    return { type: 'convert', slug: rawHash.replace(/^convert\//, '') };
  }
  if (rawHash.includes('-to-')) {
    return { type: 'convert', slug: rawHash };
  }

  return { type: 'home', slug: '' };
}

export default function App() {
  const {
    queue,
    loadHistoryFromDB,
    theme,
    language,
    setLanguage,
    setPresetTargetFormat,
    setActiveSector,
  } = useConverterStore();
  const [routeState, setRouteState] = useState<RouteState>(() => getRouteStateFromPath());
  const [seoData, setSeoData] = useState<SeoConversionRoute | null>(null);
  const [isMobileAdVisible, setIsMobileAdVisible] = useState(false);

  // Sync language from URL path prefix on mount and whenever URL changes
  useEffect(() => {
    const targetLang = getLanguageFromURL();
    if (language !== targetLang) {
      setLanguage(targetLang);
    }
  }, [setLanguage, language]);

  useEffect(() => {
    loadHistoryFromDB();
  }, [loadHistoryFromDB]);

  // Listen to popstate for URL routing & language sync
  useEffect(() => {
    const handleLocationChange = () => {
      const state = getRouteStateFromPath();
      setRouteState(state);

      const targetLang = getLanguageFromURL();
      if (language !== targetLang) {
        setLanguage(targetLang);
      }
    };

    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, [language, setLanguage]);

  const effectiveLang = language || getLanguageFromURL();
  const t = getTranslation(effectiveLang);

  // Update meta tags and converter preset target format when route or language changes
  useEffect(() => {
    document.documentElement.lang = language || 'ru';
    document.documentElement.setAttribute('data-theme', theme || 'studio-light');
    if (theme === 'studio-dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }

    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');

    const ensureMeta = (attr: 'name' | 'property', key: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      return el;
    };

    const metaDesc = ensureMeta('name', 'description');
    const ogTitle = ensureMeta('property', 'og:title');
    const ogDesc = ensureMeta('property', 'og:description');
    const ogUrl = ensureMeta('property', 'og:url');
    const ogLocale = ensureMeta('property', 'og:locale');
    const twitterTitle = ensureMeta('name', 'twitter:title');
    const twitterDesc = ensureMeta('name', 'twitter:description');

    const ogLocaleMap: Record<string, string> = {
      ru: 'ru_RU',
      en: 'en_US',
      zh: 'zh_CN',
      es: 'es_ES',
      de: 'de_DE',
    };
    ogLocale.setAttribute('content', ogLocaleMap[effectiveLang] || 'ru_RU');

    // Determine current canonical URL path
    const rawBasePath = (routeState.type === 'convert' && routeState.slug)
      ? `/convert/${routeState.slug}/`
      : (routeState.type === 'formats'
        ? '/formats/'
        : (routeState.type === 'privacy' ? '/privacy/' : (routeState.type === 'terms' ? '/terms/' : (routeState.type === 'about' ? '/about/' : (routeState.type === 'guide' ? '/guide/' : '/')))));

    const canonicalPath = (language === 'ru' || !language)
      ? (rawBasePath === '/' ? 'https://allconvert.ru/' : `https://allconvert.ru${rawBasePath}`)
      : (rawBasePath === '/' ? `https://allconvert.ru/${language}/` : `https://allconvert.ru/${language}${rawBasePath}`);

    // Set canonical link URL & og:url dynamically
    canonicalLink.setAttribute('href', canonicalPath);
    ogUrl.setAttribute('content', canonicalPath);

    // Manage hreflang links dynamically
    const hreflangs = [
      { code: 'ru', href: rawBasePath === '/' ? 'https://allconvert.ru/' : `https://allconvert.ru${rawBasePath}` },
      { code: 'en', href: rawBasePath === '/' ? 'https://allconvert.ru/en/' : `https://allconvert.ru/en${rawBasePath}` },
      { code: 'zh', href: rawBasePath === '/' ? 'https://allconvert.ru/zh/' : `https://allconvert.ru/zh${rawBasePath}` },
      { code: 'es', href: rawBasePath === '/' ? 'https://allconvert.ru/es/' : `https://allconvert.ru/es${rawBasePath}` },
      { code: 'de', href: rawBasePath === '/' ? 'https://allconvert.ru/de/' : `https://allconvert.ru/de${rawBasePath}` },
      { code: 'x-default', href: rawBasePath === '/' ? 'https://allconvert.ru/' : `https://allconvert.ru${rawBasePath}` },
    ];

    hreflangs.forEach(({ code, href }) => {
      let link = document.querySelector(`link[rel="alternate"][hreflang="${code}"]`);
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'alternate');
        link.setAttribute('hreflang', code);
        document.head.appendChild(link);
      }
      link.setAttribute('href', href);
    });

    const applyPageMeta = (title: string, desc: string) => {
      document.title = title;
      metaDesc.setAttribute('content', desc);
      ogTitle.setAttribute('content', title);
      ogDesc.setAttribute('content', desc);
      twitterTitle.setAttribute('content', title);
      twitterDesc.setAttribute('content', desc);
    };

    if (routeState.type === 'home') {
      setSeoData(null);
      setPresetTargetFormat(null);
      applyPageMeta(`${t.appName} — ${t.appSub}`, t.mainSubtitle);
      return;
    }

    if (routeState.type === 'privacy') {
      setSeoData(null);
      setPresetTargetFormat(null);
      applyPageMeta(`${t.privacyPolicy} — AllConvert`, `${t.privacyPrinciple} ${t.privacySec1Text}`);
      return;
    }

    if (routeState.type === 'terms') {
      setSeoData(null);
      setPresetTargetFormat(null);
      applyPageMeta(`${t.termsOfService} — AllConvert`, `${t.termsSec1Text} ${t.termsSec2Text}`);
      return;
    }

    if (routeState.type === 'about') {
      setSeoData(null);
      setPresetTargetFormat(null);
      applyPageMeta(t.aboutPageTitle, t.aboutPageDesc);
      return;
    }

    if (routeState.type === 'formats') {
      setSeoData(null);
      setPresetTargetFormat(null);
      applyPageMeta(`${t.formatsCatalogTitle} — AllConvert`, t.formatsCatalogSubtitle);
      return;
    }

    if (routeState.type === 'guide') {
      setSeoData(null);
      setPresetTargetFormat(null);
      applyPageMeta(`${t.guideTitle} — AllConvert`, `${t.guidePrivacyDesc} ${t.guideStepsTitle}`);
      return;
    }

    if (routeState.type === 'convert') {
      const rawData = getSeoPageDataBySlug(routeState.slug);
      const localizedData = getLocalizedSeoRoute(rawData, language);

      setSeoData(localizedData);
      const targetPreset =
        localizedData.category === 'video' && localizedData.toFormat === 'GIF'
          ? 'GIF_VID'
          : localizedData.toFormat === 'Word (DOCX)'
          ? 'DOCX'
          : localizedData.toFormat;
      setPresetTargetFormat(targetPreset);
      setActiveSector(localizedData.category);

      applyPageMeta(localizedData.title, localizedData.metaDescription);
    }
  }, [routeState, language, effectiveLang, theme, setPresetTargetFormat, setActiveSector, t]);

  const handleNavigateRoute = (target: string) => {
    let newPath = '/';
    if (target === 'formats' || target === '/formats') newPath = '/formats';
    else if (target === 'privacy' || target === '/privacy') newPath = '/privacy';
    else if (target === 'terms' || target === '/terms') newPath = '/terms';
    else if (target === 'about' || target === '/about' || target === 'contact' || target === '/contact' || target === 'contacts' || target === '/contacts') newPath = '/about';
    else if (target === 'guide' || target === '/guide') newPath = '/guide';
    else if (target) newPath = target.startsWith('/') ? target : `/convert/${target}`;

    const localizedPath = getLocalizedPath(newPath, language);
    window.history.pushState({}, '', localizedPath);
    setRouteState(getRouteStateFromPath());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };


  return (
    <div
      data-theme={theme || 'studio-light'}
      className={`min-h-screen bg-[#f8fafc] text-slate-900 dark:bg-[#070a12] dark:text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white overflow-x-clip transition-[padding] duration-200 ${
        isMobileAdVisible ? 'pt-[60px] min-[1640px]:pt-0' : 'pt-0'
      }`}
    >
      {/* Mobile Top Sticky Banner (<= 60px) */}
      <YandexMobileTopAd
        routeType={routeState.type}
        onVisibilityChange={setIsMobileAdVisible}
      />

      {/* Main Navigation Bar */}
      <Navbar />

      {/* Central Content Area with Sticky Side Gutters for Desktop Ads (Left & Right) */}
      <div className="relative w-full max-w-7xl mx-auto flex-1 flex flex-col">
        <YandexDesktopLeftAd routeType={routeState.type} />
        <YandexDesktopAd routeType={routeState.type} />

        {/* Top Breadcrumbs - Unified across all pages to prevent CLS */}
        <div className="w-full px-3 sm:px-4 pt-2 sm:pt-4 pb-0.5 sm:pb-1 min-h-[32px] sm:min-h-[40px] flex items-center">
          <nav className="flex items-center text-sm font-medium text-slate-500 dark:text-slate-400 space-x-2">
            {routeState.type === 'home' ? (
              <span className="font-semibold text-slate-800 dark:text-white bg-white dark:bg-slate-800/80 px-2.5 py-0.5 rounded-lg border border-slate-200/90 dark:border-slate-700/60 shadow-xs">
                {t.homeBreadcrumb}
              </span>
            ) : (
              <>
                <button
                  onClick={() => handleNavigateRoute('')}
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
                >
                  {t.homeBreadcrumb}
                </button>
                <span className="text-slate-400 dark:text-slate-600">/</span>
                <span className="font-semibold text-slate-800 dark:text-white bg-white dark:bg-slate-800/80 px-2.5 py-0.5 rounded-lg border border-slate-200/90 dark:border-slate-700/60 shadow-xs">
                  {seoData && t.toDirection(seoData.fromFormat, seoData.toFormat)}
                  {routeState.type === 'formats' && t.formatsCatalogBreadcrumb}
                  {routeState.type === 'privacy' && t.privacyPolicy}
                  {routeState.type === 'terms' && t.termsOfService}
                  {routeState.type === 'about' && t.aboutUsAndContacts}
                  {routeState.type === 'guide' && t.guideTitle}
                </span>
              </>
            )}
          </nav>
        </div>

        {/* Yandex Search Partner Bar */}
        <YandexSearchBar routeType={routeState.type} />

        {/* Main Content Container */}
        <main className="flex-1 pb-16">
          <Suspense fallback={null}>
            {routeState.type === 'formats' ? (
              <FormatsCatalogPage
                onNavigateRoute={handleNavigateRoute}
                onNavigateHome={() => handleNavigateRoute('')}
              />
            ) : routeState.type === 'guide' ? (
              <GuidePage onNavigateHome={() => handleNavigateRoute('')} />
            ) : routeState.type === 'privacy' || routeState.type === 'terms' || routeState.type === 'about' ? (
              <LegalPages
                pageType={routeState.type}
                onNavigateHome={() => handleNavigateRoute('')}
              />
            ) : (
              <>
                {/* Upload Zone: Independent, placed first above the fold */}
                <DropZone seoData={seoData} />

                {/* Unified Conversion Queue Territory matching screenshot (Only when queue has items) */}
                {queue.length > 0 && (
                  <div id="queue-section" className="w-full max-w-7xl mx-auto px-3 sm:px-4 mt-3 sm:mt-4 mb-6 sm:mb-8 scroll-mt-16">
                    <div className="bg-[#f8fafc] border border-slate-200/90 rounded-2xl sm:rounded-3xl p-3 sm:p-6 shadow-xl space-y-3 sm:space-y-4 text-slate-800">
                      <BatchControls />
                      <QueueTable />
                    </div>
                  </div>
                )}

                {/* Sector Navigation Tabs & Popular Directions */}
                <SectorNav />

                {/* Dynamic SEO Landing Page Section if route is active */}
                {seoData ? (
                  <div className="w-full max-w-7xl mx-auto px-4">
                    <SeoConversionPage seoData={seoData} onNavigateRoute={handleNavigateRoute} />
                  </div>
                ) : (
                  <>
                    {/* Empty State Features / Hero Showcase when queue is empty */}
                    {queue.length === 0 && (
                      <div className="w-full max-w-7xl mx-auto px-4 mt-8">
                        {/* Top Highlight Badge Banner */}
                        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200/90 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xs">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 font-bold shadow-2xs">
                              <Lock className="w-6 h-6" />
                            </div>
                            <div>
                              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                                <span>{t.noAuthTitle}</span>
                                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30 font-bold uppercase tracking-wider">
                                  100% FREE
                                </span>
                              </h2>
                              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 max-w-2xl leading-relaxed">
                                {t.noAuthDesc}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 shadow-xs">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                              {t.noGoogleAuth}
                            </span>
                            <span className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 shadow-xs">
                              <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                              {t.zeroTelemetry}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Detailed Info Section: Step-by-Step Guide, Benefits Showcase, and FAQ */}
                    <InfoSection />
                  </>
                )}
              </>
            )}
          </Suspense>
        </main>
      </div>

      <FooterAdZone onNavigateRoute={handleNavigateRoute} />

      {/* Modals, Drawers & Notifications */}
      <ToastNotification />
      <Suspense fallback={null}>
        <FilePreviewModal />
        <ShareModal />
        <HistoryDrawer />
        <SettingsModal />
        <GuideModal />
      </Suspense>
    </div>
  );
}


