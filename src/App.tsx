import {useEffect, useRef, useState} from 'react';
import {BookOpen, CalendarDays, Moon} from 'lucide-react';
import {AdPreviewOverlay} from './components/AdPreviewOverlay';
import {CalendarView} from './components/CalendarView';
import {DreamDetailSheet} from './components/DreamDetailSheet';
import {DreamEntrySheet} from './components/DreamEntrySheet';
import {EastAsianMoonLakeSvg, MysticForestSvg} from './components/IllustratedBackgrounds';
import {JournalArchiveSheet} from './components/JournalArchiveSheet';
import {OfflineBanner} from './components/OfflineBanner';
import {PWAInstallButton} from './components/PWAInstallButton';
import {SymbolsView} from './components/SymbolsView';
import {TodayView} from './components/TodayView';
import {
  handleAppLaunchAd,
  maybeShowInterstitialAfterSave,
  maybeShowInterstitialAfterSymbolClose,
  registerAdPreviewPresenter,
  type PreviewAdRequest,
} from './lib/adManager';
import {UI_COPY} from './lib/i18n';
import {getTodayIso} from './lib/lunar';
import {
  exportDreamsAsJson,
  loadDreamEntries,
  loadSavedLang,
  parseImportedJson,
  saveDreamEntries,
  saveLang,
} from './lib/storage';
import type {DreamEntry, Lang, TabId} from './types';

export default function App() {
  const [lang, setLang] = useState<Lang>(() => loadSavedLang());
  const [activeTab, setActiveTab] = useState<TabId>('today');
  const [entries, setEntries] = useState<DreamEntry[]>(() => loadDreamEntries());
  const [activeDateIso, setActiveDateIso] = useState<string>(() => getTodayIso());

  const [entrySheetOpen, setEntrySheetOpen] = useState(false);
  const [archiveSheetOpen, setArchiveSheetOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<DreamEntry | null>(null);
  const [draftIsEdit, setDraftIsEdit] = useState(false);
  const [isDraftReflection, setIsDraftReflection] = useState(false);
  const [editingEntry, setEditingEntry] = useState<DreamEntry | null>(null);
  const [openSymbolId, setOpenSymbolId] = useState<string | null>(null);
  const [seedSymbolIds, setSeedSymbolIds] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [adPreviewRequest, setAdPreviewRequest] = useState<PreviewAdRequest | null>(null);
  const busyRef = useRef(false);
  const appOpenCheckedRef = useRef(false);

  useEffect(() => {
    busyRef.current = entrySheetOpen || archiveSheetOpen || Boolean(selectedEntry);
  }, [entrySheetOpen, archiveSheetOpen, selectedEntry]);

  useEffect(() => {
    registerAdPreviewPresenter((req) => {
      setAdPreviewRequest(req);
    });
    if (!appOpenCheckedRef.current) {
      appOpenCheckedRef.current = true;
      void handleAppLaunchAd(() => busyRef.current);
    }
    return () => {
      registerAdPreviewPresenter(null);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = UI_COPY.appName[lang];
    saveLang(lang);
  }, [lang]);

  useEffect(() => {
    saveDreamEntries(entries);
  }, [entries]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const handleReflectDraft = (draft: DreamEntry, isEdit: boolean) => {
    setEntrySheetOpen(false);
    setDraftIsEdit(isEdit);
    setIsDraftReflection(true);
    setSelectedEntry(draft);
  };

  const handleCommitSave = (finalTitle: string) => {
    if (!selectedEntry) return;
    const saved: DreamEntry = {
      ...selectedEntry,
      title: finalTitle,
    };
    setEntries((prev) =>
      prev.some((e) => e.id === saved.id)
        ? prev.map((e) => (e.id === saved.id ? saved : e))
        : [saved, ...prev]
    );
    setEditingEntry(null);
    setSeedSymbolIds([]);
    setIsDraftReflection(false);
    setDraftIsEdit(false);
    setSelectedEntry(null);
    setActiveTab('today');
    showToast(UI_COPY.today.savedToast[lang]);
    // Trigger interstitial only AFTER confirming save and closing reflection view
    window.setTimeout(() => {
      void maybeShowInterstitialAfterSave(() => busyRef.current);
    }, 350);
  };

  const handleOpenExistingEntry = (entry: DreamEntry) => {
    setIsDraftReflection(false);
    setDraftIsEdit(false);
    setSelectedEntry(entry);
  };

  const handleDeleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
    showToast(UI_COPY.today.deletedToast[lang]);
  };

  const handleOpenNewEntry = () => {
    setEditingEntry(null);
    setSeedSymbolIds([]);
    setEntrySheetOpen(true);
  };

  const handleEditEntry = (entry: DreamEntry) => {
    setActiveDateIso(entry.solarIso);
    setEditingEntry(entry);
    setSeedSymbolIds([]);
    setSelectedEntry(null);
    setIsDraftReflection(false);
    setEntrySheetOpen(true);
  };

  const handleOpenSymbol = (symbolId: string) => {
    setOpenSymbolId(symbolId);
    setActiveTab('symbols');
  };

  const handleJournalWithSymbol = (symbolId: string) => {
    setEditingEntry(null);
    setSeedSymbolIds([symbolId]);
    setEntrySheetOpen(true);
  };

  const handleWriteForDate = (iso: string) => {
    setActiveDateIso(iso);
    setEditingEntry(null);
    setSeedSymbolIds([]);
    setEntrySheetOpen(true);
  };

  const handleImportJson = (text: string) => {
    const imported = parseImportedJson(text);
    if (!imported) {
      showToast(lang === 'vi' ? 'Tệp JSON không hợp lệ.' : 'Invalid JSON backup file.');
      return;
    }
    setEntries((prev) => {
      const byId = new Map<string, DreamEntry>();
      for (const e of prev) byId.set(e.id, e);
      for (const e of imported) byId.set(e.id, e);
      return Array.from(byId.values());
    });
    showToast(UI_COPY.today.importedToast[lang]);
  };

  const navItems: Array<{id: TabId; label: string; icon: typeof Moon}> = [
    {id: 'today', label: UI_COPY.tabs.today[lang], icon: Moon},
    {id: 'symbols', label: UI_COPY.tabs.symbols[lang], icon: BookOpen},
    {id: 'calendar', label: UI_COPY.tabs.calendar[lang], icon: CalendarDays},
  ];

  return (
    <div className="min-h-[100dvh] w-full bg-[#05080F] text-[#F8FAFC]">
      {/* Centered Mobile App Frame (100dvh exact height, zero unwanted outer overflow) */}
      <div className="relative mx-auto flex h-[100dvh] w-full max-w-md flex-col justify-between overflow-hidden bg-[#060913] sm:border-x sm:border-white/[0.06] sm:shadow-[0_0_80px_rgba(0,0,0,0.75)]">
        {/* Themed Atmospheric Backgrounds (100% Offline CSS, smooth crossfade) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className={`theme-bg-dreams absolute inset-0 transition-opacity duration-500 ${
              activeTab === 'today' ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <div
            className={`absolute inset-0 overflow-hidden transition-opacity duration-500 ${
              activeTab === 'symbols' ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <MysticForestSvg className="absolute inset-0 h-full w-full" />
          </div>
          <div
            className={`absolute inset-0 overflow-hidden transition-opacity duration-500 ${
              activeTab === 'calendar' ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <EastAsianMoonLakeSvg className="absolute inset-0 h-full w-full" />
          </div>
          {activeTab === 'today' && (
            <>
              <div className="starfield-layer absolute inset-0" />
              <div className="starfield-twinkle absolute inset-0" />
              <div className="mist-drift absolute inset-0" />
            </>
          )}
        </div>

        {/* Compact 48px Top Header */}
        <header className="relative z-20 flex h-[48px] shrink-0 items-center justify-between gap-2 border-b border-white/[0.07] bg-black/20 px-4 backdrop-blur-md pt-safe">
          <button
            type="button"
            onClick={() => setActiveTab('today')}
            className="min-w-0 truncate text-left font-editorial text-[15px] sm:text-[16px] font-medium tracking-tight text-[#F8FAFC] cursor-pointer"
          >
            {UI_COPY.appName[lang]}
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton lang={lang} />
            {/* Compact [VI | EN] pill toggle */}
            <div
              role="group"
              aria-label="Language switch"
              className="glass-pill inline-flex h-[30px] items-center rounded-full p-0.5 text-[11px] font-semibold"
            >
              <button
                type="button"
                onClick={() => setLang('vi')}
                aria-pressed={lang === 'vi'}
                className={`h-full rounded-full px-2.5 transition-all cursor-pointer ${
                  lang === 'vi'
                    ? 'bg-[#EAB308] text-[#090D16]'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                VI
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`h-full rounded-full px-2.5 transition-all cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#EAB308] text-[#090D16]'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </header>

        <OfflineBanner lang={lang} />

        {/* Main Viewport Slot: zero scroll on Today (100dvh fit), smooth scroll on Symbols & Calendar */}
        <main
          className={`relative z-10 min-h-0 flex-1 ${
            activeTab === 'today' ? 'overflow-hidden' : 'calm-scroll overflow-y-auto'
          }`}
        >
          {activeTab === 'today' && (
            <TodayView
              lang={lang}
              entries={entries}
              activeDateIso={activeDateIso}
              onChangeActiveDate={setActiveDateIso}
              onOpenNewEntry={handleOpenNewEntry}
              onOpenArchive={() => setArchiveSheetOpen(true)}
              onSelectEntry={handleOpenExistingEntry}
            />
          )}

          {activeTab === 'symbols' && (
            <SymbolsView
              lang={lang}
              initialOpenSymbolId={openSymbolId}
              onClearInitialSymbol={() => setOpenSymbolId(null)}
              onJournalWithSymbol={handleJournalWithSymbol}
              onSymbolDetailClosed={() => {
                window.setTimeout(() => {
                  void maybeShowInterstitialAfterSymbolClose(() => busyRef.current);
                }, 180);
              }}
            />
          )}

          {activeTab === 'calendar' && (
            <CalendarView
              lang={lang}
              entries={entries}
              onSelectEntry={handleOpenExistingEntry}
              onWriteForDate={handleWriteForDate}
            />
          )}
        </main>

        {/* Fixed 64px Bottom Navigation Bar with safe-area-inset-bottom */}
        <nav
          aria-label="Primary navigation"
          className="relative z-20 shrink-0 border-t border-white/[0.08] bg-black/30 backdrop-blur-xl pb-safe"
        >
          <div className="grid h-[64px] grid-cols-3 items-center">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex h-full flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                    active ? 'text-[#FDE68A]' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  <Icon
                    className="h-[20px] w-[20px]"
                    strokeWidth={active ? 1.8 : 1.4}
                    aria-hidden="true"
                  />
                  <span className="text-[10.5px] font-medium leading-none">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Bottom Sheet Modals */}
        <DreamEntrySheet
          open={entrySheetOpen}
          lang={lang}
          activeDateIso={activeDateIso}
          editingEntry={editingEntry}
          seedSymbolIds={seedSymbolIds}
          onClose={() => {
            setEntrySheetOpen(false);
            setEditingEntry(null);
            setSeedSymbolIds([]);
          }}
          onReflect={handleReflectDraft}
        />

        <JournalArchiveSheet
          open={archiveSheetOpen}
          lang={lang}
          entries={entries}
          onClose={() => setArchiveSheetOpen(false)}
          onSelectEntry={handleOpenExistingEntry}
          onExportJson={() => exportDreamsAsJson(entries)}
          onImportJson={handleImportJson}
        />

        <DreamDetailSheet
          entry={selectedEntry}
          lang={lang}
          isDraft={isDraftReflection}
          onClose={() => {
            setSelectedEntry(null);
            setIsDraftReflection(false);
            setDraftIsEdit(false);
          }}
          onCommitSave={handleCommitSave}
          onEdit={handleEditEntry}
          onDelete={handleDeleteEntry}
          onOpenSymbol={handleOpenSymbol}
        />

        {/* Quiet Floating Toast */}
        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="animate-fade-in pointer-events-none fixed bottom-20 left-1/2 z-[60] -translate-x-1/2 rounded-full border border-[#EAB308]/35 bg-[#0F1420]/95 px-4 py-2 text-xs font-medium text-[#FDE68A] shadow-2xl backdrop-blur-md"
          >
            {toast}
          </div>
        )}

        {/* Fullscreen Web Preview Overlay for AdMob (never appears natively) */}
        <AdPreviewOverlay
          request={adPreviewRequest}
          lang={lang}
          onDismiss={() => setAdPreviewRequest(null)}
        />
      </div>
    </div>
  );
}
