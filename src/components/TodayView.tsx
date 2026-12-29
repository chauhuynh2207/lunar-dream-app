import React, {useMemo} from 'react';
import {Archive, ChevronRight, RotateCcw} from 'lucide-react';
import {MOODS, UI_COPY, formatSolarHeaderDate} from '../lib/i18n';
import {formatLunarShort, getLunarDateInfoFromIso, getTodayIso, parseSolarIso} from '../lib/lunar';
import type {DreamEntry, Lang} from '../types';
import {MoonPhaseIcon} from './LunarIcons';

interface TodayViewProps {
  lang: Lang;
  entries: DreamEntry[];
  activeDateIso: string;
  onChangeActiveDate: (iso: string) => void;
  onOpenNewEntry: () => void;
  onOpenArchive: () => void;
  onSelectEntry: (entry: DreamEntry) => void;
}

export const TodayView: React.FC<TodayViewProps> = ({
  lang,
  entries,
  activeDateIso,
  onChangeActiveDate,
  onOpenNewEntry,
  onOpenArchive,
  onSelectEntry,
}) => {
  const todayIso = getTodayIso();
  const lunar = useMemo(() => getLunarDateInfoFromIso(activeDateIso), [activeDateIso]);
  const [y, m, d] = parseSolarIso(activeDateIso);
  const isNotToday = activeDateIso !== todayIso;

  const latestEntry = useMemo(() => {
    if (entries.length === 0) return null;
    return [...entries].sort((a, b) => {
      if (a.solarIso !== b.solarIso) return b.solarIso.localeCompare(a.solarIso);
      return b.createdAt.localeCompare(a.createdAt);
    })[0];
  }, [entries]);

  const lunarSummary =
    lang === 'vi'
      ? `${lunar.lunarDay}/${lunar.lunarMonth}${lunar.isLeapMonth ? ' nhuận' : ''} Âm lịch • Năm ${lunar.canChiYear.vi}`
      : `Lunar ${lunar.lunarMonth}/${lunar.lunarDay}${lunar.isLeapMonth ? ' (Leap)' : ''} • ${lunar.canChiYear.en.split(' (')[0]}`;

  return (
    <div className="flex h-full flex-col justify-between gap-3 px-4 py-3 overflow-hidden">
      {/* Central Hero Lunar Card (~55% of viewport body) */}
      <section
        aria-label={UI_COPY.today.lunarLabel[lang]}
        className="glass-card relative flex min-h-0 flex-1 flex-col items-center justify-center rounded-[28px] px-5 py-4 text-center overflow-hidden"
      >
        {/* Ambient radial champagne glow behind the moon */}
        <div
          className="pointer-events-none absolute left-1/2 top-[34%] h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#EAB308]/14 blur-3xl"
          aria-hidden="true"
        />

        {/* Reset date affordance if inspecting another day */}
        {isNotToday && (
          <button
            type="button"
            onClick={() => onChangeActiveDate(todayIso)}
            className="absolute right-4 top-3.5 inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-medium text-[#FDE68A] hover:bg-white/[0.08] cursor-pointer"
          >
            <RotateCcw className="h-2.5 w-2.5" strokeWidth={1.8} />
            <span>{UI_COPY.today.resetToToday[lang]}</span>
          </button>
        )}

        {/* Quiet solar date */}
        <p className="relative text-[11px] font-medium tracking-wide text-slate-400">
          {formatSolarHeaderDate(y, m, d, lang)}
        </p>

        {/* Luminous 3D-style realistic Moon illustration */}
        <div className="relative my-2.5 flex items-center justify-center sm:my-3.5">
          <div className="relative h-[min(142px,18.5dvh)] w-[min(142px,18.5dvh)] aspect-square shrink-0">
            <MoonPhaseIcon
              phaseIndex={lunar.moonPhase.index}
              phase={lunar.moonPhase.phase}
              size={142}
              glow
              detailed
              className="!h-full !w-full"
            />
          </div>
        </div>

        {/* Moon Phase Name in elegant Serif */}
        <h1
          className="relative font-editorial text-[24px] font-medium leading-tight tracking-tight text-[#FDE68A]"
          style={{textWrap: 'balance'}}
        >
          {lunar.moonPhase.name[lang]}
        </h1>

        {/* Lunar Date line */}
        <p className="relative mt-1 text-xs font-medium text-slate-200 tabular-nums">
          {lunarSummary}
        </p>

        {/* 3 balanced horizontal compact metric badges */}
        <div className="relative mt-4 grid w-full grid-cols-3 gap-2">
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-2 py-2.5">
            <p className="text-[10px] text-slate-400">{UI_COPY.today.canChiDayShort[lang]}</p>
            <p className="mt-0.5 truncate text-[12px] font-semibold text-[#F8FAFC]">
              {lunar.canChiDay[lang]}
            </p>
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-2 py-2.5">
            <p className="text-[10px] text-slate-400">{UI_COPY.today.solarTermLabel[lang]}</p>
            <p className="mt-0.5 truncate text-[12px] font-semibold text-[#F8FAFC]">
              {lunar.solarTerm.name[lang]}
            </p>
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-2 py-2.5">
            <p className="text-[10px] text-slate-400">{UI_COPY.today.illuminationLabel[lang]}</p>
            <p className="mt-0.5 text-[12px] font-semibold text-[#FDE68A] tabular-nums">
              {lunar.moonPhase.illumination}%
            </p>
          </div>
        </div>

        {/* Short daily mindful quote */}
        <p className="relative mt-4 line-clamp-2 max-w-[290px] font-editorial text-[12.5px] italic leading-relaxed text-slate-300/90">
          “{lunar.moonPhase.guidance[lang]}”
        </p>
      </section>

      {/* Action Area (~30% of viewport body) */}
      <div className="shrink-0 space-y-2.5">
        {/* Prominent Primary CTA */}
        <button
          type="button"
          onClick={onOpenNewEntry}
          className="flex min-h-[54px] w-full items-center justify-center rounded-2xl bg-gradient-to-r from-[#EAB308] via-[#FACC15] to-[#EAB308] px-5 py-3.5 text-[14.5px] font-semibold text-[#090D16] shadow-[0_10px_30px_rgba(234,179,8,0.22)] transition-all hover:brightness-105 active:scale-[0.99] cursor-pointer"
        >
          <span>{UI_COPY.today.ctaRecord[lang]}</span>
        </button>

        {/* Latest Dream Summary Card */}
        <div className="glass-card rounded-2xl p-3.5">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <span className="text-[11px] font-medium text-slate-400">
              {UI_COPY.today.latestDreamLabel[lang]}
            </span>
            <button
              type="button"
              onClick={onOpenArchive}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#FDE68A] transition-colors hover:text-[#EAB308] cursor-pointer"
            >
              <Archive className="h-3 w-3" strokeWidth={1.6} />
              <span>
                {entries.length > 0
                  ? `${UI_COPY.today.viewAllBtn[lang]} (${entries.length})`
                  : UI_COPY.today.journalBackupBtn[lang]}
              </span>
            </button>
          </div>

          {latestEntry ? (
            <button
              type="button"
              onClick={() => onSelectEntry(latestEntry)}
              className="flex w-full items-center gap-3 text-left transition-opacity hover:opacity-90 cursor-pointer"
            >
              <MoonPhaseIcon
                phaseIndex={latestEntry.lunarSnapshot.moonPhaseIndex}
                size={34}
                className="shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate font-editorial text-[14.5px] font-medium text-[#F8FAFC]">
                  {latestEntry.title}
                </p>
                <p className="mt-0.5 truncate text-[11px] text-slate-400 tabular-nums">
                  {(() => {
                    const [ey, em, ed] = parseSolarIso(latestEntry.solarIso);
                    const mood = MOODS.find((item) => item.value === latestEntry.mood)?.[lang] ?? '';
                    return `${ed}/${em}/${ey} · ${formatLunarShort(
                      latestEntry.lunarSnapshot.lunarDay,
                      latestEntry.lunarSnapshot.lunarMonth,
                      latestEntry.lunarSnapshot.isLeapMonth,
                      lang
                    )} · ${mood}`;
                  })()}
                </p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-500" strokeWidth={1.6} />
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenNewEntry}
              className="flex w-full items-center justify-between gap-2 py-1 text-left cursor-pointer"
            >
              <div className="min-w-0">
                <p className="text-[13px] font-medium text-slate-200">
                  {UI_COPY.today.emptyTitle[lang]}
                </p>
                <p className="truncate text-[11px] text-slate-400">
                  {UI_COPY.today.emptyDesc[lang]}
                </p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-500" strokeWidth={1.6} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
