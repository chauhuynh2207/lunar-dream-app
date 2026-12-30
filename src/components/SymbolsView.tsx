import React, {useMemo, useState} from 'react';
import {Compass, Heart, Leaf, PenLine, Search, Users, X} from 'lucide-react';
import {DREAM_SYMBOLS} from '../data/symbols';
import {CATEGORY_LABELS, UI_COPY, normalizeText} from '../lib/i18n';
import {recordSymbolDetailOpened} from '../lib/adManager';
import type {DreamSymbol, Lang, SymbolCategory} from '../types';
import {MysticForestSvg} from './IllustratedBackgrounds';

interface SymbolsViewProps {
  lang: Lang;
  initialOpenSymbolId: string | null;
  onClearInitialSymbol: () => void;
  onJournalWithSymbol: (symbolId: string) => void;
  onSymbolDetailClosed?: () => void;
}

const CATEGORIES: Array<'all' | SymbolCategory> = [
  'all',
  'surreal',
  'eastern',
  'work',
  'relationships',
  'people',
  'wildlife',
  'spaces',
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
  onSymbolDetailClosed,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | SymbolCategory>('all');
  const [selectedSymbol, setSelectedSymbol] = useState<DreamSymbol | null>(() => {
    if (!initialOpenSymbolId) return null;
    return DREAM_SYMBOLS.find((s) => s.id === initialOpenSymbolId) ?? null;
  });

  const handleOpenSymbolDetail = (sym: DreamSymbol) => {
    setSelectedSymbol(sym);
    recordSymbolDetailOpened();
  };

  const handleCloseSymbolDetail = () => {
    setSelectedSymbol(null);
    onSymbolDetailClosed?.();
  };

  React.useEffect(() => {
    if (initialOpenSymbolId) {
      const found = DREAM_SYMBOLS.find((s) => s.id === initialOpenSymbolId);
      if (found) {
        setSelectedSymbol(found);
        recordSymbolDetailOpened();
      }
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
    <div className="flex flex-col bg-transparent pb-4">
      {/* Sticky rounded search bar & scrollable category filter */}
      <div className="sticky top-0 z-20 space-y-2.5 border-b border-white/[0.08] bg-[#0B0F1D]/60 px-4 pb-3 pt-2.5 backdrop-blur-md">
        <div className="flex items-baseline justify-between gap-2">
          <h1 className="font-editorial text-xl font-medium text-[#F8FAFC] drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
            {UI_COPY.symbols.heading[lang]}
          </h1>
          <span className="text-[11px] text-slate-300 tabular-nums">{filtered.length}</span>
        </div>

        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-300"
            strokeWidth={1.6}
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={UI_COPY.symbols.searchPlaceholder[lang]}
            className="min-h-[42px] w-full rounded-full border border-white/10 bg-[#0B0F1D]/70 pl-10 pr-9 text-[13px] text-[#F8FAFC] placeholder:text-slate-400 backdrop-blur-md transition-colors focus:border-[#EAB308]/60 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={UI_COPY.today.closeBtn[lang]}
              className="absolute right-2 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div
          className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5"
          role="tablist"
          aria-label="Symbol categories"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`min-h-[32px] shrink-0 rounded-full px-3 py-1 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#EAB308] text-[#090D16]'
                    : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.07]'
                }`}
              >
                {cat === 'all' ? UI_COPY.symbols.allCategories[lang] : CATEGORY_LABELS[cat][lang]}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2-Column Symbol Grid */}
      <div className="px-4 pt-3">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#0B0F1D]/70 px-5 py-10 text-center backdrop-blur-md">
            <p className="text-xs text-slate-200">{UI_COPY.symbols.noResults[lang]}</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2.5">
            {filtered.map((sym) => (
              <button
                key={sym.id}
                type="button"
                onClick={() => handleOpenSymbolDetail(sym)}
                className="group flex min-h-[122px] flex-col items-start rounded-2xl border border-white/10 bg-[#0B0F1D]/70 p-3.5 text-left backdrop-blur-md transition-all hover:border-[#EAB308]/45 hover:bg-[#0B0F1D]/82 active:scale-[0.99] cursor-pointer shadow-[0_8px_24px_rgba(0,0,0,0.3)]"
              >
                <span className="text-[10px] font-medium text-slate-400">
                  {CATEGORY_LABELS[sym.category][lang]}
                </span>
                <h2 className="mt-1 font-editorial text-[16px] font-medium leading-snug text-[#F8FAFC] group-hover:text-[#FDE68A] transition-colors">
                  {sym.name[lang]}
                </h2>
                <p className="mt-1.5 line-clamp-2 text-[11.5px] leading-relaxed text-slate-300/90">
                  {sym.insight[lang]}
                </p>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Symbol Reading Bottom Sheet */}
      {selectedSymbol && (
        <div
          className="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-[#060914]/65 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="symbol-sheet-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseSymbolDetail();
          }}
        >
          {/* Full-screen Mystic Midnight Forest SVG behind the detail sheet */}
          <MysticForestSvg className="fixed inset-0 z-0 h-full w-full" />

          <div className="animate-sheet-up relative z-10 flex max-h-[90dvh] w-full max-w-md flex-col overflow-hidden rounded-t-[28px] border-t border-white/15 bg-transparent shadow-[0_-24px_70px_rgba(0,0,0,0.65)]">
            <div className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-white/25" aria-hidden="true" />

            <div className="flex shrink-0 items-start justify-between gap-3 border-b border-white/10 bg-[#0B0F1D]/55 px-5 py-3.5 backdrop-blur-md">
              <div>
                <p className="text-[10px] font-medium text-slate-300">
                  {CATEGORY_LABELS[selectedSymbol.category][lang]}
                </p>
                <h2
                  id="symbol-sheet-title"
                  className="mt-0.5 font-editorial text-2xl font-medium text-[#F8FAFC]"
                >
                  {selectedSymbol.name[lang]}
                </h2>
                <p className="text-[11px] text-slate-300/90">
                  {selectedSymbol.name[lang === 'vi' ? 'en' : 'vi']}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCloseSymbolDetail}
                aria-label={UI_COPY.today.closeBtn[lang]}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#0B0F1D]/60 text-slate-200 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={1.7} />
              </button>
            </div>

            <div className="calm-scroll flex-1 overflow-y-auto bg-transparent px-5 py-5 space-y-4 pb-safe">
              <p className="rounded-2xl border border-white/10 bg-[#0B0F1D]/70 p-4 text-[13.5px] leading-[1.7] text-slate-100 backdrop-blur-md">
                {selectedSymbol.insight[lang]}
              </p>

              <div className="divide-y divide-white/[0.08] overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F1D]/70 backdrop-blur-md">
                {[
                  {
                    key: 'emotional',
                    label: UI_COPY.today.aspectEmotional[lang],
                    text: selectedSymbol.aspects.emotional[lang],
                    icon: Heart,
                    iconClass: 'text-rose-300',
                    bgClass: 'bg-rose-400/10',
                  },
                  {
                    key: 'work',
                    label: UI_COPY.today.aspectWork[lang],
                    text: selectedSymbol.aspects.work[lang],
                    icon: Compass,
                    iconClass: 'text-sky-300',
                    bgClass: 'bg-sky-400/10',
                  },
                  {
                    key: 'relationships',
                    label: UI_COPY.today.aspectRelationships[lang],
                    text: selectedSymbol.aspects.relationships[lang],
                    icon: Users,
                    iconClass: 'text-violet-300',
                    bgClass: 'bg-violet-400/10',
                  },
                  {
                    key: 'advice',
                    label: UI_COPY.today.aspectAdvice[lang],
                    text: selectedSymbol.aspects.mindfulAdvice[lang],
                    icon: Leaf,
                    iconClass: 'text-emerald-300',
                    bgClass: 'bg-emerald-400/10',
                  },
                ].map((aspect) => {
                  const Icon = aspect.icon;
                  return (
                    <div key={aspect.key} className="flex items-start gap-3 p-3.5">
                      <span
                        className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl ${aspect.bgClass}`}
                        aria-hidden="true"
                      >
                        <Icon className={`h-3.5 w-3.5 ${aspect.iconClass}`} strokeWidth={1.8} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11.5px] font-semibold text-slate-100">
                          {aspect.label}
                        </p>
                        <p className="mt-1 text-[12.5px] leading-[1.68] text-slate-300">
                          {aspect.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-2xl border border-[#EAB308]/35 bg-[#0B0F1D]/72 p-4 backdrop-blur-md">
                <p className="text-[11px] font-medium text-slate-300">
                  {UI_COPY.symbols.promptLabel[lang]}
                </p>
                <p className="mt-1.5 font-editorial text-[15px] italic leading-relaxed text-[#FDE68A]">
                  “{selectedSymbol.prompt[lang]}”
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  const id = selectedSymbol.id;
                  setSelectedSymbol(null);
                  onJournalWithSymbol(id);
                }}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#EAB308] px-5 py-2.5 text-sm font-semibold text-[#090D16] transition-colors hover:bg-[#FDE68A] cursor-pointer"
              >
                <PenLine className="h-4 w-4" strokeWidth={1.8} />
                <span>{UI_COPY.symbols.journalWithSymbolBtn[lang]}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
