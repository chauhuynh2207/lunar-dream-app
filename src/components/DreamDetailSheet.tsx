import React, {useState} from 'react';
import {Pencil, Trash2, X} from 'lucide-react';
import {DREAM_SYMBOLS} from '../data/symbols';
import {MOODS, UI_COPY, formatSolarHeaderDate} from '../lib/i18n';
import {formatLunarShort, parseSolarIso} from '../lib/lunar';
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

  if (!entry) return null;

  const [y, m, d] = parseSolarIso(entry.solarIso);
  const moodObj = MOODS.find((item) => item.value === entry.mood) ?? MOODS[2];
  const matchedSymbols = entry.symbolIds
    .map((id) => DREAM_SYMBOLS.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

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
      <div className="animate-sheet-up flex max-h-[88dvh] w-full max-w-md flex-col rounded-t-[28px] border border-white/10 bg-[#0F1420]/95 shadow-[0_-20px_60px_rgba(0,0,0,0.65)] backdrop-blur-xl">
        <div className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-white/15" aria-hidden="true" />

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

        <div className="calm-scroll flex-1 overflow-y-auto px-5 py-5 space-y-5 pb-safe">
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

          <div>
            <h2
              id="dream-detail-title"
              className="font-editorial text-2xl font-medium leading-snug text-[#F8FAFC]"
              style={{textWrap: 'balance'}}
            >
              {entry.title}
            </h2>
            <p className="mt-3 whitespace-pre-wrap text-[14px] leading-[1.72] text-slate-200">
              {entry.content}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-300">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.06]">
              <MoodGlyph value={entry.mood} size={17} />
            </span>
            <span>{moodObj[lang]}</span>
          </div>

          {matchedSymbols.length > 0 && (
            <div className="border-t border-white/[0.08] pt-4">
              <p className="mb-2 text-[11px] font-medium text-slate-400">
                {UI_COPY.today.symbolsLabel[lang]}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {matchedSymbols.map((sym) => (
                  <button
                    key={sym.id}
                    type="button"
                    onClick={() => {
                      handleClose();
                      onOpenSymbol(sym.id);
                    }}
                    className="min-h-[34px] rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-[#FDE68A] transition-colors hover:border-[#EAB308]/50 cursor-pointer"
                  >
                    {sym.name[lang]}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between gap-2.5 border-t border-white/[0.08] pt-4">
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
