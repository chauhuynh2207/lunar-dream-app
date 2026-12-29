import React, {useEffect, useState} from 'react';
import {Sparkles, X} from 'lucide-react';
import {DREAM_SYMBOLS} from '../data/symbols';
import {MOODS, UI_COPY} from '../lib/i18n';
import {getLunarDateInfoFromIso, parseSolarIso} from '../lib/lunar';
import {analyzeDream} from '../lib/reflection';
import type {DreamEntry, Lang} from '../types';
import {MoodGlyph} from './LunarIcons';
import {MilkyWaySanctuarySvg} from './IllustratedBackgrounds';

interface DreamEntrySheetProps {
  open: boolean;
  lang: Lang;
  activeDateIso: string;
  editingEntry: DreamEntry | null;
  seedSymbolIds?: string[];
  onClose: () => void;
  onReflect: (draft: DreamEntry, isEdit: boolean) => void;
}

export const DreamEntrySheet: React.FC<DreamEntrySheetProps> = ({
  open,
  lang,
  activeDateIso,
  editingEntry,
  seedSymbolIds = [],
  onClose,
  onReflect,
}) => {
  const [content, setContent] = useState('');
  const [mood, setMood] = useState<1 | 2 | 3 | 4 | 5>(3);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    if (editingEntry) {
      setContent(editingEntry.content);
      setMood(editingEntry.mood);
    } else if (seedSymbolIds.length > 0) {
      const sym = DREAM_SYMBOLS.find((s) => s.id === seedSymbolIds[0]);
      if (sym) {
        const label = sym.name[lang].split('/')[0].trim();
        setContent(
          lang === 'vi' ? `Tôi mơ thấy ${label.toLowerCase()}… ` : `I dreamed about ${label.toLowerCase()}… `
        );
      } else {
        setContent('');
      }
      setMood(3);
    } else {
      setContent('');
      setMood(3);
    }
    setErrorMsg(null);
  }, [open, editingEntry, seedSymbolIds, lang]);

  if (!open) return null;

  const entryDateIso = editingEntry?.solarIso ?? activeDateIso;
  const [y, m, d] = parseSolarIso(entryDateIso);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanContent = content.trim();
    if (!cleanContent) {
      setErrorMsg(UI_COPY.today.validationError[lang]);
      return;
    }

    const nowIso = new Date().toISOString();
    const entryLunar = getLunarDateInfoFromIso(entryDateIso);

    const synthesis = analyzeDream({
      title: '',
      content: cleanContent,
      mood,
      manualSymbolIds: [],
      moonPhaseIndex: entryLunar.moonPhase.index,
      moonPhaseName: entryLunar.moonPhase.name,
      solarTerm: entryLunar.solarTerm.name,
    });

    const draft: DreamEntry = {
      id: editingEntry?.id ?? `dream-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      solarIso: entryDateIso,
      createdAt: editingEntry?.createdAt ?? nowIso,
      updatedAt: editingEntry ? nowIso : undefined,
      title: editingEntry?.title ?? '',
      content: cleanContent,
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

    onReflect(draft, Boolean(editingEntry));
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-[#04060E]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="entry-sheet-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <MilkyWaySanctuarySvg className="fixed inset-0 z-0 h-full w-full" />
      <div className="animate-sheet-up relative z-10 flex max-h-[90dvh] w-full max-w-md flex-col overflow-hidden rounded-t-[28px] border-t border-white/15 bg-transparent shadow-[0_-24px_70px_rgba(0,0,0,0.65)]">
        <div className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-white/25" aria-hidden="true" />

        <div className="flex shrink-0 items-center justify-between border-b border-white/10 bg-[#070B14]/55 px-5 py-3.5 backdrop-blur-md">
          <div>
            <h2 id="entry-sheet-title" className="font-editorial text-xl font-medium text-[#F8FAFC]">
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

        <form onSubmit={handleSubmit} className="calm-scroll flex-1 overflow-y-auto px-5 py-5 space-y-5">
          {/* Single spacious dream story box */}
          <div>
            <label htmlFor="dream-narrative-input" className="sr-only">
              {UI_COPY.today.quickEntryTitle[lang]}
            </label>
            <textarea
              id="dream-narrative-input"
              rows={7}
              autoFocus
              value={content}
              onChange={(e) => {
                setContent(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder={UI_COPY.today.contentPlaceholder[lang]}
              className="min-h-[190px] w-full resize-none rounded-2xl border border-white/15 bg-[#070B14]/70 px-4 py-3.5 text-[15px] leading-[1.7] text-[#F8FAFC] placeholder:text-slate-400 backdrop-blur-md transition-colors focus:border-[#EAB308]/70 focus:outline-none"
            />
          </div>

          {/* Quick Waking Mood Selector (1–5) */}
          <div>
            <p className="mb-2.5 text-xs font-medium text-slate-300">
              {UI_COPY.today.moodLabel[lang]}
            </p>
            <div
              className="grid grid-cols-5 gap-1.5"
              role="radiogroup"
              aria-label={UI_COPY.today.moodLabel[lang]}
            >
              {MOODS.map((item) => {
                const active = mood === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setMood(item.value)}
                    className={`flex min-h-[58px] flex-col items-center justify-center gap-1 rounded-2xl border px-1 py-1.5 text-[10px] font-medium transition-all cursor-pointer ${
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

          {errorMsg && (
            <p role="alert" className="text-xs font-medium text-rose-300">
              {errorMsg}
            </p>
          )}

          {/* Single Primary CTA */}
          <div className="pt-1 pb-safe">
            <button
              type="submit"
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#EAB308] px-5 py-3 text-[15px] font-semibold text-[#090D16] shadow-[0_8px_28px_rgba(234,179,8,0.25)] transition-all hover:bg-[#FDE68A] active:scale-[0.99] cursor-pointer"
            >
              <Sparkles className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>{UI_COPY.today.reflectBtn[lang]}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
