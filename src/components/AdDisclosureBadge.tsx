import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, MoreVertical } from 'lucide-react';

interface AdDisclosureBadgeProps {
  erid: string;
  advertiser?: string;
  inn?: string;
  align?: 'left' | 'right' | 'center';
  direction?: 'down' | 'up';
  className?: string;
}

export const AdDisclosureBadge: React.FC<AdDisclosureBadgeProps> = ({
  erid,
  advertiser = 'ООО «Яндекс»',
  inn = '7736207543',
  align = 'right',
  direction = 'down',
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const handleCopyErid = async () => {
    try {
      await navigator.clipboard.writeText(erid);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const alignClass =
    align === 'left'
      ? 'left-0'
      : align === 'center'
      ? 'left-1/2 -translate-x-1/2'
      : 'right-0';

  const directionClass = direction === 'up' ? 'bottom-full mb-1.5' : 'top-full mt-1.5';

  return (
    <div ref={containerRef} className={`relative inline-flex items-center ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label="Информация о рекламе"
        title="Информация о рекламе и erid"
        className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[10px] leading-none font-medium text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/80 transition-colors select-none cursor-pointer"
      >
        <span>Реклама</span>
        <MoreVertical className="w-2.5 h-2.5 shrink-0" />
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-label="Сведения о рекламодателе"
          className={`absolute ${alignClass} ${directionClass} z-50 w-56 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl p-2.5 text-left text-[11px] text-slate-700 dark:text-slate-200`}
        >
          <div className="text-[9px] uppercase tracking-wider font-semibold text-slate-400 dark:text-slate-500">
            Рекламодатель
          </div>
          <div className="font-semibold text-slate-900 dark:text-white mt-0.5">
            {advertiser}
          </div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">
            ИНН {inn}
          </div>

          <div className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="text-[9px] uppercase tracking-wider font-semibold text-slate-400 dark:text-slate-500">
              Токен маркировки
            </div>
            <div className="flex items-center justify-between gap-1.5 mt-0.5">
              <span className="font-mono text-[10px] text-slate-700 dark:text-slate-300 break-all select-all">
                erid: {erid}
              </span>
              <button
                type="button"
                onClick={handleCopyErid}
                className="p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
                title="Скопировать erid"
                aria-label="Скопировать erid"
              >
                {isCopied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
