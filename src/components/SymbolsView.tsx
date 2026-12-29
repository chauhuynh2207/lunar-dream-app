import React, {useMemo, useState} from 'react';
import {PenLine, Search, X} from 'lucide-react';
import {DREAM_SYMBOLS} from '../data/symbols';
import {CATEGORY_LABELS, UI_COPY, normalizeText} from '../lib/i18n';
import type {DreamSymbol, Lang, SymbolCategory} from '../types';

interface SymbolsViewProps {
  lang: Lang;
  initialOpenSymbolId: string | null;
  onClearInitialSymbol: () => void;
  onJournalWithSymbol: (symbolId: string) => void;
}

const CATEGORIES: Array<'all' | SymbolCategory> = [
  'all',
  'nature',
  'elements',
  'celestial',
  'architecture',
  'objects',
  'sensations',
];

export const SymbolsView: React.FC<SymbolsViewProps> = ({
  lang,
  initialOpenSymbolId,
  onClearInitialSymbol,
  onJournalWithSymbol,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | SymbolCategory>('all');
  const [selectedSymbol, setSelectedSymbol] = useState<DreamSymbol | null>(() => {
    if (!initialOpenSymbolId) return null;
    return DREAM_SYMBOLS.find((s) => s.id === initialOpenSymbolId) ?? null;
  });

  // Sync if navigated here from a dream entry symbol tag
  React.useEffect(() => {
    if (initialOpenSymbolId) {
      const found = DREAM_SYMBOLS.find((s) => s.id === initialOpenSymbolId);
      if (found) setSelectedSymbol(found);
      onClearInitialSymbol();
    }
  }, [initialOpenSymbolId, onClearInitialSymbol]);

  const filtered = useMemo(() => {
    const q = normalizeText(query);
    return DREAM_SYMBOLS.filter((sym) => {
      if (category !== 'all' && sym.category !== category) return false;
      if (!q) return true;
      const haystack = normalizeText(
        `${sym.name.vi} ${sym.name.en} ${sym.keywords.vi} ${sym.keywords.en} ${sym.insight.vi} ${sym.insight.en}`
      );
      return haystack.includes(q);
    });
  }, [query, category]);

  return (
    <div className="space-y-6">
      <div className="max-w-2xl">
        <h1 className="font-editorial text-2xl font-medium tracking-tight text-[#F8FAFC] sm:text-3xl">
          {UI_COPY.symbols.heading[lang]}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          {UI_COPY.symbols.subtitle[lang]}
        </p>
      </div>

      {/* Search + category filters */}
      <div className="space-y-3">
        <div className="relative max-w-xl">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={UI_COPY.symbols.searchPlaceholder[lang]}
            className="min-h-[46px] w-full rounded-xl border border-slate-700/80 bg-[#151F35] pl-11 pr-10 text-sm text-[#F8FAFC] placeholder:text-slate-500 transition-colors focus:border-[#FBBF24]/70 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={UI_COPY.today.closeBtn[lang]}
              className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:text-[#F8FAFC] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Symbol categories">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#FBBF24] text-[#0F172A]'
                    : 'bg-[#151F35] text-slate-300 hover:bg-[#1B2741] hover:text-[#F8FAFC]'
                }`}
              >
                {cat === 'all' ? UI_COPY.symbols.allCategories[lang] : CATEGORY_LABELS[cat][lang]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-slate-800/80 bg-[#151F35] px-6 py-12 text-center">
          <p className="text-sm text-slate-300">{UI_COPY.symbols.noResults[lang]}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((sym) => (
            <button
              key={sym.id}
              type="button"
              onClick={() => setSelectedSymbol(sym)}
              className="group flex flex-col items-start rounded-2xl border border-slate-800/90 bg-[#151F35] p-5 text-left transition-colors hover:border-[#FBBF24]/45 hover:bg-[#18243D] cursor-pointer"
            >
              <span className="text-[11px] font-medium text-slate-400">
                {CATEGORY_LABELS[sym.category][lang]}
              </span>
              <h2 className="mt-1 font-editorial text-lg font-medium text-[#F8FAFC] transition-colors group-hover:text-[#FDE68A]">
                {sym.name[lang]}
              </h2>
              <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-slate-300">
                {sym.insight[lang]}
              </p>
              <p className="mt-auto pt-3.5 text-xs italic leading-relaxed text-[#FDE68A]/85 line-clamp-2">
                “{sym.prompt[lang]}”
              </p>
            </button>
          ))}
        </div>
      )}

      {/* Symbol Reading Sheet */}
      {selectedSymbol && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="symbol-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedSymbol(null);
          }}
        >
          <div className="max-h-[86svh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-slate-800 bg-[#151F35] p-6 shadow-2xl sm:rounded-2xl sm:p-7">
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-slate-700 sm:hidden" aria-hidden="true" />
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-slate-400">
                  {CATEGORY_LABELS[selectedSymbol.category][lang]}
                </p>
                <h2
                  id="symbol-modal-title"
                  className="mt-1 font-editorial text-2xl font-medium text-[#F8FAFC]"
                >
                  {selectedSymbol.name[lang]}
                </h2>
                <p className="mt-0.5 text-xs text-slate-400">
                  {selectedSymbol.name[lang === 'vi' ? 'en' : 'vi']}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSymbol(null)}
                aria-label={UI_COPY.today.closeBtn[lang]}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-slate-800 hover:text-[#F8FAFC] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <p className="text-xs font-medium text-[#FBBF24]">
                  {UI_COPY.symbols.insightLabel[lang]}
                </p>
                <p className="mt-2 text-[15px] leading-[1.7] text-slate-200">
                  {selectedSymbol.insight[lang]}
                </p>
              </div>

              <div className="border-t border-slate-800/80 pt-5">
                <p className="text-xs font-medium text-slate-400">
                  {UI_COPY.symbols.promptLabel[lang]}
                </p>
                <p className="mt-2 font-editorial text-base italic leading-relaxed text-[#FDE68A]">
                  “{selectedSymbol.prompt[lang]}”
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  const id = selectedSymbol.id;
                  setSelectedSymbol(null);
                  onJournalWithSymbol(id);
                }}
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#FBBF24] px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#FDE68A] cursor-pointer"
              >
                <PenLine className="h-4 w-4" aria-hidden="true" />
                <span>{UI_COPY.symbols.journalWithSymbolBtn[lang]}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
