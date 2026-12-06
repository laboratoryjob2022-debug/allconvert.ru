import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { AdDisclosureBadge } from './AdDisclosureBadge';

interface YandexMobileTopAdProps {
  routeType: string;
  onVisibilityChange?: (visible: boolean) => void;
}

const IS_AD_ENABLED = true;
const YANDEX_BROWSER_PARTNER_URL =
  'https://redirect.appmetrica.yandex.com/serve/30141396375641071?partner_id=831050&appmetrica_js_redirect=0&clid=15649889&banerid=1315649892&full=0';
const YANDEX_BROWSER_MOBILE_ERID = 'MvGzQC9JbZnS6fV7E3HXgCWY';

export const YandexMobileTopAd: React.FC<YandexMobileTopAdProps> = ({
  routeType,
  onVisibilityChange,
}) => {
  const [isDismissed, setIsDismissed] = useState(false);

  // Exclude ads on legal / compliance pages
  const isExcluded =
    !IS_AD_ENABLED || routeType === 'privacy' || routeType === 'terms' || routeType === 'about';

  const isVisible = !isDismissed && !isExcluded;

  useEffect(() => {
    onVisibilityChange?.(isVisible);
  }, [isVisible, onVisibilityChange]);

  if (!isVisible) {
    return null;
  }

  return (
    <aside
      aria-label="Реклама"
      className="fixed top-0 left-0 right-0 z-50 h-[60px] max-h-[60px] bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/90 dark:border-slate-800 flex items-center justify-center px-2 sm:px-3 shadow-xs min-[1640px]:hidden pointer-events-auto"
    >
      <div className="relative w-full max-w-xl h-full flex items-center justify-center gap-1.5 pr-7">
        {/* Ad banner constrained cleanly within the <= 60px top bar */}
        <a
          href={YANDEX_BROWSER_PARTNER_URL}
          target="_blank"
          rel="noopener noreferrer sponsored"
          aria-label="Скачать Яндекс Браузер с нейросетями"
          className="min-w-0 flex items-center justify-center max-h-[52px] overflow-hidden rounded-md hover:opacity-95 transition-opacity"
        >
          <img
            src="/assets/aistudio/468x60_c644a875.png"
            alt="Скачайте Яндекс Браузер с нейросетями"
            width={468}
            height={60}
            className="max-h-[52px] w-auto max-w-full object-contain block"
          />
        </a>

        <AdDisclosureBadge
          erid={YANDEX_BROWSER_MOBILE_ERID}
          align="right"
          direction="down"
          className="shrink-0"
        />

        {/* Small dismiss button */}
        <button
          onClick={() => setIsDismissed(true)}
          className="absolute right-0 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          title="Скрыть рекламу"
          aria-label="Скрыть рекламу"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
};
