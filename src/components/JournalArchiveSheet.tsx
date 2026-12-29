import React, {useRef} from 'react';
import {ChevronRight, Download, FileCode2, Upload, X} from 'lucide-react';
import {MOODS, UI_COPY} from '../lib/i18n';
import {formatLunarShort, parseSolarIso} from '../lib/lunar';
import type {DreamEntry, Lang} from '../types';
import {MoonPhaseIcon} from './LunarIcons';

interface JournalArchiveSheetProps {
  open: boolean;
  lang: Lang;
  entries: DreamEntry[];
  onClose: () => void;
  onSelectEntry: (entry: DreamEntry) => void;
  onExportJson: () => void;
  onImportJson: (text: string) => void;
}

export const JournalArchiveSheet: React.FC<JournalArchiveSheetProps> = ({
  open,
  lang,
  entries,
  onClose,
  onSelectEntry,
  onExportJson,
  onImportJson,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!open) return null;

  const sorted = [...entries].sort((a, b) => {
    if (a.solarIso !== b.solarIso) return b.solarIso.localeCompare(a.solarIso);
    return b.createdAt.localeCompare(a.createdAt);
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onImportJson(reader.result);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="archive-sheet-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-sheet-up flex max-h-[86dvh] w-full max-w-md flex-col rounded-t-[28px] border border-white/10 bg-[#0F1420]/95 shadow-[0_-20px_60px_rgba(0,0,0,0.65)] backdrop-blur-xl">
        <div className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-white/15" aria-hidden="true" />

        <div className="flex shrink-0 items-center justify-between border-b border-white/[0.08] px-5 py-3.5">
          <div>
            <h2 id="archive-sheet-title" className="font-editorial text-lg font-medium text-[#F8FAFC]">
              {UI_COPY.today.recentTitle[lang]}
            </h2>
            <p className="text-[11px] text-slate-400 tabular-nums">
              {entries.length}{' '}
              {entries.length === 1
                ? UI_COPY.today.entrySingle[lang]
                : UI_COPY.today.entriesCount[lang]}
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

        {/* Backup Controls */}
        <div className="flex shrink-0 flex-wrap gap-2 border-b border-white/[0.07] px-5 py-3">
          <button
            type="button"
            onClick={onExportJson}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-slate-200 transition-colors hover:border-[#EAB308]/40 hover:text-[#FDE68A] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>{UI_COPY.today.exportJsonBtn[lang]}</span>
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-slate-200 transition-colors hover:border-[#EAB308]/40 hover:text-[#FDE68A] cursor-pointer"
          >
            <Upload className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>{UI_COPY.today.importJsonBtn[lang]}</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="hidden"
          />
          <a
            href={`${import.meta.env.BASE_URL}lunar-dream-journal.html`}
            download="lunar-dream-journal.html"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#EAB308]/30 bg-[#EAB308]/10 px-3 py-1.5 text-[11px] font-medium text-[#FDE68A] transition-colors hover:bg-[#EAB308]/20 cursor-pointer"
          >
            <FileCode2 className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>{UI_COPY.today.downloadHtmlBtn[lang]}</span>
          </a>
        </div>

        {/* Entries list */}
        <div className="calm-scroll flex-1 overflow-y-auto px-5 py-2 pb-safe">
          {sorted.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-editorial text-base text-slate-200">{UI_COPY.today.emptyTitle[lang]}</p>
              <p className="mx-auto mt-1.5 max-w-[240px] text-xs leading-relaxed text-slate-400">
                {UI_COPY.today.emptyDesc[lang]}
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-white/[0.07]">
              {sorted.map((entry) => {
                const [ey, em, ed] = parseSolarIso(entry.solarIso);
                const moodLabel = MOODS.find((m) => m.value === entry.mood)?.[lang] ?? '';
                return (
                  <li key={entry.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectEntry(entry);
                      }}
                      className="flex w-full items-center gap-3 py-3.5 text-left transition-colors hover:opacity-90 cursor-pointer"
                    >
                      <MoonPhaseIcon phaseIndex={entry.lunarSnapshot.moonPhaseIndex} size={36} className="shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-editorial text-[15px] font-medium text-[#F8FAFC]">
                          {entry.title}
                        </p>
                        <p className="mt-0.5 truncate text-[11px] text-slate-400 tabular-nums">
                          {ed}/{em}/{ey} ·{' '}
                          {formatLunarShort(
                            entry.lunarSnapshot.lunarDay,
                            entry.lunarSnapshot.lunarMonth,
                            entry.lunarSnapshot.isLeapMonth,
                            lang
                          )}{' '}
                          · {moodLabel}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 shrink-0 text-slate-500" strokeWidth={1.6} />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
