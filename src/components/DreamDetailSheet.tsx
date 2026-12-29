import React, {useMemo, useState} from 'react';
import {ChevronRight, Pencil, Trash2, X} from 'lucide-react';
import {DREAM_SYMBOLS} from '../data/symbols';
import {MOODS, UI_COPY, formatSolarHeaderDate} from '../lib/i18n';
import {formatLunarShort, parseSolarIso} from '../lib/lunar';
import {getOrComputeSynthesis} from '../lib/reflection';
import type {DreamEntry, Lang} from '../types';
import {MoodGlyph, MoonPhaseIcon} from './LunarIcons';

interface DreamDetailSheetProps {
  entry: DreamEntry | null;
  lang: Lang;
  onClose: () => void;
  onEdit: (entry: DreamEntry) => void;
  onDelete: (id: string) => void;
  onOpenSymbol: (symbolId: string) => void;
}

export const DreamDetailSheet: React.FC<DreamDetailSheetProps> = ({
  entry,
  lang,
  onClose,
  onEdit,
  onDelete,
  onOpenSymbol,
}) => {
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const synthesis = useMemo(() => (entry ? getOrComputeSynthesis(entry) : null), [entry]);

  if (!entry || !synthesis) return null;

  const [y, m, d] = parseSolarIso(entry.solarIso);
  const moodObj = MOODS.find((item) => item.value === entry.mood) ?? MOODS[2];
  const matchedSymbols = synthesis.detectedSymbolIds
    .map((id) => DREAM_SYMBOLS.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const autoSet = new Set(synthesis.autoMatchedIds);

  const handleClose = () => {
    setConfirmingDelete(false);
    onClose();
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dream-detail-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="animate-sheet-up flex max-h-[90dvh] w-full max-w-md flex-col rounded-t-[28px] border border-white/10 bg-[#0F1420]/95 shadow-[0_-20px_60px_rgba(0,0,0,0.65)] backdrop-blur-xl">
        <div className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-white/15" aria-hidden="true" />

        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-white/[0.08] px-5 py-3.5">
          <div className="min-w-0">
            <p className="truncate text-[11px] text-slate-400">
              {formatSolarHeaderDate(y, m, d, lang)}
            </p>
            <p className="mt-0.5 truncate text-xs text-[#FDE68A]/90">
              {formatLunarShort(
                entry.lunarSnapshot.lunarDay,
                entry.lunarSnapshot.lunarMonth,
                entry.lunarSnapshot.isLeapMonth,
                lang
              )}{' '}
              · {entry.lunarSnapshot.canChiDay[lang]}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label={UI_COPY.today.closeBtn[lang]}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:bg-white/[0.1] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={1.7} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="calm-scroll flex-1 overflow-y-auto px-5 py-5 space-y-5 pb-safe">
          {/* Moon Snapshot */}
          <div className="flex items-center gap-3.5 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5">
            <MoonPhaseIcon phaseIndex={entry.lunarSnapshot.moonPhaseIndex} size={46} glow className="shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="font-editorial text-[15px] font-medium text-[#F8FAFC]">
                {entry.lunarSnapshot.moonPhaseName[lang]}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-400 tabular-nums">
                {entry.lunarSnapshot.illumination}% · {entry.lunarSnapshot.solarTerm[lang]} ·{' '}
                {entry.lunarSnapshot.canChiYear[lang]}
              </p>
            </div>
          </div>

          {/* Original Dream Entry */}
          <div>
            <h2
              id="dream-detail-title"
              className="font-editorial text-2xl font-medium leading-snug text-[#F8FAFC]"
              style={{textWrap: 'balance'}}
            >
              {entry.title}
            </h2>
            <p className="mt-2.5 whitespace-pre-wrap text-[14px] leading-[1.7] text-slate-200">
              {entry.content}
            </p>
            <div className="mt-3 inline-flex items-center gap-2 text-xs text-slate-300">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/[0.06]">
                <MoodGlyph value={entry.mood} size={15} />
              </span>
              <span>{moodObj[lang]}</span>
            </div>
          </div>

          {/* Symbolic Synthesis & Reflection */}
          <section
            aria-label={UI_COPY.today.synthesisHeading[lang]}
            className="space-y-4 rounded-[22px] border border-[#EAB308]/20 bg-[#EAB308]/[0.04] p-4"
          >
            <h3 className="font-editorial text-[17px] font-medium text-[#FDE68A]">
              {UI_COPY.today.synthesisHeading[lang]}
            </h3>

            {/* Part 1: Recognized Imagery */}
            <div className="space-y-2.5">
              <p className="text-[11.5px] font-semibold text-slate-200">
                {UI_COPY.today.part1Title[lang]}
              </p>
              {matchedSymbols.length === 0 ? (
                <p className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-3 text-xs leading-relaxed text-slate-300">
                  {UI_COPY.today.noMatchedSymbolsNote[lang]}
                </p>
              ) : (
                <ul className="space-y-2">
                  {matchedSymbols.map((sym) => (
                    <li key={sym.id}>
                      <button
                        type="button"
                        onClick={() => {
                          handleClose();
                          onOpenSymbol(sym.id);
                        }}
                        className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 text-left transition-colors hover:border-[#EAB308]/40 hover:bg-white/[0.06] cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-editorial text-[15px] font-medium text-[#FDE68A]">
                            {sym.name[lang]}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">
                            <span>
                              {autoSet.has(sym.id)
                                ? UI_COPY.today.autoDetectedPrefix[lang]
                                : UI_COPY.today.manualSelectedTag[lang]}
                            </span>
                            <ChevronRight className="h-3 w-3" />
                          </span>
                        </div>
                        <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-200">
                          {sym.insight[lang]}
                        </p>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Part 2: Integrative Reflection & Natural Rhythm */}
            <div className="space-y-1.5 border-t border-white/[0.08] pt-3.5">
              <p className="text-[11.5px] font-semibold text-slate-200">
                {UI_COPY.today.part2Title[lang]}
              </p>
              <p className="text-[13px] leading-[1.7] text-slate-200">
                {synthesis.summaryNote[lang]}
              </p>
            </div>

            {/* Part 3: Reflection Prompts */}
            <div className="space-y-2 border-t border-white/[0.08] pt-3.5">
              <p className="text-[11.5px] font-semibold text-slate-200">
                {UI_COPY.today.part3Title[lang]}
              </p>
              <ol className="space-y-2">
                {synthesis.reflectionQuestions.map((q, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 font-editorial text-[13.5px] italic leading-relaxed text-[#FDE68A]/95"
                  >
                    <span className="mt-0.5 text-[11px] not-italic font-semibold text-[#EAB308] tabular-nums">
                      {idx + 1}.
                    </span>
                    <span>“{q[lang]}”</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Required subtle psychological reflection disclaimer */}
            <p className="border-t border-white/[0.07] pt-3 text-[11px] italic leading-relaxed text-slate-400">
              {synthesis.disclaimer[lang].replace(/^\*|\*$/g, '')}
            </p>
          </section>

          {/* Actions */}
          <div className="flex items-center justify-between gap-2.5 pt-1">
            {!confirmingDelete ? (
              <>
                <button
                  type="button"
                  onClick={() => setConfirmingDelete(true)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl border border-rose-400/25 px-4 py-2 text-xs font-medium text-rose-300 transition-colors hover:bg-rose-500/10 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" strokeWidth={1.7} />
                  <span>{UI_COPY.today.deleteBtn[lang]}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleClose();
                    onEdit(entry);
                  }}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl bg-[#EAB308] px-5 py-2 text-xs font-semibold text-[#090D16] transition-colors hover:bg-[#FDE68A] cursor-pointer"
                >
                  <Pencil className="h-3.5 w-3.5" strokeWidth={1.8} />
                  <span>{UI_COPY.today.editBtn[lang]}</span>
                </button>
              </>
            ) : (
              <div className="flex w-full items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmingDelete(false)}
                  className="min-h-[44px] rounded-2xl border border-white/10 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-white/[0.06] cursor-pointer"
                >
                  {UI_COPY.today.cancelBtn[lang]}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onDelete(entry.id);
                    handleClose();
                  }}
                  className="min-h-[44px] rounded-2xl bg-rose-500 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-400 cursor-pointer"
                >
                  {UI_COPY.today.confirmDeleteBtn[lang]}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
