import React, {useMemo, useRef, useState} from 'react';
import {ChevronDown, ChevronRight, ChevronUp, Download, FileCode2, RotateCcw, Upload} from 'lucide-react';
import {DREAM_SYMBOLS} from '../data/symbols';
import {MOODS, UI_COPY, formatSolarHeaderDate} from '../lib/i18n';
import {formatLunarShort, getLunarDateInfoFromIso, getTodayIso, parseSolarIso} from '../lib/lunar';
import type {DreamEntry, Lang} from '../types';
import {MoodGlyph, MoonPhaseIcon} from './LunarIcons';

interface TodayViewProps {
  lang: Lang;
  entries: DreamEntry[];
  activeDateIso: string;
  editingEntry: DreamEntry | null;
  preselectedSymbolIds: string[];
  onClearPreselectedSymbols: () => void;
  onChangeActiveDate: (iso: string) => void;
  onSaveEntry: (entry: DreamEntry, isEdit: boolean) => void;
  onCancelEdit: () => void;
  onSelectEntry: (entry: DreamEntry) => void;
  onExportJson: () => void;
  onImportJson: (text: string) => void;
}

export const TodayView: React.FC<TodayViewProps> = ({
  lang,
  entries,
  activeDateIso,
  editingEntry,
  preselectedSymbolIds,
  onClearPreselectedSymbols,
  onChangeActiveDate,
  onSaveEntry,
  onCancelEdit,
  onSelectEntry,
  onExportJson,
  onImportJson,
}) => {
  const todayIso = getTodayIso();
  const lunar = useMemo(() => getLunarDateInfoFromIso(activeDateIso), [activeDateIso]);
  const [y, m, d] = parseSolarIso(activeDateIso);

  const [title, setTitle] = useState(editingEntry?.title ?? '');
  const [content, setContent] = useState(editingEntry?.content ?? '');
  const [mood, setMood] = useState<1 | 2 | 3 | 4 | 5>(editingEntry?.mood ?? 3);
  const [selectedSymbols, setSelectedSymbols] = useState<string[]>(
    editingEntry?.symbolIds ?? preselectedSymbolIds
  );
  const [showAllSymbols, setShowAllSymbols] = useState(preselectedSymbolIds.length > 0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Sync form when editingEntry or preselectedSymbolIds changes
  const editKey = editingEntry?.id ?? '';
  const lastEditKeyRef = useRef(editKey);
  if (lastEditKeyRef.current !== editKey) {
    lastEditKeyRef.current = editKey;
    setTitle(editingEntry?.title ?? '');
    setContent(editingEntry?.content ?? '');
    setMood(editingEntry?.mood ?? 3);
    setSelectedSymbols(editingEntry?.symbolIds ?? []);
    setShowAllSymbols(Boolean(editingEntry && editingEntry.symbolIds.length > 0));
    setErrorMsg(null);
  }

  const preselectSig = preselectedSymbolIds.join(',');
  const lastPreselectRef = useRef('');
  if (preselectSig && preselectSig !== lastPreselectRef.current && !editingEntry) {
    lastPreselectRef.current = preselectSig;
    setSelectedSymbols((prev) => Array.from(new Set([...prev, ...preselectedSymbolIds])));
    setShowAllSymbols(true);
    onClearPreselectedSymbols();
  }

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
    setErrorMsg(null);

    const fallbackTitle = cleanContent.slice(0, 48) + (cleanContent.length > 48 ? '…' : '');
    const nowIso = new Date().toISOString();
    const entryDateIso = editingEntry?.solarIso ?? activeDateIso;
    const entryLunar = getLunarDateInfoFromIso(entryDateIso);

    const saved: DreamEntry = {
      id: editingEntry?.id ?? `dream-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      solarIso: entryDateIso,
      createdAt: editingEntry?.createdAt ?? nowIso,
      updatedAt: editingEntry ? nowIso : undefined,
      title: cleanTitle || fallbackTitle,
      content: cleanContent || cleanTitle,
      mood,
      symbolIds: selectedSymbols,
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

    onSaveEntry(saved, Boolean(editingEntry));
    setTitle('');
    setContent('');
    setMood(3);
    setSelectedSymbols([]);
    setShowAllSymbols(false);
    lastPreselectRef.current = '';
  };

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

  const sortedEntries = useMemo(
    () =>
      [...entries].sort((a, b) => {
        if (a.solarIso !== b.solarIso) return b.solarIso.localeCompare(a.solarIso);
        return b.createdAt.localeCompare(a.createdAt);
      }),
    [entries]
  );

  const isViewingPastOrFuture = activeDateIso !== todayIso;
  const displayedSymbols = showAllSymbols ? DREAM_SYMBOLS : DREAM_SYMBOLS.slice(0, 8);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
      {/* Left column: Lunar Hero + Quick Dream Entry */}
      <div className="space-y-6 lg:col-span-7">
        {/* Lunar & Moon Phase Card */}
        <section
          aria-label={UI_COPY.today.lunarLabel[lang]}
          className="rounded-3xl border border-slate-800/90 bg-[#151F35] p-6 sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            <span>{formatSolarHeaderDate(y, m, d, lang)}</span>
            {isViewingPastOrFuture && (
              <button
                type="button"
                onClick={() => onChangeActiveDate(todayIso)}
                className="inline-flex items-center gap-1 font-medium text-[#FBBF24] transition-colors hover:text-[#FDE68A] cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>{UI_COPY.today.resetToToday[lang]}</span>
              </button>
            )}
          </div>

          <div className="mt-5 flex items-center gap-5 sm:gap-6">
            <MoonPhaseIcon phaseIndex={lunar.moonPhase.index} size={78} className="shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-[#FBBF24]">
                {lunar.moonPhase.name[lang]}
              </p>
              <h1
                className="mt-1 font-editorial text-2xl font-medium tracking-tight text-[#F8FAFC] sm:text-3xl tabular-nums"
                style={{textWrap: 'balance'}}
              >
                {lang === 'vi'
                  ? `Mùng ${lunar.lunarDay}`.replace('Mùng 11', '11').replace('Mùng 12', '12').replace('Mùng 13', '13').replace('Mùng 14', '14').replace('Mùng 15', '15').replace('Mùng 16', '16').replace('Mùng 17', '17').replace('Mùng 18', '18').replace('Mùng 19', '19').replace('Mùng 20', '20').replace('Mùng 21', '21').replace('Mùng 22', '22').replace('Mùng 23', '23').replace('Mùng 24', '24').replace('Mùng 25', '25').replace('Mùng 26', '26').replace('Mùng 27', '27').replace('Mùng 28', '28').replace('Mùng 29', '29').replace('Mùng 30', '30') +
                    ` tháng ${lunar.lunarMonth}${lunar.isLeapMonth ? ' nhuận' : ''}`
                  : `Lunar Day ${lunar.lunarDay}, Month ${lunar.lunarMonth}${lunar.isLeapMonth ? ' (Leap)' : ''}`}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {lunar.moonPhase.guidance[lang]}
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-slate-800/80 pt-5 sm:grid-cols-4">
            <div>
              <p className="text-[11px] text-slate-400">{UI_COPY.today.yearLabel[lang]}</p>
              <p className="mt-0.5 text-sm font-medium text-[#F8FAFC]">{lunar.canChiYear[lang]}</p>
            </div>
            <div>
              <p className="text-[11px] text-slate-400">{UI_COPY.today.dayLabel[lang]}</p>
              <p className="mt-0.5 text-sm font-medium text-[#F8FAFC]">{lunar.canChiDay[lang]}</p>
            </div>
            <div>
              <p className="text-[11px] text-slate-400">{UI_COPY.today.solarTermLabel[lang]}</p>
              <p className="mt-0.5 text-sm font-medium text-[#F8FAFC]">{lunar.solarTerm.name[lang]}</p>
            </div>
            <div>
              <p className="text-[11px] text-slate-400">{UI_COPY.today.illuminationLabel[lang]}</p>
              <p className="mt-0.5 text-sm font-medium text-[#FDE68A] tabular-nums">
                {lunar.moonPhase.illumination}%
                <span className="ml-1.5 text-xs font-normal text-slate-400">
                  ({lunar.moonPhase.age.toFixed(1)} {UI_COPY.today.daysUnit[lang]})
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* Quick Dream Journal Entry Form */}
        <section
          aria-labelledby="quick-entry-heading"
          className="rounded-3xl border border-slate-800/90 bg-[#151F35] p-6 sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="quick-entry-heading" className="font-editorial text-xl font-medium text-[#F8FAFC]">
              {editingEntry ? UI_COPY.today.updateBtn[lang] : UI_COPY.today.quickEntryTitle[lang]}
            </h2>
            <span className="text-xs text-slate-400 tabular-nums">
              {UI_COPY.today.editingDatePrefix[lang]}: {d}/{m}/{y}
            </span>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-5">
            <div>
              <label htmlFor="dream-title" className="sr-only">
                {UI_COPY.today.titlePlaceholder[lang]}
              </label>
              <input
                id="dream-title"
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder={UI_COPY.today.titlePlaceholder[lang]}
                className="min-h-[46px] w-full rounded-xl border border-slate-700/80 bg-[#0F172A]/85 px-4 py-2.5 text-[15px] text-[#F8FAFC] placeholder:text-slate-500 transition-colors focus:border-[#FBBF24]/70 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="dream-content" className="sr-only">
                {UI_COPY.today.contentPlaceholder[lang]}
              </label>
              <textarea
                id="dream-content"
                rows={4}
                value={content}
                onChange={(e) => {
                  setContent(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder={UI_COPY.today.contentPlaceholder[lang]}
                className="w-full resize-y rounded-xl border border-slate-700/80 bg-[#0F172A]/85 px-4 py-3 text-[15px] leading-relaxed text-[#F8FAFC] placeholder:text-slate-500 transition-colors focus:border-[#FBBF24]/70 focus:outline-none"
              />
            </div>

            {/* Mood selector 1–5 */}
            <div>
              <p className="mb-2.5 text-xs font-medium text-slate-300">
                {UI_COPY.today.moodLabel[lang]}
              </p>
              <div className="grid grid-cols-5 gap-2" role="radiogroup" aria-label={UI_COPY.today.moodLabel[lang]}>
                {MOODS.map((item) => {
                  const active = mood === item.value;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setMood(item.value)}
                      className={`flex min-h-[60px] flex-col items-center justify-center gap-1 rounded-xl border px-1.5 py-2 text-[11px] font-medium transition-all cursor-pointer ${
                        active
                          ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0F172A]'
                          : 'border-slate-700/80 bg-[#0F172A]/60 text-slate-300 hover:border-slate-600 hover:text-[#F8FAFC]'
                      }`}
                    >
                      <MoodGlyph value={item.value} active={active} size={21} />
                      <span className="truncate max-w-full">{item[lang]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Symbol tag selector */}
            <div>
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-slate-300">
                  {UI_COPY.today.symbolsLabel[lang]}
                  {selectedSymbols.length > 0 && (
                    <span className="ml-1.5 text-[#FBBF24] tabular-nums">({selectedSymbols.length})</span>
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => setShowAllSymbols((v) => !v)}
                  className="inline-flex min-h-[32px] items-center gap-1 text-xs font-medium text-[#FDE68A] transition-colors hover:text-[#FBBF24] cursor-pointer"
                >
                  <span>
                    {showAllSymbols
                      ? UI_COPY.today.symbolsToggleHide[lang]
                      : UI_COPY.today.symbolsToggleShow[lang]}
                  </span>
                  {showAllSymbols ? (
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {displayedSymbols.map((sym) => {
                  const selected = selectedSymbols.includes(sym.id);
                  return (
                    <button
                      key={sym.id}
                      type="button"
                      onClick={() => toggleSymbol(sym.id)}
                      aria-pressed={selected}
                      className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        selected
                          ? 'border-[#FBBF24] bg-[#FBBF24]/18 text-[#FDE68A]'
                          : 'border-slate-700/80 bg-[#0F172A]/60 text-slate-300 hover:border-slate-600 hover:text-[#F8FAFC]'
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

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="min-h-[46px] flex-1 rounded-xl bg-[#FBBF24] px-6 py-2.5 text-sm font-semibold text-[#0F172A] transition-all hover:bg-[#FDE68A] active:scale-[0.99] cursor-pointer sm:flex-none"
              >
                {editingEntry ? UI_COPY.today.updateBtn[lang] : UI_COPY.today.saveBtn[lang]}
              </button>
              {editingEntry && (
                <button
                  type="button"
                  onClick={() => {
                    onCancelEdit();
                    setTitle('');
                    setContent('');
                    setMood(3);
                    setSelectedSymbols([]);
                  }}
                  className="min-h-[46px] rounded-xl border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800 cursor-pointer"
                >
                  {UI_COPY.today.cancelEditBtn[lang]}
                </button>
              )}
            </div>
          </form>
        </section>
      </div>

      {/* Right column: Saved Dreams List & Backup Tools */}
      <div className="space-y-6 lg:col-span-5">
        <section
          aria-labelledby="saved-dreams-heading"
          className="rounded-3xl border border-slate-800/90 bg-[#151F35] p-6"
        >
          <div className="flex items-baseline justify-between gap-2 border-b border-slate-800/80 pb-4">
            <h2 id="saved-dreams-heading" className="font-editorial text-xl font-medium text-[#F8FAFC]">
              {UI_COPY.today.recentTitle[lang]}
            </h2>
            <span className="text-xs text-slate-400 tabular-nums">
              {entries.length}{' '}
              {entries.length === 1
                ? UI_COPY.today.entrySingle[lang]
                : UI_COPY.today.entriesCount[lang]}
            </span>
          </div>

          {sortedEntries.length === 0 ? (
            <div className="py-10 text-center">
              <MoonPhaseIcon phaseIndex={lunar.moonPhase.index} size={44} className="mx-auto opacity-65" />
              <p className="mt-4 text-sm font-medium text-slate-200">
                {UI_COPY.today.emptyTitle[lang]}
              </p>
              <p className="mx-auto mt-1.5 max-w-xs text-xs leading-relaxed text-slate-400">
                {UI_COPY.today.emptyDesc[lang]}
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-800/75">
              {sortedEntries.map((entry) => {
                const [ey, em, ed] = parseSolarIso(entry.solarIso);
                const moodLabel = MOODS.find((item) => item.value === entry.mood)?.[lang] ?? '';
                const symNames = entry.symbolIds
                  .map((id) => DREAM_SYMBOLS.find((s) => s.id === id)?.name[lang])
                  .filter(Boolean)
                  .slice(0, 3);

                return (
                  <li key={entry.id}>
                    <button
                      type="button"
                      onClick={() => onSelectEntry(entry)}
                      className="group flex w-full items-start gap-3.5 py-4 text-left transition-colors hover:bg-slate-800/25 -mx-2 px-2 rounded-xl cursor-pointer"
                    >
                      <MoonPhaseIcon
                        phaseIndex={entry.lunarSnapshot.moonPhaseIndex}
                        size={36}
                        className="mt-0.5 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="truncate font-editorial text-base font-medium text-[#F8FAFC] group-hover:text-[#FDE68A] transition-colors">
                            {entry.title}
                          </h3>
                          <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-[#FBBF24]" aria-hidden="true" />
                        </div>
                        <p className="mt-0.5 text-xs text-slate-400 tabular-nums">
                          {ed}/{em}/{ey}
                          <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>
                          {formatLunarShort(
                            entry.lunarSnapshot.lunarDay,
                            entry.lunarSnapshot.lunarMonth,
                            entry.lunarSnapshot.isLeapMonth,
                            lang
                          )}
                          <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>
                          {moodLabel}
                        </p>
                        <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-slate-300">
                          {entry.content}
                        </p>
                        {symNames.length > 0 && (
                          <p className="mt-2 truncate text-xs text-[#FDE68A]/80">
                            {symNames.join(' · ')}
                            {entry.symbolIds.length > 3 ? ` · +${entry.symbolIds.length - 3}` : ''}
                          </p>
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Backup & Standalone Single-File HTML Export */}
        <section className="rounded-3xl border border-slate-800/90 bg-[#151F35] p-6">
          <h3 className="text-sm font-medium text-[#F8FAFC]">
            {UI_COPY.today.backupHeading[lang]}
          </h3>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onExportJson}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-700/90 bg-[#0F172A]/75 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[#FBBF24]/50 hover:text-[#FDE68A] cursor-pointer whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{UI_COPY.today.exportJsonBtn[lang]}</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-700/90 bg-[#0F172A]/75 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[#FBBF24]/50 hover:text-[#FDE68A] cursor-pointer whitespace-nowrap"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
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
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#FBBF24]/30 bg-[#FBBF24]/10 px-3.5 py-2 text-xs font-medium text-[#FDE68A] transition-colors hover:bg-[#FBBF24]/20 cursor-pointer whitespace-nowrap"
            >
              <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{UI_COPY.today.downloadHtmlBtn[lang]}</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};
