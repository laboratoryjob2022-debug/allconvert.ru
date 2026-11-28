import React from 'react';
import { ArrowLeft, ArrowRight, Image as ImageIcon, Music, Video, FileText, Layers } from 'lucide-react';
import { useConverterStore } from '../store/useConverterStore';
import { getTranslation, getLocalizedPath, formatDirectionLabel } from '../lib/i18n';
import { POPULAR_SEO_ROUTES, getLocalizedSeoRoute, SeoConversionRoute } from '../lib/seoPages';
import { SUPPORTED_FORMATS, TARGET_FORMATS_BY_CATEGORY } from '../lib/formatSpecs';
import { ConversionCategory, FormatOption } from '../types/converter';

interface FormatsCatalogPageProps {
  onNavigateRoute: (target: string) => void;
  onNavigateHome: () => void;
}

export const FormatsCatalogPage: React.FC<FormatsCatalogPageProps> = ({
  onNavigateRoute,
  onNavigateHome,
}) => {
  const { language, setActiveSector } = useConverterStore();
  const effectiveLang = language || 'ru';
  const t = getTranslation(effectiveLang);

  const allRoutes = Object.values(POPULAR_SEO_ROUTES);
  const formatDisplayId = (id: string) => (id === 'GIF_VID' ? 'GIF' : id);

  const sections: {
    id: ConversionCategory;
    title: string;
    icon: React.ElementType;
    accentClass: string;
    badgeClass: string;
    sourceFormats: FormatOption[];
    targetFormats: string[];
    routes: SeoConversionRoute[];
  }[] = [
    {
      id: 'image',
      title: t.sectorImage,
      icon: ImageIcon,
      accentClass: 'text-emerald-600 dark:text-emerald-400',
      badgeClass: 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200/80 dark:border-emerald-800/60',
      sourceFormats: SUPPORTED_FORMATS.filter((f) => f.category === 'image' && f.id !== 'GIF_VID'),
      targetFormats: (TARGET_FORMATS_BY_CATEGORY.image || []).map(formatDisplayId),
      routes: allRoutes.filter((r) => r.category === 'image'),
    },
    {
      id: 'audio',
      title: t.sectorAudio,
      icon: Music,
      accentClass: 'text-purple-600 dark:text-purple-400',
      badgeClass: 'bg-purple-50 dark:bg-purple-950/60 border-purple-200/80 dark:border-purple-800/60',
      sourceFormats: SUPPORTED_FORMATS.filter((f) => f.category === 'audio' && f.id !== 'GIF_VID'),
      targetFormats: (TARGET_FORMATS_BY_CATEGORY.audio || []).map(formatDisplayId),
      routes: allRoutes.filter((r) => r.category === 'audio'),
    },
    {
      id: 'video',
      title: t.sectorVideo,
      icon: Video,
      accentClass: 'text-rose-600 dark:text-rose-400',
      badgeClass: 'bg-rose-50 dark:bg-rose-950/60 border-rose-200/80 dark:border-rose-800/60',
      sourceFormats: SUPPORTED_FORMATS.filter((f) => f.category === 'video' && f.id !== 'GIF_VID'),
      targetFormats: (TARGET_FORMATS_BY_CATEGORY.video || []).map(formatDisplayId),
      routes: allRoutes.filter((r) => r.category === 'video'),
    },
    {
      id: 'document',
      title: t.sectorDoc,
      icon: FileText,
      accentClass: 'text-amber-600 dark:text-amber-400',
      badgeClass: 'bg-amber-50 dark:bg-amber-950/60 border-amber-200/80 dark:border-amber-800/60',
      sourceFormats: SUPPORTED_FORMATS.filter((f) => f.category === 'document' && f.id !== 'GIF_VID'),
      targetFormats: (TARGET_FORMATS_BY_CATEGORY.document || []).map(formatDisplayId),
      routes: allRoutes.filter((r) => r.category === 'document'),
    },
  ];

  const handleOpenSector = (category: ConversionCategory) => {
    setActiveSector(category);
    onNavigateHome();
  };

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://allconvert.ru';
  const breadcrumbLdJson = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: t.homeBreadcrumb,
        item: `${origin}${getLocalizedPath('/', effectiveLang)}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: t.formatsCatalogBreadcrumb,
        item: `${origin}${getLocalizedPath('/formats', effectiveLang)}`,
      },
    ],
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLdJson) }}
      />

      <button
        type="button"
        onClick={onNavigateHome}
        className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>{t.homeBreadcrumb}</span>
      </button>

      {/* Hero Header */}
      <div className="rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-xs space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider">
          <Layers className="w-3.5 h-3.5" />
          <span>{t.formatsCatalogLink}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          {t.formatsCatalogTitle}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          {t.formatsCatalogSubtitle}
        </p>
      </div>

      {/* Category Sections */}
      <div className="space-y-8">
        {sections.map((section) => {
          const Icon = section.icon;

          return (
            <section
              key={section.id}
              className="rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 p-5 sm:p-7 shadow-xs space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
                  <span className={`w-9 h-9 rounded-xl border flex items-center justify-center ${section.badgeClass}`}>
                    <Icon className={`w-5 h-5 ${section.accentClass}`} />
                  </span>
                  <span>{section.title}</span>
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {section.sourceFormats.length}
                  </span>
                </h2>
                <button
                  type="button"
                  onClick={() => handleOpenSector(section.id)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 cursor-pointer group"
                >
                  <span>{t.openConverterLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>

              {/* Complete Supported Input & Output Matrix */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-slate-50/70 dark:bg-slate-950/50 border border-slate-200/80 dark:border-slate-800 p-4 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.formatsMatrixSourceLabel} ({section.sourceFormats.length})
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {section.sourceFormats.map((fmt) => (
                      <button
                        key={fmt.id}
                        type="button"
                        title={fmt.description}
                        onClick={() => handleOpenSector(section.id)}
                        className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500/70 text-left transition-colors cursor-pointer"
                      >
                        <span className="font-mono font-bold text-xs text-slate-900 dark:text-white">
                          {fmt.id}
                        </span>
                        <span className="ml-1.5 text-[11px] text-slate-500 dark:text-slate-400 hidden sm:inline">
                          .{fmt.extension}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-50/70 dark:bg-slate-950/50 border border-slate-200/80 dark:border-slate-800 p-4 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.formatsMatrixTargetLabel} ({section.targetFormats.length})
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {section.targetFormats.map((tgt) => (
                      <button
                        key={tgt}
                        type="button"
                        onClick={() => handleOpenSector(section.id)}
                        className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500/70 font-mono font-bold text-xs text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
                      >
                        {tgt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Dedicated SEO Conversion Tool Pages */}
              {section.routes.length > 0 && (
                <div className="space-y-3 pt-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.formatsMatrixToolsTitle} ({section.routes.length})
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {section.routes.map((route) => {
                      const localized = getLocalizedSeoRoute(route, effectiveLang);
                      const href = getLocalizedPath(`/convert/${route.slug}`, effectiveLang);

                      return (
                        <a
                          key={route.slug}
                          href={href}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigateRoute(route.slug);
                          }}
                          className="group p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500/70 hover:bg-blue-50/30 dark:hover:bg-blue-950/20 transition-all flex flex-col justify-between gap-2.5 cursor-pointer"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-sm sm:text-base text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                              {formatDirectionLabel(route.fromFormat, route.toFormat, undefined, effectiveLang)}
                            </span>
                            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-500 group-hover:translate-x-0.5 transition-all shrink-0" />
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                            {localized.subtitle}
                          </p>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
};
