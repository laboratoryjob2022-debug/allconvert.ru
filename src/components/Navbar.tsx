import React, { useState } from 'react';
import { useConverterStore } from '../store/useConverterStore';
import { THEMES } from '../lib/themes';
import { getTranslation, LanguageCode, getLocalizedPath } from '../lib/i18n';
import {
  Layers,
  Settings,
  ShieldCheck,
  Zap,
  Palette,
  Check,
  ChevronDown,
  Share2,
  HelpCircle,
  Bookmark,
} from 'lucide-react';

const LANGUAGES: { code: LanguageCode; label: string; flag: string; short: string }[] = [
  { code: 'ru', label: 'Русский', flag: '🇷🇺', short: 'RU' },
  { code: 'en', label: 'English', flag: '🇺🇸', short: 'ENG' },
  { code: 'es', label: 'Español', flag: '🇪🇸', short: 'ES' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪', short: 'DE' },
  { code: 'zh', label: '中文', flag: '🇨🇳', short: 'ZH' },
];

export const Navbar: React.FC = () => {
  const {
    totalConvertedCount,
    setSettingsOpen,
    setGuideOpen,
    theme,
    setTheme,
    language,
    setLanguage,
    showToast,
  } = useConverterStore();

  const [isThemeMenuOpen, setThemeMenuOpen] = useState(false);
  const [isLangMenuOpen, setLangMenuOpen] = useState(false);

  const t = getTranslation(language || 'ru');
  const currentTheme = THEMES.find((item) => item.id === theme) || THEMES[0];
  const currentLang = LANGUAGES.find((item) => item.code === language) || LANGUAGES[0];

  const renderThemeDropdown = (isMobile: boolean = false) => (
    <div className="relative">
      <button
        onClick={() => {
          setThemeMenuOpen(!isThemeMenuOpen);
          setLangMenuOpen(false);
        }}
        className={`${
          isMobile ? 'h-8 px-2.5 text-xs' : 'h-9 px-3 text-xs'
        } rounded-xl bg-white hover:bg-slate-50 dark:bg-slate-800/80 dark:hover:bg-slate-800 border border-slate-200/90 dark:border-slate-700/80 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white transition-all flex items-center justify-center sm:justify-start space-x-1.5 shadow-xs font-semibold cursor-pointer active:scale-95`}
        title="Change UI Theme"
      >
        <Palette className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
        <span
          className="w-2.5 h-2.5 rounded-full border border-slate-300 dark:border-white/20 shrink-0"
          style={{ backgroundColor: currentTheme.accentHex }}
        />
        <span className="text-xs font-semibold hidden md:inline truncate max-w-[90px]">
          {language === 'ru' ? currentTheme.nameRu.split(' ')[0] : currentTheme.nameEn.split(' ')[0]}
        </span>
        <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
      </button>

      {isThemeMenuOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setThemeMenuOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-700 rounded-2xl shadow-xl p-2 z-50 animate-fade-in max-h-96 overflow-y-auto">
            <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 px-3 py-1.5 uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 mb-1">
              {t.theme}
            </div>
            <div className="space-y-1">
              {THEMES.map((item) => {
                const isSelected = item.id === theme;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setTheme(item.id);
                      setThemeMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-blue-50 dark:bg-blue-600/20 text-blue-700 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-500/30'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-slate-300 dark:border-white/30 shrink-0 shadow-2xs"
                        style={{ backgroundColor: item.accentHex }}
                      />
                      <span>{language === 'ru' ? item.nameRu : item.nameEn}</span>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );

  const renderLangDropdown = (isMobile: boolean = false) => (
    <div className="relative">
      <button
        onClick={() => {
          setLangMenuOpen(!isLangMenuOpen);
          setThemeMenuOpen(false);
        }}
        className={`${
          isMobile ? 'h-8 px-2.5 text-xs' : 'h-9 px-3 text-xs'
        } rounded-xl bg-white hover:bg-slate-50 dark:bg-slate-800/80 dark:hover:bg-slate-800 border border-slate-200/90 dark:border-slate-700/80 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white transition-all flex items-center justify-center sm:justify-start space-x-1.5 shadow-xs font-semibold cursor-pointer active:scale-95`}
        title="Language / Язык"
      >
        <span className="text-sm shrink-0">{currentLang.flag}</span>
        <span className="text-xs font-bold uppercase">{currentLang.short}</span>
        <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
      </button>

      {isLangMenuOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setLangMenuOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-44 bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-700 rounded-2xl shadow-xl p-2 z-50 animate-fade-in">
            <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 px-3 py-1.5 uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 mb-1">
              {t.language}
            </div>
            <div className="space-y-1">
              {LANGUAGES.map((item) => {
                const isSelected = item.code === language;
                return (
                  <button
                    key={item.code}
                    onClick={() => {
                      setLanguage(item.code);
                      setLangMenuOpen(false);
                      const targetPath = getLocalizedPath(window.location.pathname, item.code);
                      window.history.pushState({}, '', targetPath + window.location.search + window.location.hash);
                      window.dispatchEvent(new Event('popstate'));
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-blue-50 dark:bg-blue-600/20 text-blue-700 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-500/30'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="text-sm">{item.flag}</span>
                      <span>{item.label}</span>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );

  return (
    <nav className="w-full bg-white/95 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/90 dark:border-slate-800 relative z-30 px-3 sm:px-4 py-2.5 sm:py-3 shadow-xs">
      <div className="max-w-7xl mx-auto">
        {/* Mobile Layout (< sm) */}
        <div className="flex flex-col gap-2 sm:hidden">
          {/* Row 1: Brand Title + Help, Bookmark, Share, Settings */}
          <div className="flex items-center justify-between gap-2 w-full">
            <a
              href={getLocalizedPath('/', language)}
              onClick={(e) => {
                e.preventDefault();
                const homePath = getLocalizedPath('/', language);
                window.history.pushState({}, '', homePath);
                window.dispatchEvent(new Event('popstate'));
              }}
              className="flex items-center space-x-2 truncate cursor-pointer hover:opacity-90 transition-opacity"
            >
              <img src="/favicon.svg" alt="AllConvert" className="w-7 h-7 shrink-0" />
              <span className="text-base font-bold text-slate-900 dark:text-white tracking-tight truncate">
                All<span className="text-blue-600 font-extrabold">Convert</span>
              </span>
            </a>
            <div className="flex items-center gap-1.5 shrink-0">
              <a
                href={getLocalizedPath('/guide/', language)}
                onClick={(e) => {
                  e.preventDefault();
                  const guidePath = getLocalizedPath('/guide/', language);
                  window.history.pushState({}, '', guidePath);
                  window.dispatchEvent(new Event('popstate'));
                }}
                className="w-8 h-8 rounded-xl bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200/90 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all flex items-center justify-center shadow-xs cursor-pointer active:scale-95"
                title={t.guideTitle}
              >
                <HelpCircle className="w-4 h-4 text-slate-500 shrink-0" />
              </a>
              <button
                onClick={() => {
                  showToast(t.bookmarkToast, 'info');
                }}
                className="w-8 h-8 rounded-xl bg-white hover:bg-slate-50 dark:bg-slate-800/80 dark:hover:bg-slate-800 border border-slate-200/90 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all flex items-center justify-center shadow-xs cursor-pointer active:scale-95"
                title={t.bookmarkBtn}
              >
                <Bookmark className="w-4 h-4 text-amber-500 shrink-0" />
              </button>
              <button
                onClick={async () => {
                  if (navigator.share) {
                    try {
                      await navigator.share({
                        title: t.appName,
                        text: t.appSub,
                        url: window.location.href,
                      });
                      showToast(t.linkCopied, 'success');
                      return;
                    } catch (e) {
                      // cancelled
                    }
                  }
                  navigator.clipboard.writeText(window.location.href);
                  showToast(t.linkCopied, 'success');
                }}
                className="w-8 h-8 rounded-xl bg-white hover:bg-slate-50 dark:bg-slate-800/80 dark:hover:bg-slate-800 border border-slate-200/90 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all flex items-center justify-center shadow-xs cursor-pointer active:scale-95"
                title={t.shareSiteBtn}
              >
                <Share2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              </button>
              <button
                onClick={() => setSettingsOpen(true)}
                className="w-8 h-8 rounded-xl bg-white hover:bg-slate-50 dark:bg-slate-800/80 dark:hover:bg-slate-800 border border-slate-200/90 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all flex items-center justify-center shadow-xs cursor-pointer active:scale-95"
                title={t.settings}
              >
                <Settings className="w-4 h-4 text-slate-600 dark:text-slate-300 shrink-0" />
              </button>
            </div>
          </div>

          {/* Row 2: Badge + Theme & Language */}
          <div className="flex items-center justify-between gap-2 w-full pt-1.5 border-t border-slate-200/80 dark:border-slate-800/60">
            <span className="inline-flex items-center h-8 px-2.5 rounded-xl text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/60 shadow-2xs shrink-0 truncate max-w-[55%]">
              <ShieldCheck className="w-3.5 h-3.5 mr-1 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span className="truncate">{t.noAuthBadge}</span>
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              {renderThemeDropdown(true)}
              {renderLangDropdown(true)}
            </div>
          </div>
        </div>

        {/* Desktop Layout (>= sm) */}
        <div className="hidden sm:flex items-center justify-between w-full">
          {/* Brand Logo */}
          <a
            href={getLocalizedPath('/', language)}
            onClick={(e) => {
              e.preventDefault();
              const homePath = getLocalizedPath('/', language);
              window.history.pushState({}, '', homePath);
              window.dispatchEvent(new Event('popstate'));
            }}
            className="flex items-center space-x-3 cursor-pointer hover:opacity-90 transition-opacity"
          >
            <div className="w-10 h-10 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-700/80 p-1 shadow-xs flex items-center justify-center shrink-0 overflow-hidden">
              <img src="/favicon.svg" alt="AllConvert Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="flex items-center flex-wrap gap-2">
                <span className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                  All<span className="text-blue-600 font-extrabold">Convert</span>
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/60 shadow-2xs">
                  <ShieldCheck className="w-3.5 h-3.5 mr-1 text-emerald-600 dark:text-emerald-400" />
                  {t.noAuthBadge}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 hidden md:block">
                {t.appSub}
              </p>
            </div>
          </a>

          {/* Right Navigation Controls */}
          <div className="flex items-center gap-2">
            {/* Total Converted Badge */}
            {totalConvertedCount > 0 && (
              <div className="hidden lg:flex items-center space-x-1.5 h-9 px-3 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200/90 dark:border-slate-700/80 text-xs text-slate-700 dark:text-slate-200 shadow-xs font-semibold">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span>{t.convertedCount(totalConvertedCount)}</span>
              </div>
            )}

            {renderThemeDropdown(false)}
            {renderLangDropdown(false)}

            {/* Guide & Rules Link */}
            <a
              href={getLocalizedPath('/guide/', language)}
              onClick={(e) => {
                e.preventDefault();
                const guidePath = getLocalizedPath('/guide/', language);
                window.history.pushState({}, '', guidePath);
                window.dispatchEvent(new Event('popstate'));
              }}
              className="h-9 px-3 rounded-xl bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200/90 dark:border-slate-700/80 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white transition-all flex items-center space-x-1.5 shadow-xs text-xs font-semibold cursor-pointer active:scale-95"
              title={t.guideTitle}
            >
              <HelpCircle className="w-4 h-4 text-slate-500 shrink-0" />
              <span className="hidden md:inline">{t.guideBtn}</span>
            </a>

            {/* Bookmark / В закладки Button */}
            <button
              onClick={() => {
                showToast(t.bookmarkToast, 'info');
              }}
              className="h-9 px-3 rounded-xl bg-white hover:bg-slate-50 dark:bg-slate-800/80 dark:hover:bg-slate-800 border border-slate-200/90 dark:border-slate-700/80 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white transition-all flex items-center space-x-1.5 shadow-xs text-xs font-semibold cursor-pointer active:scale-95"
              title={t.bookmarkBtn}
            >
              <Bookmark className="w-4 h-4 text-amber-500 shrink-0" />
              <span className="hidden sm:inline">{t.bookmarkBtn}</span>
            </button>

            {/* Share / Copy Link Button */}
            <button
              onClick={async () => {
                if (navigator.share) {
                  try {
                    await navigator.share({
                      title: t.appName,
                      text: t.appSub,
                      url: window.location.href,
                    });
                    showToast(t.linkCopied, 'success');
                    return;
                  } catch (e) {
                    // User cancelled or unsupported, fallback to clipboard
                  }
                }
                navigator.clipboard.writeText(window.location.href);
                showToast(t.linkCopied, 'success');
              }}
              className="w-9 h-9 rounded-xl bg-white hover:bg-slate-50 dark:bg-slate-800/80 dark:hover:bg-slate-800 border border-slate-200/90 dark:border-slate-700/80 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white transition-all flex items-center justify-center cursor-pointer active:scale-95 shadow-xs"
              title={t.shareSiteBtn}
            >
              <Share2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            </button>

            {/* Settings Button */}
            <button
              onClick={() => setSettingsOpen(true)}
              className="w-9 h-9 rounded-xl bg-white hover:bg-slate-50 dark:bg-slate-800/80 dark:hover:bg-slate-800 border border-slate-200/90 dark:border-slate-700/80 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white transition-all flex items-center justify-center cursor-pointer active:scale-95 shadow-xs"
              title={t.settings}
            >
              <Settings className="w-4 h-4 text-slate-600 dark:text-slate-300 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

