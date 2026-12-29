import React, {useMemo, useState} from 'react';
import {ChevronLeft, ChevronRight, PenLine} from 'lucide-react';
import {MOODS, UI_COPY, formatMonthTitle, formatSolarHeaderDate} from '../lib/i18n';
import {
  formatLunarShort,
  getLunarDateInfo,
  getLunarDateInfoFromIso,
  getTodayIso,
  parseSolarIso,
  toSolarIso,
} from '../lib/lunar';
import type {DreamEntry, Lang, LunarDateInfo} from '../types';
import {MoonPhaseIcon} from './LunarIcons';

interface CalendarViewProps {
  lang: Lang;
  entries: DreamEntry[];
  onSelectEntry: (entry: DreamEntry) => void;
  onWriteForDate: (iso: string) => void;
}

interface CalendarCell {
  iso: string;
  day: number;
  month: number;
  year: number;
  inCurrentMonth: boolean;
  lunar: LunarDateInfo;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  lang,
  entries,
  onSelectEntry,
  onWriteForDate,
}) => {
  const todayIso = getTodayIso();
  const [ty, tm] = parseSolarIso(todayIso);

  const [viewYear, setViewYear] = useState(ty);
  const [viewMonth, setViewMonth] = useState(tm);
  const [selectedIso, setSelectedIso] = useState(todayIso);

  // Count dreams by solar ISO date
  const dreamsByIso = useMemo(() => {
    const map = new Map<string, DreamEntry[]>();
    for (const entry of entries) {
      const list = map.get(entry.solarIso) ?? [];
      list.push(entry);
      map.set(entry.solarIso, list);
    }
    return map;
  }, [entries]);

  // Build Monday-first 6x7 (or 5x7) calendar grid
  const cells = useMemo<CalendarCell[]>(() => {
    const firstDay = new Date(viewYear, viewMonth - 1, 1);
    const startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0
    const daysInMonth = new Date(viewYear, viewMonth, 0).getDate();
    const totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;

    const list: CalendarCell[] = [];
    for (let i = 0; i < totalCells; i++) {
      const dt = new Date(viewYear, viewMonth - 1, 1 - startOffset + i);
      const y = dt.getFullYear();
      const m = dt.getMonth() + 1;
      const d = dt.getDate();
      list.push({
        iso: toSolarIso(y, m, d),
        day: d,
        month: m,
        year: y,
        inCurrentMonth: m === viewMonth && y === viewYear,
        lunar: getLunarDateInfo(d, m, y),
      });
    }
    return list;
  }, [viewYear, viewMonth]);

  const monthDreamCount = useMemo(() => {
    const prefix = `${String(viewYear).padStart(4, '0')}-${String(viewMonth).padStart(2, '0')}-`;
    return entries.filter((e) => e.solarIso.startsWith(prefix)).length;
  }, [entries, viewYear, viewMonth]);

  const selectedLunar = useMemo(() => getLunarDateInfoFromIso(selectedIso), [selectedIso]);
  const [sy, sm, sd] = parseSolarIso(selectedIso);
  const selectedDayDreams = dreamsByIso.get(selectedIso) ?? [];

  const goPrevMonth = () => {
    if (viewMonth === 1) {
      setViewYear((y) => y - 1);
      setViewMonth(12);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 12) {
      setViewYear((y) => y + 1);
      setViewMonth(1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const jumpToToday = () => {
    setViewYear(ty);
    setViewMonth(tm);
    setSelectedIso(todayIso);
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
      {/* Month Calendar Grid */}
      <section className="rounded-3xl border border-slate-800/90 bg-[#151F35] p-5 sm:p-6 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-editorial text-2xl font-medium tracking-tight text-[#F8FAFC] tabular-nums">
              {formatMonthTitle(viewYear, viewMonth, lang)}
            </h1>
            <p className="mt-0.5 text-xs text-slate-400 tabular-nums">
              {monthDreamCount} {UI_COPY.calendar.monthEntriesSuffix[lang]}
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={jumpToToday}
              className="min-h-[40px] rounded-xl border border-slate-700/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#FBBF24]/50 hover:text-[#FDE68A] cursor-pointer whitespace-nowrap"
            >
              {UI_COPY.calendar.todayBtn[lang]}
            </button>
            <button
              type="button"
              onClick={goPrevMonth}
              aria-label={UI_COPY.calendar.prevMonth[lang]}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNextMonth}
              aria-label={UI_COPY.calendar.nextMonth[lang]}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Weekdays */}
        <div className="mt-5 grid grid-cols-7 gap-1 text-center text-[11px] font-medium text-slate-400">
          {UI_COPY.calendar.weekdays[lang].map((wd) => (
            <div key={wd} className="py-2">
              {wd}
            </div>
          ))}
        </div>

        {/* Day cells */}
        <div className="mt-1 grid grid-cols-7 gap-1.5">
          {cells.map((cell) => {
            const isToday = cell.iso === todayIso;
            const isSelected = cell.iso === selectedIso;
            const dreamCount = dreamsByIso.get(cell.iso)?.length ?? 0;
            const isMung1 = cell.lunar.lunarDay === 1;
            const isRam = cell.lunar.lunarDay === 15;
            const lunarLabel = isMung1
              ? `${cell.lunar.lunarDay}/${cell.lunar.lunarMonth}`
              : String(cell.lunar.lunarDay);

            return (
              <button
                key={cell.iso}
                type="button"
                onClick={() => {
                  setSelectedIso(cell.iso);
                  if (!cell.inCurrentMonth) {
                    setViewYear(cell.year);
                    setViewMonth(cell.month);
                  }
                }}
                className={`relative flex min-h-[58px] flex-col items-start justify-between rounded-xl border p-2 text-left transition-all cursor-pointer sm:min-h-[66px] sm:p-2.5 ${
                  isSelected
                    ? 'border-[#FBBF24] bg-[#FBBF24]/16 text-[#F8FAFC]'
                    : isToday
                    ? 'border-[#FBBF24]/45 bg-[#0F172A]/85 text-[#F8FAFC]'
                    : cell.inCurrentMonth
                    ? 'border-slate-800/80 bg-[#0F172A]/45 text-[#F8FAFC] hover:border-slate-600'
                    : 'border-transparent bg-transparent text-slate-500 hover:border-slate-800'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`text-sm font-semibold leading-none tabular-nums sm:text-[15px] ${
                      isToday && !isSelected ? 'text-[#FBBF24]' : ''
                    }`}
                  >
                    {cell.day}
                  </span>
                  {dreamCount > 0 && (
                    <span
                      className="h-2 w-2 rounded-full bg-[#FBBF24]"
                      aria-label={`${dreamCount} dream`}
                    />
                  )}
                </div>

                <span
                  className={`mt-1 self-end text-[10px] leading-none tabular-nums sm:text-[11px] ${
                    isMung1
                      ? 'font-semibold text-[#FBBF24]'
                      : isRam
                      ? 'font-medium text-[#FDE68A]/90'
                      : cell.inCurrentMonth
                      ? 'text-slate-400'
                      : 'text-slate-600'
                  }`}
                >
                  {lunarLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Quiet legend */}
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-800/80 pt-4 text-xs text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#FBBF24]" aria-hidden="true" />
            <span>{UI_COPY.calendar.legendDream[lang]}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="font-semibold text-[#FBBF24]">1/M</span>
            <span>{UI_COPY.calendar.legendLunarFirst[lang]}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="font-medium text-[#FDE68A]">15</span>
            <span>{UI_COPY.calendar.legendFullMoon[lang]}</span>
          </span>
        </div>
      </section>

      {/* Selected Day Lunar Details & Dreams */}
      <section className="space-y-6 rounded-3xl border border-slate-800/90 bg-[#151F35] p-6 lg:col-span-5">
        <div>
          <p className="text-xs text-slate-400">
            {formatSolarHeaderDate(sy, sm, sd, lang)}
          </p>
          <div className="mt-4 flex items-center gap-4">
            <MoonPhaseIcon phaseIndex={selectedLunar.moonPhase.index} size={58} className="shrink-0" />
            <div className="min-w-0">
              <h2 className="font-editorial text-xl font-medium text-[#F8FAFC] tabular-nums">
                {formatLunarShort(
                  selectedLunar.lunarDay,
                  selectedLunar.lunarMonth,
                  selectedLunar.isLeapMonth,
                  lang
                )}
              </h2>
              <p className="mt-0.5 text-sm text-[#FDE68A]">
                {selectedLunar.moonPhase.name[lang]}
              </p>
              <p className="mt-0.5 text-xs text-slate-400 tabular-nums">
                {UI_COPY.today.illuminationLabel[lang]} {selectedLunar.moonPhase.illumination}%
                <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>
                {selectedLunar.solarTerm.name[lang]}
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-800/80 pt-4 text-xs">
            <div>
              <p className="text-slate-400">{UI_COPY.today.yearLabel[lang]}</p>
              <p className="mt-0.5 font-medium text-[#F8FAFC]">{selectedLunar.canChiYear[lang]}</p>
            </div>
            <div>
              <p className="text-slate-400">{UI_COPY.today.monthLabel[lang]}</p>
              <p className="mt-0.5 font-medium text-[#F8FAFC]">{selectedLunar.canChiMonth[lang]}</p>
            </div>
            <div>
              <p className="text-slate-400">{UI_COPY.today.dayLabel[lang]}</p>
              <p className="mt-0.5 font-medium text-[#F8FAFC]">{selectedLunar.canChiDay[lang]}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800/80 pt-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-medium text-[#F8FAFC]">
              {UI_COPY.calendar.selectedDayDreams[lang]}
            </h3>
            <span className="text-xs text-slate-400 tabular-nums">
              {selectedDayDreams.length}
            </span>
          </div>

          {selectedDayDreams.length === 0 ? (
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              {UI_COPY.calendar.noDreamsDay[lang]}
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-slate-800/70">
              {selectedDayDreams.map((entry) => (
                <li key={entry.id}>
                  <button
                    type="button"
                    onClick={() => onSelectEntry(entry)}
                    className="flex w-full items-start justify-between gap-3 py-3 text-left transition-colors hover:text-[#FDE68A] cursor-pointer"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-editorial text-base font-medium text-[#F8FAFC]">
                        {entry.title}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-slate-400">
                        {entry.content}
                      </p>
                      <p className="mt-1 text-[11px] text-[#FDE68A]/80">
                        {MOODS.find((item) => item.value === entry.mood)?.[lang]}
                      </p>
                    </div>
                    <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}

          <button
            type="button"
            onClick={() => onWriteForDate(selectedIso)}
            className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#FBBF24] px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#FDE68A] cursor-pointer"
          >
            <PenLine className="h-4 w-4" aria-hidden="true" />
            <span>{UI_COPY.calendar.addDreamDayBtn[lang]}</span>
          </button>
        </div>
      </section>
    </div>
  );
};
