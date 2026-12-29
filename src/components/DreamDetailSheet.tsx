import React, {useEffect, useMemo, useState} from 'react';
import {
  Check,
  ChevronRight,
  Compass,
  Heart,
  Leaf,
  Pause,
  Pencil,
  Play,
  RotateCcw,
  Trash2,
  Users,
  Wind,
  X,
} from 'lucide-react';
import {DREAM_SYMBOLS} from '../data/symbols';
import {MOODS, UI_COPY, formatSolarHeaderDate} from '../lib/i18n';
import {formatLunarShort, parseSolarIso} from '../lib/lunar';
import {getOrComputeSynthesis, suggestDreamTitle} from '../lib/reflection';
import type {DreamEntry, Lang} from '../types';
import {MoodGlyph, MoonPhaseIcon} from './LunarIcons';

interface DreamDetailSheetProps {
  entry: DreamEntry | null;
  lang: Lang;
  isDraft?: boolean;
  onClose: () => void;
  onCommitSave?: (finalTitle: string) => void;
  onEdit: (entry: DreamEntry) => void;
  onDelete: (id: string) => void;
  onOpenSymbol: (symbolId: string) => void;
}

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export const DreamDetailSheet: React.FC<DreamDetailSheetProps> = ({
  entry,
  lang,
  isDraft = false,
  onClose,
  onCommitSave,
  onEdit,
  onDelete,
  onOpenSymbol,
}) => {
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [namingOpen, setNamingOpen] = useState(false);
  const [draftTitle, setDraftTitle] = useState('');

  const synthesis = useMemo(() => (entry ? getOrComputeSynthesis(entry) : null), [entry]);

  const practiceDuration = synthesis?.mindfulPractice?.durationSeconds ?? 120;
  const [remaining, setRemaining] = useState(practiceDuration);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    setRemaining(practiceDuration);
    setTimerRunning(false);
    setConfirmingDelete(false);
    setNamingOpen(false);
  }, [entry?.id, entry?.content, practiceDuration]);

  useEffect(() => {
    if (!timerRunning) return;
    if (remaining <= 0) {
      setTimerRunning(false);
      return;
    }
    const id = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, remaining]);

  if (!entry || !synthesis) return null;

  const [y, m, d] = parseSolarIso(entry.solarIso);
  const moodObj = MOODS.find((item) => item.value === entry.mood) ?? MOODS[2];
  const matchedSymbols = synthesis.detectedSymbolIds
    .map((id) => DREAM_SYMBOLS.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const autoSet = new Set(synthesis.autoMatchedIds);
  const practice = synthesis.mindfulPractice;
  const timerProgress = Math.min(
    100,
    Math.max(0, ((practiceDuration - remaining) / practiceDuration) * 100)
  );
  const suggestedTitle = suggestDreamTitle(synthesis.detectedSymbolIds, entry.solarIso, lang);

  const handleClose = () => {
    setConfirmingDelete(false);
    setNamingOpen(false);
    setTimerRunning(false);
    onClose();
  };

  const handleOpenNaming = () => {
    setDraftTitle(entry.title?.trim() || suggestedTitle);
    setNamingOpen(true);
  };

  const handleSubmitName = (e: React.FormEvent) => {
    e.preventDefault();
    const finalTitle = draftTitle.trim() || suggestedTitle;
    setNamingOpen(false);
    setTimerRunning(false);
    onCommitSave?.(finalTitle);
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dream-detail-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !namingOpen) handleClose();
      }}
    >
      <div className="animate-sheet-up flex max-h-[92dvh] w-full max-w-md flex-col rounded-t-[28px] border border-white/10 bg-[#0D121D]/95 shadow-[0_-20px_60px_rgba(0,0,0,0.72)] backdrop-blur-xl">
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

        {/* Scrollable Personal Reflection Report */}
        <div className="calm-scroll flex-1 overflow-y-auto px-5 py-5 space-y-5">
          {/* Original Dream Entry Card */}
          <div className="space-y-2.5">
            {!isDraft && entry.title && (
              <h2
                id="dream-detail-title"
                className="font-editorial text-2xl font-medium leading-snug text-[#F8FAFC]"
                style={{textWrap: 'balance'}}
              >
                {entry.title}
              </h2>
            )}
            {isDraft && (
              <h2
                id="dream-detail-title"
                className="font-editorial text-xl font-medium text-[#FDE68A]"
              >
                {UI_COPY.today.synthesisHeading[lang]}
              </h2>
            )}
            <p className="whitespace-pre-wrap rounded-2xl border border-white/[0.07] bg-white/[0.03] px-4 py-3 text-[13.5px] leading-[1.7] text-slate-200/95">
              {entry.content}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-0.5 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1">
                <MoodGlyph value={entry.mood} size={14} />
                <span>{moodObj[lang]}</span>
              </span>
            </div>
          </div>

          {/* Report Title Divider (for saved view) */}
          {!isDraft && (
            <div className="flex items-center gap-3 pt-1">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#EAB308]/35" />
              <span className="font-editorial text-[16px] font-medium text-[#FDE68A] text-center">
                {UI_COPY.today.synthesisHeading[lang]}
              </span>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#EAB308]/35" />
            </div>
          )}

          {/* PART A: Context & Natural Rhythm Overview */}
          <section
            aria-label={UI_COPY.today.partATitle[lang]}
            className="space-y-3 rounded-[22px] border border-white/10 bg-white/[0.035] p-4"
          >
            <h3 className="text-[11.5px] font-semibold tracking-wide text-[#FDE68A]">
              {UI_COPY.today.partATitle[lang]}
            </h3>

            <div className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3">
              <MoonPhaseIcon
                phaseIndex={entry.lunarSnapshot.moonPhaseIndex}
                size={44}
                glow
                className="shrink-0"
              />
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

            <p className="text-[13.5px] leading-[1.72] text-slate-200">
              {synthesis.summaryNote[lang]}
            </p>
          </section>

          {/* PART B: Deep 4-Aspect Analysis per Symbol */}
          <section aria-label={UI_COPY.today.partBTitle[lang]} className="space-y-3">
            <h3 className="px-0.5 text-[11.5px] font-semibold tracking-wide text-[#FDE68A]">
              {UI_COPY.today.partBTitle[lang]}
            </h3>

            {matchedSymbols.length === 0 ? (
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 text-[13px] leading-relaxed text-slate-300">
                <p>{UI_COPY.today.noMatchedSymbolsNote[lang]}</p>
                <ol className="mt-3 space-y-2 border-t border-white/[0.07] pt-3">
                  {synthesis.reflectionQuestions.map((q, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 font-editorial text-[13.5px] italic text-[#FDE68A]/95"
                    >
                      <span className="mt-0.5 text-[11px] not-italic font-semibold text-[#EAB308] tabular-nums">
                        {idx + 1}.
                      </span>
                      <span>“{q[lang]}”</span>
                    </li>
                  ))}
                </ol>
              </div>
            ) : (
              <div className="space-y-3.5">
                {matchedSymbols.map((sym) => {
                  const aspectsList = [
                    {
                      key: 'emotional',
                      label: UI_COPY.today.aspectEmotional[lang],
                      text: sym.aspects.emotional[lang],
                      icon: Heart,
                      iconClass: 'text-rose-300',
                      bgClass: 'bg-rose-400/10',
                    },
                    {
                      key: 'work',
                      label: UI_COPY.today.aspectWork[lang],
                      text: sym.aspects.work[lang],
                      icon: Compass,
                      iconClass: 'text-sky-300',
                      bgClass: 'bg-sky-400/10',
                    },
                    {
                      key: 'relationships',
                      label: UI_COPY.today.aspectRelationships[lang],
                      text: sym.aspects.relationships[lang],
                      icon: Users,
                      iconClass: 'text-violet-300',
                      bgClass: 'bg-violet-400/10',
                    },
                    {
                      key: 'advice',
                      label: UI_COPY.today.aspectAdvice[lang],
                      text: sym.aspects.mindfulAdvice[lang],
                      icon: Leaf,
                      iconClass: 'text-emerald-300',
                      bgClass: 'bg-emerald-400/10',
                    },
                  ];

                  return (
                    <article
                      key={sym.id}
                      className="overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.035]"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          handleClose();
                          onOpenSymbol(sym.id);
                        }}
                        className="flex w-full items-center justify-between gap-2 border-b border-white/[0.07] bg-white/[0.025] px-4 py-3 text-left transition-colors hover:bg-white/[0.06] cursor-pointer"
                      >
                        <div className="min-w-0">
                          <h4 className="font-editorial text-[17px] font-medium text-[#FDE68A]">
                            {sym.name[lang]}
                          </h4>
                          <p className="text-[11px] text-slate-400">
                            {sym.name[lang === 'vi' ? 'en' : 'vi']}
                          </p>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-medium text-slate-300">
                          <span>
                            {autoSet.has(sym.id)
                              ? UI_COPY.today.autoDetectedPrefix[lang]
                              : UI_COPY.today.manualSelectedTag[lang]}
                          </span>
                          <ChevronRight className="h-3 w-3" />
                        </span>
                      </button>

                      <div className="divide-y divide-white/[0.06] px-4 py-1">
                        {aspectsList.map((aspect) => {
                          const Icon = aspect.icon;
                          return (
                            <div key={aspect.key} className="flex items-start gap-3 py-3">
                              <span
                                className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl ${aspect.bgClass}`}
                                aria-hidden="true"
                              >
                                <Icon
                                  className={`h-3.5 w-3.5 ${aspect.iconClass}`}
                                  strokeWidth={1.8}
                                />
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

                      <div className="border-t border-white/[0.06] bg-[#EAB308]/[0.035] px-4 py-2.5">
                        <p className="font-editorial text-[13px] italic leading-relaxed text-[#FDE68A]/90">
                          “{sym.prompt[lang]}”
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* PART C: Suggested 2-Minute Practice */}
          {practice && (
            <section
              aria-label={UI_COPY.today.partCTitle[lang]}
              className="space-y-3 rounded-[22px] border border-[#EAB308]/25 bg-[#EAB308]/[0.055] p-4"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-wide text-[#FDE68A]">
                  {UI_COPY.today.partCTitle[lang]}
                </p>
                <h4 className="mt-1 flex items-center gap-2 font-editorial text-[19px] font-medium text-[#F8FAFC]">
                  <Wind className="h-4 w-4 shrink-0 text-[#EAB308]" strokeWidth={1.7} />
                  <span>{practice.title[lang]}</span>
                </h4>
                <p className="mt-0.5 text-[12px] leading-relaxed text-slate-300">
                  {practice.subtitle[lang]}
                </p>
              </div>

              {/* Interactive Gentle 2-Minute Timer */}
              <div className="rounded-2xl border border-white/10 bg-[#090D16]/60 p-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-2xl font-medium tracking-tight text-[#FDE68A] tabular-nums">
                      {formatTimer(remaining)}
                    </p>
                    <p className="text-[10.5px] text-slate-400">
                      {remaining === 0
                        ? UI_COPY.today.timerDone[lang]
                        : practice.durationLabel[lang]}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        if (remaining === 0) {
                          setRemaining(practiceDuration);
                          setTimerRunning(true);
                        } else {
                          setTimerRunning((v) => !v);
                        }
                      }}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#EAB308] px-3.5 text-xs font-semibold text-[#090D16] transition-colors hover:bg-[#FDE68A] cursor-pointer"
                    >
                      {timerRunning ? (
                        <>
                          <Pause className="h-3.5 w-3.5" strokeWidth={2} />
                          <span>{UI_COPY.today.timerPause[lang]}</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5" strokeWidth={2} />
                          <span>
                            {remaining === practiceDuration || remaining === 0
                              ? UI_COPY.today.timerStart[lang]
                              : UI_COPY.today.timerResume[lang]}
                          </span>
                        </>
                      )}
                    </button>
                    {remaining !== practiceDuration && (
                      <button
                        type="button"
                        onClick={() => {
                          setTimerRunning(false);
                          setRemaining(practiceDuration);
                        }}
                        aria-label={UI_COPY.today.timerReset[lang]}
                        className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.09] hover:text-white cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.8} />
                      </button>
                    )}
                  </div>
                </div>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#EAB308] to-[#FDE68A] transition-all duration-500"
                    style={{width: `${timerProgress}%`}}
                  />
                </div>
              </div>

              <ol className="space-y-2 pt-0.5">
                {practice.steps.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-slate-200"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#EAB308]/35 bg-[#EAB308]/10 text-[10px] font-semibold text-[#FDE68A] tabular-nums">
                      {idx + 1}
                    </span>
                    <span>{step[lang]}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Standard Psychology & Store-Safe Disclaimer */}
          <p className="rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-[11px] italic leading-relaxed text-slate-400">
            {synthesis.disclaimer[lang]}
          </p>

          <div className="h-1" />
        </div>

        {/* Sticky Footer Action Bar */}
        <div className="shrink-0 border-t border-white/[0.08] bg-[#0D121D]/95 px-5 py-3 pb-safe backdrop-blur-lg">
          {!confirmingDelete ? (
            isDraft ? (
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onEdit(entry)}
                  className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.08] cursor-pointer"
                >
                  <Pencil className="h-3.5 w-3.5" strokeWidth={1.8} />
                  <span>{UI_COPY.today.editBtn[lang]}</span>
                </button>
                <button
                  type="button"
                  onClick={handleOpenNaming}
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-2xl bg-[#EAB308] px-5 py-2 text-sm font-semibold text-[#090D16] shadow-[0_6px_22px_rgba(234,179,8,0.24)] transition-colors hover:bg-[#FDE68A] cursor-pointer"
                >
                  <Check className="h-4 w-4" strokeWidth={2.2} />
                  <span>{UI_COPY.today.saveToJournalBtn[lang]}</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-2.5">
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
              </div>
            )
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

      {/* Dream Naming Popup Modal (shown strictly when clicking Save to Journal) */}
      {namingOpen && (
        <div
          className="animate-fade-in fixed inset-0 z-[70] flex items-center justify-center bg-black/70 px-5 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="name-dream-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setNamingOpen(false);
          }}
        >
          <form
            onSubmit={handleSubmitName}
            className="w-full max-w-sm rounded-[24px] border border-[#EAB308]/25 bg-[#101624] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.8)]"
          >
            <h3
              id="name-dream-modal-title"
              className="font-editorial text-xl font-medium text-[#F8FAFC]"
            >
              {UI_COPY.today.nameDreamTitle[lang]}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              {UI_COPY.today.nameDreamHint[lang]}
            </p>

            <input
              type="text"
              autoFocus
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              placeholder={suggestedTitle}
              className="mt-4 min-h-[48px] w-full rounded-2xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#EAB308]/70 focus:outline-none"
            />

            <div className="mt-4 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setNamingOpen(false)}
                className="min-h-[44px] rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-200 hover:bg-white/[0.08] cursor-pointer"
              >
                {UI_COPY.today.cancelBtn[lang]}
              </button>
              <button
                type="submit"
                className="min-h-[44px] flex-1 rounded-2xl bg-[#EAB308] px-4 py-2 text-sm font-semibold text-[#090D16] shadow-[0_6px_18px_rgba(234,179,8,0.24)] hover:bg-[#FDE68A] cursor-pointer"
              >
                {UI_COPY.today.confirmSaveBtn[lang]}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
