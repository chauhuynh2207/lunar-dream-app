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
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dream-detail-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="max-h-[88svh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-slate-800/90 bg-[#151F35] shadow-2xl sm:rounded-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-800/80 bg-[#151F35]/95 px-6 py-4 backdrop-blur-md">
          <div className="min-w-0">
            <p className="truncate text-xs text-slate-400">
              {formatSolarHeaderDate(y, m, d, lang)}
            </p>
            <div className="mt-0.5 flex items-center gap-2 text-xs text-[#FDE68A]/90">
              <span>
                {formatLunarShort(
                  entry.lunarSnapshot.lunarDay,
                  entry.lunarSnapshot.lunarMonth,
                  entry.lunarSnapshot.isLeapMonth,
                  lang
                )}
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>{entry.lunarSnapshot.canChiDay[lang]}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label={UI_COPY.today.closeBtn[lang]}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-slate-800 hover:text-[#F8FAFC] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          {/* Moon snapshot row */}
          <div className="flex items-center gap-4 border-b border-slate-800/70 pb-5">
            <MoonPhaseIcon phaseIndex={entry.lunarSnapshot.moonPhaseIndex} size={46} className="shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-[#F8FAFC]">
                {entry.lunarSnapshot.moonPhaseName[lang]}
              </p>
              <p className="mt-0.5 text-xs text-slate-400 tabular-nums">
                {UI_COPY.today.illuminationLabel[lang]} {entry.lunarSnapshot.illumination}%
                <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>
                {entry.lunarSnapshot.solarTerm[lang]}
                <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>
                {entry.lunarSnapshot.canChiYear[lang]}
              </p>
            </div>
          </div>

          {/* Title & body */}
          <div>
            <h2
              id="dream-detail-title"
              className="font-editorial text-2xl font-medium leading-snug text-[#F8FAFC]"
              style={{textWrap: 'balance'}}
            >
              {entry.title}
            </h2>
            <p className="mt-4 whitespace-pre-wrap text-[15px] leading-[1.72] text-slate-200">
              {entry.content}
            </p>
          </div>

          {/* Mood */}
          <div className="flex items-center gap-2.5 text-sm text-slate-300">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-800">
              <MoodGlyph value={entry.mood} size={20} />
            </span>
            <span>{moodObj[lang]}</span>
          </div>

          {/* Linked symbols */}
          {matchedSymbols.length > 0 && (
            <div className="border-t border-slate-800/70 pt-5">
              <p className="mb-2.5 text-xs font-medium text-slate-400">
                {UI_COPY.today.symbolsLabel[lang]}
              </p>
              <div className="flex flex-wrap gap-2">
                {matchedSymbols.map((sym) => (
                  <button
                    key={sym.id}
                    type="button"
                    onClick={() => {
                      handleClose();
                      onOpenSymbol(sym.id);
                    }}
                    className="min-h-[36px] rounded-lg border border-slate-700/80 bg-[#0F172A]/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#FBBF24]/50 hover:text-[#FDE68A] cursor-pointer"
                  >
                    {sym.name[lang]}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/70 pt-5">
            {!confirmingDelete ? (
              <>
                <button
                  type="button"
                  onClick={() => setConfirmingDelete(true)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-rose-500/25 px-4 py-2 text-sm font-medium text-rose-300 transition-colors hover:bg-rose-500/10 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  <span>{UI_COPY.today.deleteBtn[lang]}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleClose();
                    onEdit(entry);
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FBBF24] px-5 py-2 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#FDE68A] cursor-pointer"
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                  <span>{UI_COPY.today.editBtn[lang]}</span>
                </button>
              </>
            ) : (
              <div className="flex w-full items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setConfirmingDelete(false)}
                  className="min-h-[44px] rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800 cursor-pointer"
                >
                  {UI_COPY.today.cancelBtn[lang]}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onDelete(entry.id);
                    handleClose();
                  }}
                  className="min-h-[44px] rounded-xl bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-rose-400 cursor-pointer"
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
