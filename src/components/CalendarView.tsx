import React, {useMemo, useState} from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  MinusCircle,
  PenLine,
  Scale,
  ShieldAlert,
  Sparkles,
  Sun,
} from 'lucide-react';
import {
  getDayEnergy,
  getDayHolidays,
  getZodiacCompatibility,
  hasMajorHoliday,
} from '../lib/calendarInsights';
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
  isMajorHoliday: boolean;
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
      const lunar = getLunarDateInfo(d, m, y);
      list.push({
        iso: toSolarIso(y, m, d),
        day: d,
        month: m,
        year: y,
        inCurrentMonth: m === viewMonth && y === viewYear,
        lunar,
        isMajorHoliday: hasMajorHoliday(lunar),
      });
    }
    return list;
  }, [viewYear, viewMonth]);

  const selectedLunar = useMemo(() => getLunarDateInfoFromIso(selectedIso), [selectedIso]);
  const selectedHolidays = useMemo(() => getDayHolidays(selectedLunar), [selectedLunar]);
  const selectedEnergy = useMemo(() => getDayEnergy(selectedLunar), [selectedLunar]);
  const selectedZodiac = useMemo(() => getZodiacCompatibility(selectedLunar), [selectedLunar]);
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
                className={`relative flex min-h-[54px] flex-col items-center justify-start rounded-xl border pt-1.5 pb-1 transition-all cursor-pointer ${
                  isToday
                    ? 'border-[#EAB308]/75 bg-[#EAB308]/[0.12] shadow-[0_0_14px_rgba(234,179,8,0.22)] text-[#F8FAFC]'
                    : isSelected
                    ? 'border-white/30 bg-white/[0.1] text-[#F8FAFC]'
                    : cell.inCurrentMonth
                    ? 'border-transparent bg-white/[0.02] text-[#F8FAFC] hover:bg-white/[0.06]'
                    : 'border-transparent bg-transparent text-slate-600'
                }`}
              >
                {/* Small accent dot in top-right corner for major solar/lunar holidays */}
                {cell.isMajorHoliday && (
                  <span
                    className={`absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full ${
                      cell.inCurrentMonth ? 'bg-rose-400' : 'bg-rose-400/40'
                    }`}
                    aria-hidden="true"
                  />
                )}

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

                {/* Small gold dot directly below lunar number if day has a dream entry */}
                <span className="mt-1 flex h-1.5 items-center justify-center" aria-hidden="true">
                  {hasDream && <span className="h-1.5 w-1.5 rounded-full bg-[#EAB308]" />}
                </span>
              </button>
            );
          })}
        </div>

        {/* Quiet inline legend */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5 border-t border-white/[0.07] pt-2.5 text-[10px] text-slate-300/90">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#EAB308]" />
            <span>{UI_COPY.calendar.legendDream[lang]}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
            <span>{UI_COPY.calendar.legendHoliday[lang]}</span>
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
          <MoonPhaseIcon
            phaseIndex={selectedLunar.moonPhase.index}
            phase={selectedLunar.moonPhase.phase}
            size={54}
            glow
            className="shrink-0"
          />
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

        {/* Special Holidays & Observances Badges */}
        {selectedHolidays.length > 0 && (
          <div className="space-y-1.5 border-t border-white/[0.07] pt-3">
            <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
              {UI_COPY.calendar.specialDaysLabel[lang]}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {selectedHolidays.map((h, idx) => (
                <span
                  key={idx}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                    h.kind === 'lunar'
                      ? 'border-[#EAB308]/40 bg-[#EAB308]/15 text-[#FDE68A]'
                      : h.kind === 'solar'
                      ? 'border-rose-400/35 bg-rose-400/12 text-rose-200'
                      : 'border-sky-400/30 bg-sky-400/10 text-sky-200'
                  }`}
                >
                  <Sparkles className="h-3 w-3 shrink-0" strokeWidth={1.8} />
                  <span>{h.label[lang]}</span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Year / Day Can Chi / Solar Term */}
        <div className="grid grid-cols-3 gap-2 border-t border-white/[0.07] pt-3 text-center">
          <div className="rounded-xl bg-white/[0.04] px-1.5 py-2">
            <p className="text-[9.5px] text-slate-400">{UI_COPY.today.yearLabel[lang]}</p>
            <p className="mt-0.5 truncate text-[11px] font-medium text-[#F8FAFC]">
              {selectedLunar.canChiYear[lang].split(' (')[0]}
            </p>
          </div>
          <div className="rounded-xl bg-white/[0.04] px-1.5 py-2">
            <p className="text-[9.5px] text-slate-400">{UI_COPY.today.dayLabel[lang]}</p>
            <p className="mt-0.5 truncate text-[11px] font-medium text-[#F8FAFC]">
              {selectedLunar.canChiDay[lang]}
            </p>
          </div>
          <div className="rounded-xl bg-white/[0.04] px-1.5 py-2">
            <p className="text-[9.5px] text-slate-400">{UI_COPY.today.solarTermLabel[lang]}</p>
            <p className="mt-0.5 truncate text-[11px] font-medium text-[#F8FAFC]">
              {selectedLunar.solarTerm.name[lang]}
            </p>
          </div>
        </div>

        {/* Traditional Almanac (Hoàng Đạo / Hắc Đạo & 12 Trực) */}
        <div className="space-y-3 border-t border-white/[0.07] pt-3.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[10.5px] font-semibold uppercase tracking-wide text-slate-300">
              {UI_COPY.calendar.energySectionLabel[lang]}
            </p>
            <span className="text-[10.5px] text-slate-400">
              {UI_COPY.calendar.starPrefix[lang]}: {selectedEnergy.starName[lang]}
            </span>
          </div>

          <div
            className={`flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 text-[12.5px] font-semibold ${
              selectedEnergy.isHoangDao
                ? 'border-[#EAB308]/45 bg-[#EAB308]/[0.12] text-[#FDE68A]'
                : 'border-indigo-300/35 bg-indigo-400/[0.12] text-indigo-200'
            }`}
          >
            <Sun
              className={`h-4 w-4 shrink-0 ${
                selectedEnergy.isHoangDao ? 'text-[#EAB308]' : 'text-indigo-300'
              }`}
              strokeWidth={1.8}
            />
            <span>{selectedEnergy.statusTitle[lang]}</span>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            {/* Favorable Activities Tags */}
            <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.055] p-3">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-200">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-300" strokeWidth={1.8} />
                <span>{UI_COPY.calendar.favorableLabel[lang]}</span>
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {selectedEnergy.favorable.map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center rounded-lg border border-emerald-400/25 bg-emerald-400/[0.1] px-2.5 py-1 text-[11.5px] font-medium leading-snug text-emerald-100"
                  >
                    {item[lang]}
                  </span>
                ))}
              </div>
            </div>

            {/* Activities to Avoid Tags */}
            <div className="rounded-2xl border border-rose-400/20 bg-rose-400/[0.05] p-3">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold text-rose-200">
                <MinusCircle className="h-3.5 w-3.5 shrink-0 text-rose-300" strokeWidth={1.8} />
                <span>{UI_COPY.calendar.avoidLabel[lang]}</span>
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {selectedEnergy.avoid.map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center rounded-lg border border-rose-400/25 bg-rose-400/[0.1] px-2.5 py-1 text-[11.5px] font-medium leading-snug text-rose-100"
                  >
                    {item[lang]}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <p className="text-[10.5px] italic leading-relaxed text-slate-400">
            {UI_COPY.calendar.energyGentleNote[lang]}
          </p>
        </div>

        {/* 12 Zodiac Compatibility */}
        <div className="space-y-3 border-t border-white/[0.07] pt-3.5">
          <div className="flex items-center justify-between gap-2">
            <p className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-wide text-slate-300">
              <Compass className="h-3.5 w-3.5 shrink-0 text-[#FDE68A]/90" strokeWidth={1.7} />
              <span>{UI_COPY.calendar.zodiacSectionLabel[lang]}</span>
            </p>
            <span className="text-[10.5px] text-slate-400">
              {UI_COPY.today.dayLabel[lang]} {selectedZodiac.dayChi[lang]}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2">
            {/* Harmonious (Lục Hợp & Tam Hợp) */}
            <div className="rounded-2xl border border-teal-400/20 bg-teal-400/[0.055] p-3">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold text-teal-200">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-teal-300" strokeWidth={1.8} />
                <span>{UI_COPY.calendar.zodiacHarmonious[lang]}</span>
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {selectedZodiac.harmonious.map((item) => {
                  const isLucHop = item.relation === 'lucHop';
                  return (
                    <span
                      key={item.chiIndex}
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11.5px] font-medium ${
                        isLucHop
                          ? 'border-[#EAB308]/40 bg-[#EAB308]/[0.14] text-[#FDE68A]'
                          : 'border-teal-300/30 bg-teal-300/[0.11] text-teal-100'
                      }`}
                    >
                      <span>{item.label[lang]}</span>
                      {isLucHop && (
                        <span className="text-[9.5px] font-normal text-[#FDE68A]/85">
                          ({UI_COPY.calendar.zodiacLucHopTag[lang]})
                        </span>
                      )}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Conflicting (Lục Xung & Tứ Hành Xung) */}
            <div className="rounded-2xl border border-orange-300/20 bg-orange-400/[0.05] p-3">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold text-orange-200">
                <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-orange-300" strokeWidth={1.8} />
                <span>{UI_COPY.calendar.zodiacConflicting[lang]}</span>
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {selectedZodiac.conflicting.map((item) => {
                  const isMain = item.relation === 'lucXung';
                  return (
                    <span
                      key={item.chiIndex}
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11.5px] font-medium ${
                        isMain
                          ? 'border-orange-300/40 bg-orange-400/[0.15] text-orange-100'
                          : 'border-purple-300/25 bg-purple-400/[0.1] text-purple-100'
                      }`}
                    >
                      <span>{item.label[lang]}</span>
                      {isMain && (
                        <span className="text-[9.5px] font-normal text-orange-200/90">
                          ({UI_COPY.calendar.zodiacMainConflict[lang]})
                        </span>
                      )}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Neutral (Bình Hòa) */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-300">
                <Scale className="h-3.5 w-3.5 shrink-0 text-slate-400" strokeWidth={1.8} />
                <span>{UI_COPY.calendar.zodiacNeutral[lang]}</span>
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {selectedZodiac.neutral.map((item) => (
                  <span
                    key={item.chiIndex}
                    className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-1 text-[11px] text-slate-200/90"
                  >
                    {item.label[lang]}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <p className="text-[11px] italic leading-relaxed text-slate-400">
            {UI_COPY.calendar.zodiacNote[lang]}
          </p>
        </div>

        {/* Dreams on this Date */}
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
