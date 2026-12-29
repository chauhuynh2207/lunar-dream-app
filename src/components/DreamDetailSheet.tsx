import React, {useEffect, useMemo, useState} from 'react';
import {
  ArrowUpRight,
  Check,
  Compass,
  Heart,
  Leaf,
  Lightbulb,
  MessageSquareQuote,
  Pencil,
  Sparkles,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import {DREAM_SYMBOLS} from '../data/symbols';
import {MOODS, UI_COPY, formatSolarHeaderDate} from '../lib/i18n';
import {formatLunarShort, parseSolarIso} from '../lib/lunar';
import {getOrComputeSynthesis, suggestDreamTitle} from '../lib/reflection';
import type {DreamEntry, Lang} from '../types';
import {MoodGlyph, MoonPhaseIcon} from './LunarIcons';
import {MilkyWaySanctuarySvg} from './IllustratedBackgrounds';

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

  useEffect(() => {
    setConfirmingDelete(false);
    setNamingOpen(false);
  }, [entry?.id, entry?.content]);

  if (!entry || !synthesis) return null;

  const [y, m, d] = parseSolarIso(entry.solarIso);
  const moodObj = MOODS.find((item) => item.value === entry.mood) ?? MOODS[2];
  const matchedSymbols = synthesis.detectedSymbolIds
    .map((id) => DREAM_SYMBOLS.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const autoSet = new Set(synthesis.autoMatchedIds);
  const modifier = synthesis.modifierAnalysis;
  const holistic = synthesis.holisticConclusion;
  const twoInquiryQuestions = (synthesis.gestaltDialogue ?? synthesis.reflectionQuestions).slice(
    0,
    2
  );
  const suggestedTitle = suggestDreamTitle(synthesis.detectedSymbolIds, entry.solarIso, lang);

  const toneBadgeClass =
    modifier?.tone === 'turbulent'
      ? 'border-rose-400/30 bg-rose-400/10 text-rose-200'
      : modifier?.tone === 'serene'
      ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200'
      : modifier?.tone === 'mixed'
      ? 'border-violet-400/30 bg-violet-400/10 text-violet-200'
      : 'border-white/15 bg-white/[0.06] text-slate-300';

  const handleClose = () => {
    setConfirmingDelete(false);
    setNamingOpen(false);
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
    onCommitSave?.(finalTitle);
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-[#04060E]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dream-detail-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !namingOpen) handleClose();
      }}
    >
      {/* Full-Screen Illustrated Milky Way Background (fixed, inset-0, z-0, pointer-events-none) */}
      <MilkyWaySanctuarySvg className="fixed inset-0 z-0 h-full w-full" />

      <div className="animate-sheet-up relative z-10 flex max-h-[94dvh] w-full max-w-md flex-col overflow-hidden rounded-t-[28px] border-t border-white/15 bg-transparent shadow-[0_-24px_70px_rgba(0,0,0,0.65)]">
        <div
          className="relative z-10 mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-white/25"
          aria-hidden="true"
        />

        {/* Header */}
        <div className="relative z-10 flex shrink-0 items-center justify-between border-b border-white/10 bg-[#070B14]/55 px-5 py-3.5 backdrop-blur-md">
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

        {/* Scrollable Report: Part 1 (Details) → Part 2 (Synthesis) → Part 3 (Rhythm & Inquiry) */}
        <div className="calm-scroll relative z-10 flex-1 overflow-y-auto bg-transparent px-5 py-5 space-y-6">
          {/* Original Dream Entry Compact Card */}
          <div className="space-y-2.5">
            {!isDraft && entry.title && (
              <h2
                id="dream-detail-title"
                className="font-editorial text-2xl font-medium leading-snug text-[#F8FAFC] drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]"
                style={{textWrap: 'balance'}}
              >
                {entry.title}
              </h2>
            )}
            {isDraft && (
              <h2
                id="dream-detail-title"
                className="font-editorial text-xl font-medium text-[#FDE68A] drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]"
              >
                {UI_COPY.today.synthesisHeading[lang]}
              </h2>
            )}
            <p className="whitespace-pre-wrap rounded-2xl border border-white/15 bg-[#070B14]/70 px-4 py-3 text-[13.5px] leading-[1.7] text-slate-100 backdrop-blur-md">
              {entry.content}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-0.5 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1">
                <MoodGlyph value={entry.mood} size={14} />
                <span>{moodObj[lang]}</span>
              </span>
              {modifier && (
                <span
                  className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium ${toneBadgeClass}`}
                >
                  {modifier.toneLabel[lang]}
                </span>
              )}
            </div>
          </div>

          {/* PART 1 (TOP): DETAILED SYMBOL BREAKDOWN */}
          <section aria-label={UI_COPY.today.symbolBreakdownLabel[lang]} className="space-y-3.5">
            <div className="px-0.5">
              <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#FDE68A]">
                {UI_COPY.today.symbolBreakdownLabel[lang]}
              </h3>
              {matchedSymbols.length > 0 && (
                <p className="mt-0.5 text-[11.5px] text-slate-400">
                  {UI_COPY.today.symbolExpandHint[lang]}
                </p>
              )}
            </div>

            {matchedSymbols.length === 0 ? (
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 text-[13px] leading-relaxed text-slate-300">
                <p>{UI_COPY.today.noMatchedSymbolsNote[lang]}</p>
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
                      className="overflow-hidden rounded-[22px] border border-white/15 bg-[#070B14]/70 backdrop-blur-md shadow-[0_10px_34px_rgba(0,0,0,0.38)]"
                    >
                      {/* Symbol Card Header */}
                      <div className="flex items-start justify-between gap-3 border-b border-white/[0.07] bg-white/[0.025] px-4 py-3.5">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="font-editorial text-[19px] font-medium leading-snug text-[#FDE68A]">
                              {sym.name[lang]}
                            </h4>
                            <span className="inline-flex shrink-0 items-center rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] font-medium text-slate-300">
                              {autoSet.has(sym.id)
                                ? UI_COPY.today.autoDetectedPrefix[lang]
                                : UI_COPY.today.manualSelectedTag[lang]}
                            </span>
                          </div>
                          <p className="mt-0.5 truncate text-[11px] text-slate-400">
                            {sym.name[lang === 'vi' ? 'en' : 'vi']}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            handleClose();
                            onOpenSymbol(sym.id);
                          }}
                          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[10.5px] font-medium text-slate-200 transition-colors hover:bg-white/[0.12] hover:text-white cursor-pointer"
                        >
                          <span>{UI_COPY.today.openInDictionaryBtn[lang]}</span>
                          <ArrowUpRight className="h-3 w-3" strokeWidth={1.8} />
                        </button>
                      </div>

                      {/* 4 Deep Psychological Aspects */}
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
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* PART 2 (HIGHLIGHTED BELOW PART 1): HOLISTIC DREAM SYNTHESIS & CONCLUSION */}
          {holistic && (
            <section
              aria-label={UI_COPY.today.holisticPartLabel[lang]}
              className="relative space-y-4 overflow-hidden rounded-[24px] border border-[#EAB308]/45 bg-[#070B14]/72 p-5 shadow-[0_14px_44px_rgba(0,0,0,0.45)] backdrop-blur-md"
            >
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#EAB308]/[0.12] via-transparent to-violet-500/[0.08]"
                aria-hidden="true"
              />
              <div className="relative flex items-center gap-2">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#EAB308]/45 bg-[#EAB308]/15 text-[#FDE68A]">
                  <Sparkles className="h-3.5 w-3.5" strokeWidth={1.8} />
                </span>
                <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#FDE68A]">
                  {UI_COPY.today.holisticPartLabel[lang]}
                </h3>
              </div>

              {/* 1. The Big Picture */}
              <div className="relative space-y-1.5">
                <h4 className="font-editorial text-[19px] font-medium leading-snug text-[#F8FAFC]">
                  {UI_COPY.today.bigPictureLabel[lang]}
                </h4>
                <p className="text-[13.5px] leading-[1.74] text-slate-100/95">
                  {holistic.bigPicture[lang]}
                </p>
              </div>

              {/* 2. Core Subconscious Message */}
              <div className="relative rounded-2xl border border-[#EAB308]/25 bg-[#070A16]/75 px-4 py-3.5">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-[#FDE68A]">
                  <Lightbulb className="h-3.5 w-3.5 shrink-0 text-[#EAB308]" strokeWidth={1.8} />
                  <span>{UI_COPY.today.coreMessageLabel[lang]}</span>
                </p>
                <p className="mt-1.5 font-editorial text-[16px] font-medium leading-[1.6] text-[#F8FAFC]">
                  {holistic.coreMessage[lang]}
                </p>
              </div>

              {/* 3. Actionable Advice (2-3 concrete steps) */}
              <div className="relative space-y-2.5 border-t border-white/[0.08] pt-3.5">
                <p className="flex items-center gap-1.5 text-[11.5px] font-semibold tracking-wide text-emerald-200">
                  <Leaf className="h-3.5 w-3.5 shrink-0 text-emerald-300" strokeWidth={1.8} />
                  <span>{UI_COPY.today.actionableAdviceLabel[lang]}</span>
                </p>
                <ul className="space-y-2.5">
                  {holistic.combinedAdvice.map((tip, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-[13px] leading-[1.68] text-slate-100/90"
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-emerald-400/35 bg-emerald-400/10 text-[10px] font-semibold text-emerald-200 tabular-nums">
                        {idx + 1}
                      </span>
                      <span>{tip[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* PART 3 (BOTTOM): NATURAL RHYTHM & 2 SHARP SELF-INQUIRY QUESTIONS */}
          <section
            aria-label={UI_COPY.today.rhythmAndInquiryLabel[lang]}
            className="space-y-4 rounded-[22px] border border-white/15 bg-[#070B14]/70 p-4 backdrop-blur-md shadow-[0_10px_34px_rgba(0,0,0,0.38)]"
          >
            <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#FDE68A]">
              {UI_COPY.today.rhythmAndInquiryLabel[lang]}
            </h3>

            {/* Gentle Moon Phase & Solar Term Link */}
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

            <p className="text-[13px] leading-[1.7] text-slate-200/95">
              {synthesis.summaryNote[lang]}
            </p>

            {/* Exactly 2 Sharp Self-Inquiry Questions */}
            {twoInquiryQuestions.length > 0 && (
              <div className="space-y-2.5 border-t border-white/[0.08] pt-3.5">
                <p className="flex items-center gap-1.5 text-[11.5px] font-semibold tracking-wide text-sky-200">
                  <MessageSquareQuote
                    className="h-3.5 w-3.5 shrink-0 text-sky-300"
                    strokeWidth={1.8}
                  />
                  <span>{UI_COPY.today.selfInquirySubLabel[lang]}</span>
                </p>
                <ol className="space-y-2.5">
                  {twoInquiryQuestions.map((q, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 rounded-xl border border-sky-400/15 bg-sky-400/[0.045] p-3"
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-sky-300/35 bg-sky-400/10 text-[10px] font-semibold text-sky-200 tabular-nums">
                        {idx + 1}
                      </span>
                      <p className="font-editorial text-[14px] italic leading-relaxed text-[#F8FAFC]/95">
                        “{q[lang]}”
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </section>

          {/* Standard Psychology & Store-Safe Disclaimer */}
          <p className="rounded-2xl border border-white/10 bg-[#070B14]/65 px-4 py-3 text-[11px] italic leading-relaxed text-slate-300 backdrop-blur-md">
            {synthesis.disclaimer[lang]}
          </p>

          <div className="h-1" />
        </div>

        {/* Sticky Footer Action Bar */}
        <div className="relative z-10 shrink-0 border-t border-white/10 bg-[#070B14]/60 px-5 py-3 pb-safe backdrop-blur-md">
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
