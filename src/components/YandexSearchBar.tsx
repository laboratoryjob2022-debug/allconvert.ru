import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { AdDisclosureBadge } from './AdDisclosureBadge';

interface YandexSearchBarProps {
  routeType: string;
}

const IS_SEARCH_BAR_ENABLED = true;
const YANDEX_SEARCH_CLID = '15649901';
const YANDEX_SEARCH_ERID = 'MvGzQC9JbZnS6fV7E3HXgsUP';

export const YandexSearchBar: React.FC<YandexSearchBarProps> = ({ routeType }) => {
  const [query, setQuery] = useState('');

  // Exclude ads on legal / compliance pages
  const isExcluded =
    !IS_SEARCH_BAR_ENABLED ||
    routeType === 'privacy' ||
    routeType === 'terms' ||
    routeType === 'about';

  if (isExcluded) {
    return null;
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (!query.trim()) {
      e.preventDefault();
    }
  };

  return (
    <aside
      aria-label="Поиск в Яндексе"
      className="w-full max-w-7xl mx-auto px-3 sm:px-4 pt-1.5 sm:pt-2 pb-0.5"
    >
      <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-1 sm:p-1.5 shadow-xs">
        <form
          action="https://ya.ru/search/"
          method="get"
          target="_blank"
          onSubmit={handleSubmit}
          className="flex items-center gap-1.5 sm:gap-2"
        >
          <input type="hidden" name="clid" value={YANDEX_SEARCH_CLID} />
          <input type="hidden" name="erid" value={YANDEX_SEARCH_ERID} />

          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#fc3f1d] text-white flex items-center justify-center shrink-0 font-extrabold text-sm sm:text-base select-none shadow-2xs">
            Я
          </div>

          <div className="relative flex-1 min-w-0">
            <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400 absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              name="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск в Яндексе..."
              aria-label="Поиск в Яндексе"
              required
              className="w-full h-8 sm:h-9 pl-8 sm:pl-9 pr-2.5 sm:pr-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400/60 focus:border-amber-400 transition-all"
            />
          </div>

          <button
            type="submit"
            className="h-8 sm:h-9 px-3 sm:px-5 rounded-xl bg-[#ffcc00] hover:bg-[#f2c200] text-slate-900 font-bold text-xs sm:text-sm shadow-2xs transition-all cursor-pointer active:scale-95 shrink-0"
          >
            Найти
          </button>

          <AdDisclosureBadge
            erid={YANDEX_SEARCH_ERID}
            align="right"
            direction="down"
            className="shrink-0"
          />
        </form>
      </div>
    </aside>
  );
};
