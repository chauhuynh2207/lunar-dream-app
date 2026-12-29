import React, {useEffect, useMemo, useState} from 'react';
import {ChevronDown, ChevronUp, Sparkles, X} from 'lucide-react';
import {DREAM_SYMBOLS} from '../data/symbols';
import {MOODS, UI_COPY} from '../lib/i18n';
import {getLunarDateInfoFromIso, parseSolarIso} from '../lib/lunar';
import {analyzeDream, detectSymbolsFromText} from '../lib/reflection';
import type {DreamEntry, Lang} from '../types';
import {MoodGlyph} from './LunarIcons';

interface DreamEntrySheetProps {
  open: boolean;
  lang: Lang;
  activeDateIso: string;
  editingEntry: DreamEntry | null;
  preselectedSymbolIds: string[];
  onClose: () => void;
  onSave: (entry: DreamEntry, isEdit: boolean) => void;
}

export const DreamEntrySheet: React.FC<DreamEntrySheetProps> = ({
  open,
  lang,
  activeDateIso,
  editingEntry,
  preselectedSymbolIds,
  onClose,
  onSave,
}) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [mood, setMood] = useState<1 | 2 | 3 | 4 | 5>(3);
  const [selectedSymbols, setSelectedSymbols] = useState<string[]>([]);
  const [showAllSymbols, setShowAllSymbols] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    if (editingEntry) {
      setTitle(editingEntry.title);
      setContent(editingEntry.content);
      setMood(editingEntry.mood);
      setSelectedSymbols(editingEntry.symbolIds);
      setShowAllSymbols(editingEntry.symbolIds.length > 0);
    } else {
      setTitle('');
      setContent('');
      setMood(3);
      setSelectedSymbols(preselectedSymbolIds);
      setShowAllSymbols(preselectedSymbolIds.length > 0);
    }
    setErrorMsg(null);
  }, [open, editingEntry, preselectedSymbolIds]);

  const autoMatchedIds = useMemo(
    () => detectSymbolsFromText(title, content),
    [title, content]
  );

  const autoMatchedNames = useMemo(
    () =>
      autoMatchedIds
        .map((id) => DREAM_SYMBOLS.find((s) => s.id === id)?.name[lang])
        .filter((name): name is string => Boolean(name)),
    [autoMatchedIds, lang]
  );

  if (!open) return null;

  const entryDateIso = editingEntry?.solarIso ?? activeDateIso;
  const [y, m, d] = parseSolarIso(entryDateIso);
  const displayedSymbols = showAllSymbols ? DREAM_SYMBOLS : DREAM_SYMBOLS.slice(0, 10);

  const toggleSymbol = (symbolId: string) => {
    setSelectedSymbols((prev) =>
      prev.includes(symbolId) ? prev.filter((id) => id !== symbolId) : [...prev, symbolId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanContent = content.trim();
    if (!cleanTitle && !cleanContent) {
      setErrorMsg(UI_COPY.today.validationError[lang]);
      return;
    }

    const fallbackTitle = cleanContent.slice(0, 48) + (cleanContent.length > 48 ? '…' : '');
    const nowIso = new Date().toISOString();
    const entryLunar = getLunarDateInfoFromIso(entryDateIso);

    const synthesis = analyzeDream({
      title: cleanTitle,
      content: cleanContent,
      mood,
      manualSymbolIds: selectedSymbols,
      moonPhaseIndex: entryLunar.moonPhase.index,
      moonPhaseName: entryLunar.moonPhase.name,
      solarTerm: entryLunar.solarTerm.name,
    });

    const saved: DreamEntry = {
      id: editingEntry?.id ?? `dream-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      solarIso: entryDateIso,
      createdAt: editingEntry?.createdAt ?? nowIso,
      updatedAt: editingEntry ? nowIso : undefined,
      title: cleanTitle || fallbackTitle,
      content: cleanContent || cleanTitle,
      mood,
      symbolIds: synthesis.detectedSymbolIds,
      synthesis,
      lunarSnapshot: {
        lunarDay: entryLunar.lunarDay,
        lunarMonth: entryLunar.lunarMonth,
        lunarYear: entryLunar.lunarYear,
        isLeapMonth: entryLunar.isLeapMonth,
        canChiYear: entryLunar.canChiYear,
        canChiDay: entryLunar.canChiDay,
        solarTerm: entryLunar.solarTerm.name,
        moonPhaseIndex: entryLunar.moonPhase.index,
        moonPhaseName: entryLunar.moonPhase.name,
        illumination: entryLunar.moonPhase.illumination,
      },
    };

    onSave(saved, Boolean(editingEntry));
    onClose();
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="entry-sheet-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-sheet-up flex max-h-[90dvh] w-full max-w-md flex-col rounded-t-[28px] border border-white/10 bg-[#0F1420]/95 shadow-[0_-20px_60px_rgba(0,0,0,0.65)] backdrop-blur-xl">
        <div className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-white/15" aria-hidden="true" />

        <div className="flex shrink-0 items-center justify-between border-b border-white/[0.08] px-5 py-3.5">
          <div>
            <h2 id="entry-sheet-title" className="font-editorial text-lg font-medium text-[#F8FAFC]">
              {editingEntry ? UI_COPY.today.updateBtn[lang] : UI_COPY.today.quickEntryTitle[lang]}
            </h2>
            <p className="text-[11px] text-slate-400 tabular-nums">
              {UI_COPY.today.editingDatePrefix[lang]} · {d}/{m}/{y}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={UI_COPY.today.closeBtn[lang]}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:bg-white/[0.1] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={1.7} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="calm-scroll flex-1 overflow-y-auto px-5 py-4 space-y-4">
          <input
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errorMsg) setErrorMsg(null);
            }}
            placeholder={UI_COPY.today.titlePlaceholder[lang]}
            className="min-h-[46px] w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-500 transition-colors focus:border-[#EAB308]/60 focus:outline-none"
          />

          <div className="space-y-2">
            <textarea
              rows={4}
              value={content}
              onChange={(e) => {
                setContent(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder={UI_COPY.today.contentPlaceholder[lang]}
              className="w-full resize-none rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm leading-relaxed text-[#F8FAFC] placeholder:text-slate-500 transition-colors focus:border-[#EAB308]/60 focus:outline-none"
            />
            {autoMatchedNames.length > 0 && (
              <div className="flex items-start gap-2 rounded-xl border border-[#EAB308]/20 bg-[#EAB308]/[0.06] px-3 py-2 text-[11.5px] leading-snug text-[#FDE68A]">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EAB308]" strokeWidth={1.7} aria-hidden="true" />
                <span>
                  <span className="font-medium">{UI_COPY.today.autoDetectedPrefix[lang]}:</span>{' '}
                  {autoMatchedNames.join(' · ')}
                </span>
              </div>
            )}
          </div>

          {/* Mood 1–5 */}
          <div>
            <p className="mb-2 text-xs font-medium text-slate-300">{UI_COPY.today.moodLabel[lang]}</p>
            <div className="grid grid-cols-5 gap-1.5" role="radiogroup" aria-label={UI_COPY.today.moodLabel[lang]}>
              {MOODS.map((item) => {
                const active = mood === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setMood(item.value)}
                    className={`flex min-h-[56px] flex-col items-center justify-center gap-1 rounded-2xl border px-1 py-1.5 text-[10px] font-medium transition-all cursor-pointer ${
                      active
                        ? 'border-[#EAB308] bg-[#EAB308] text-[#090D16]'
                        : 'border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.07]'
                    }`}
                  >
                    <MoodGlyph value={item.value} active={active} size={19} />
                    <span className="truncate max-w-full">{item[lang]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Symbol Tags */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-medium text-slate-300">
                {UI_COPY.today.symbolsLabel[lang]}
                {selectedSymbols.length > 0 && (
                  <span className="ml-1.5 text-[#FDE68A] tabular-nums">({selectedSymbols.length})</span>
                )}
              </p>
              <button
                type="button"
                onClick={() => setShowAllSymbols((v) => !v)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#FDE68A] hover:text-[#EAB308] cursor-pointer"
              >
                <span>
                  {showAllSymbols
                    ? UI_COPY.today.symbolsToggleHide[lang]
                    : `${UI_COPY.today.symbolsToggleShow[lang]} (${DREAM_SYMBOLS.length})`}
                </span>
                {showAllSymbols ? (
                  <ChevronUp className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {displayedSymbols.map((sym) => {
                const selected = selectedSymbols.includes(sym.id);
                const auto = autoMatchedIds.includes(sym.id);
                return (
                  <button
                    key={sym.id}
                    type="button"
                    onClick={() => toggleSymbol(sym.id)}
                    aria-pressed={selected}
                    className={`min-h-[34px] rounded-xl border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'border-[#EAB308]/80 bg-[#EAB308]/20 text-[#FDE68A]'
                        : auto
                        ? 'border-[#EAB308]/40 bg-[#EAB308]/[0.08] text-[#FDE68A]/90'
                        : 'border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.07]'
                    }`}
                  >
                    {sym.name[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          {errorMsg && (
            <p role="alert" className="text-xs font-medium text-rose-300">
              {errorMsg}
            </p>
          )}

          <div className="flex items-center gap-2.5 pt-2 pb-safe">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[48px] rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.08] cursor-pointer"
            >
              {UI_COPY.today.cancelEditBtn[lang]}
            </button>
            <button
              type="submit"
              className="min-h-[48px] flex-1 rounded-2xl bg-[#EAB308] px-5 py-2.5 text-sm font-semibold text-[#090D16] shadow-[0_6px_24px_rgba(234,179,8,0.22)] transition-all hover:bg-[#FDE68A] active:scale-[0.99] cursor-pointer"
            >
              {editingEntry ? UI_COPY.today.updateBtn[lang] : UI_COPY.today.saveBtn[lang]}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
