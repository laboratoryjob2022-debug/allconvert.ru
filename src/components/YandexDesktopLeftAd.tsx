import React from 'react';

interface YandexDesktopLeftAdProps {
  routeType: string;
}

const IS_AD_ENABLED = true;
const YANDEX_BROWSER_PARTNER_URL =
  'https://redirect.appmetrica.yandex.com/serve/30141396375641071?partner_id=831050&appmetrica_js_redirect=0&clid=15649889&banerid=1315649892&full=0';
const YANDEX_BROWSER_DESKTOP_ERID = 'MvGzQC9JbZnS6fV7E3HXgCS6';

export const YandexDesktopLeftAd: React.FC<YandexDesktopLeftAdProps> = ({ routeType }) => {
  // Do not render ads on legal / compliance pages
  const isExcluded =
    !IS_AD_ENABLED || routeType === 'privacy' || routeType === 'terms' || routeType === 'about';

  if (isExcluded) {
    return null;
  }

  return (
    <aside
      aria-label="Реклама"
      className="hidden min-[1640px]:block absolute right-[calc(100%+16px)] top-2 bottom-12 w-[160px] min-[1720px]:w-[200px] min-[1860px]:w-[240px] z-20 pointer-events-auto"
    >
      <div className="sticky top-24 flex flex-col items-center">
        <span className="text-[10px] uppercase tracking-wider text-slate-400/60 dark:text-slate-500/60 mb-1 select-none font-sans">
          Реклама
        </span>
        <a
          href={YANDEX_BROWSER_PARTNER_URL}
          target="_blank"
          rel="noopener noreferrer sponsored"
          aria-label="Скачать Яндекс Браузер с нейросетями"
          className="block w-[160px] h-[600px] rounded-xl overflow-hidden shadow-xs hover:opacity-95 transition-opacity"
        >
          <img
            src="/assets/aistudio/160x600_a44ec426.png"
            alt="Скачайте Яндекс Браузер с нейросетями"
            width={160}
            height={600}
            loading="lazy"
            className="w-[160px] h-[600px] object-cover block"
          />
        </a>
        <span className="mt-1 text-[9px] leading-tight text-slate-400/80 dark:text-slate-500/80 text-center break-all select-text font-mono">
          erid: {YANDEX_BROWSER_DESKTOP_ERID}
        </span>
      </div>
    </aside>
  );
};
