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

  const dreamsByIso = useMemo(() => {
    const map = new Map<string, DreamEntry[]>();
    for (const entry of entries) {
      const list = map.get(entry.solarIso) ?? [];
      list.push(entry);
      map.set(entry.solarIso, list);
    }
    return map;
  }, [entries]);

  const cells = useMemo<CalendarCell[]>(() => {
    const firstDay = new Date(viewYear, viewMonth - 1, 1);
    const startOffset = (firstDay.getDay() + 6) % 7;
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
    <div className="space-y-3.5 bg-transparent px-4 py-3 pb-5">
      {/* 7-Column Glass Calendar Card */}
      <section className="rounded-[24px] border border-white/15 bg-[#070B14]/62 p-3.5 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
        <div className="flex items-center justify-between gap-2 px-1">
          <h1 className="font-editorial text-xl font-medium text-[#F8FAFC] tabular-nums">
            {formatMonthTitle(viewYear, viewMonth, lang)}
          </h1>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={jumpToToday}
              className="min-h-[32px] rounded-full border border-white/10 bg-white/[0.04] px-2.5 text-[11px] font-medium text-[#FDE68A] hover:bg-white/[0.08] cursor-pointer"
            >
              {UI_COPY.calendar.todayBtn[lang]}
            </button>
            <button
              type="button"
              onClick={goPrevMonth}
              aria-label={UI_COPY.calendar.prevMonth[lang]}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-200 hover:bg-white/[0.09] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={goNextMonth}
              aria-label={UI_COPY.calendar.nextMonth[lang]}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-200 hover:bg-white/[0.09] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* Weekdays */}
        <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[10px] font-medium text-slate-400">
          {UI_COPY.calendar.weekdays[lang].map((wd) => (
            <div key={wd} className="py-1">
              {wd}
            </div>
          ))}
        </div>

        {/* Day Grid */}
        <div className="mt-0.5 grid grid-cols-7 gap-1">
          {cells.map((cell) => {
            const isToday = cell.iso === todayIso;
            const isSelected = cell.iso === selectedIso;
            const hasDream = (dreamsByIso.get(cell.iso)?.length ?? 0) > 0;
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
                className={`flex min-h-[54px] flex-col items-center justify-start rounded-xl border pt-1.5 pb-1 transition-all cursor-pointer ${
                  isToday
                    ? 'border-[#EAB308]/75 bg-[#EAB308]/[0.12] shadow-[0_0_14px_rgba(234,179,8,0.22)] text-[#F8FAFC]'
                    : isSelected
                    ? 'border-white/30 bg-white/[0.1] text-[#F8FAFC]'
                    : cell.inCurrentMonth
                    ? 'border-transparent bg-white/[0.02] text-[#F8FAFC] hover:bg-white/[0.06]'
                    : 'border-transparent bg-transparent text-slate-600'
                }`}
              >
                <span
                  className={`text-[13px] font-semibold leading-none tabular-nums ${
                    isToday ? 'text-[#FDE68A]' : ''
                  }`}
                >
                  {cell.day}
                </span>

                <span
                  className={`mt-1 text-[9.5px] leading-none tabular-nums ${
                    isMung1
                      ? 'font-semibold text-[#EAB308]'
                      : isRam
                      ? 'font-medium text-[#FDE68A]/90'
                      : cell.inCurrentMonth
                      ? 'text-slate-400'
                      : 'text-slate-700'
                  }`}
                >
                  {lunarLabel}
                </span>

                {/* Small dot directly below the lunar number if the day has a dream entry */}
                <span className="mt-1 flex h-1.5 items-center justify-center" aria-hidden="true">
                  {hasDream && <span className="h-1.5 w-1.5 rounded-full bg-[#EAB308]" />}
                </span>
              </button>
            );
          })}
        </div>

        {/* Quiet inline legend */}
        <div className="mt-3 flex items-center justify-center gap-4 border-t border-white/[0.07] pt-2.5 text-[10px] text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#EAB308]" />
            <span>{UI_COPY.calendar.legendDream[lang]}</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="font-semibold text-[#EAB308]">1/M</span>
            <span>{UI_COPY.calendar.legendLunarFirst[lang]}</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="font-medium text-[#FDE68A]">15</span>
            <span>{UI_COPY.calendar.legendFullMoon[lang]}</span>
          </span>
        </div>
      </section>

      {/* Selected Day Details Card directly below the calendar */}
      <section className="rounded-[24px] border border-white/15 bg-[#070B14]/68 p-4 space-y-4 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
        <div className="flex items-center gap-3.5">
          <MoonPhaseIcon phaseIndex={selectedLunar.moonPhase.index} size={54} glow className="shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-[11px] text-slate-400">
              {formatSolarHeaderDate(sy, sm, sd, lang)}
            </p>
            <h2 className="mt-0.5 font-editorial text-lg font-medium text-[#F8FAFC] tabular-nums">
              {formatLunarShort(
                selectedLunar.lunarDay,
                selectedLunar.lunarMonth,
                selectedLunar.isLeapMonth,
                lang
              )}
            </h2>
            <p className="text-[11.5px] text-[#FDE68A]">
              {selectedLunar.moonPhase.name[lang]} · {selectedLunar.moonPhase.illumination}%
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 border-t border-white/[0.07] pt-3 text-center">
          <div className="rounded-xl bg-white/[0.03] px-1.5 py-2">
            <p className="text-[9.5px] text-slate-400">{UI_COPY.today.yearLabel[lang]}</p>
            <p className="mt-0.5 truncate text-[11px] font-medium text-[#F8FAFC]">
              {selectedLunar.canChiYear[lang].split(' (')[0]}
            </p>
          </div>
          <div className="rounded-xl bg-white/[0.03] px-1.5 py-2">
            <p className="text-[9.5px] text-slate-400">{UI_COPY.today.dayLabel[lang]}</p>
            <p className="mt-0.5 truncate text-[11px] font-medium text-[#F8FAFC]">
              {selectedLunar.canChiDay[lang]}
            </p>
          </div>
          <div className="rounded-xl bg-white/[0.03] px-1.5 py-2">
            <p className="text-[9.5px] text-slate-400">{UI_COPY.today.solarTermLabel[lang]}</p>
            <p className="mt-0.5 truncate text-[11px] font-medium text-[#F8FAFC]">
              {selectedLunar.solarTerm.name[lang]}
            </p>
          </div>
        </div>

        <div className="border-t border-white/[0.07] pt-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-medium text-slate-300">
              {UI_COPY.calendar.selectedDayDreams[lang]}
            </h3>
            <span className="text-[11px] text-slate-400 tabular-nums">{selectedDayDreams.length}</span>
          </div>

          {selectedDayDreams.length === 0 ? (
            <p className="mt-2 text-xs text-slate-400">{UI_COPY.calendar.noDreamsDay[lang]}</p>
          ) : (
            <ul className="mt-2 divide-y divide-white/[0.07]">
              {selectedDayDreams.map((entry) => (
                <li key={entry.id}>
                  <button
                    type="button"
                    onClick={() => onSelectEntry(entry)}
                    className="flex w-full items-center justify-between gap-2 py-2.5 text-left cursor-pointer"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-editorial text-[14.5px] font-medium text-[#F8FAFC]">
                        {entry.title}
                      </p>
                      <p className="truncate text-[11px] text-[#FDE68A]/80">
                        {MOODS.find((item) => item.value === entry.mood)?.[lang]} · {entry.content}
                      </p>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-500" strokeWidth={1.6} />
                  </button>
                </li>
              ))}
            </ul>
          )}

          <button
            type="button"
            onClick={() => onWriteForDate(selectedIso)}
            className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl bg-[#EAB308] px-4 py-2 text-xs font-semibold text-[#090D16] transition-colors hover:bg-[#FDE68A] cursor-pointer"
          >
            <PenLine className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span>{UI_COPY.calendar.addDreamDayBtn[lang]}</span>
          </button>
        </div>
      </section>
    </div>
  );
};
