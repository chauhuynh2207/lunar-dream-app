import {useEffect, useState} from 'react';
import {BookOpen, CalendarDays, Moon} from 'lucide-react';
import {CalendarView} from './components/CalendarView';
import {DreamDetailSheet} from './components/DreamDetailSheet';
import {OfflineBanner} from './components/OfflineBanner';
import {PWAInstallButton} from './components/PWAInstallButton';
import {SymbolsView} from './components/SymbolsView';
import {TodayView} from './components/TodayView';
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
  const [selectedEntry, setSelectedEntry] = useState<DreamEntry | null>(null);
  const [editingEntry, setEditingEntry] = useState<DreamEntry | null>(null);
  const [openSymbolId, setOpenSymbolId] = useState<string | null>(null);
  const [preselectedSymbolIds, setPreselectedSymbolIds] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    saveLang(lang);
  }, [lang]);

  useEffect(() => {
    saveDreamEntries(entries);
  }, [entries]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'vi' ? 'en' : 'vi'));
  };

  const handleSaveEntry = (saved: DreamEntry, isEdit: boolean) => {
    setEntries((prev) =>
      isEdit ? prev.map((e) => (e.id === saved.id ? saved : e)) : [saved, ...prev]
    );
    setEditingEntry(null);
    showToast(UI_COPY.today.savedToast[lang]);
  };

  const handleDeleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
    showToast(UI_COPY.today.deletedToast[lang]);
  };

  const handleEditEntry = (entry: DreamEntry) => {
    setActiveDateIso(entry.solarIso);
    setEditingEntry(entry);
    setActiveTab('today');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleOpenSymbol = (symbolId: string) => {
    setOpenSymbolId(symbolId);
    setActiveTab('symbols');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleJournalWithSymbol = (symbolId: string) => {
    setPreselectedSymbolIds([symbolId]);
    setEditingEntry(null);
    setActiveTab('today');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleWriteForDate = (iso: string) => {
    setActiveDateIso(iso);
    setEditingEntry(null);
    setActiveTab('today');
    window.scrollTo({top: 0, behavior: 'smooth'});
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
    <div className="flex min-h-svh flex-col bg-[#0F172A] text-[#F8FAFC]">
      {/* Compact Sticky Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#0F172A]/90 backdrop-blur-md pt-safe">
        <div className="mx-auto flex h-[54px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('today')}
            className="font-editorial text-lg font-medium tracking-tight text-[#F8FAFC] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {UI_COPY.appName[lang]}
          </button>

          {/* Zone 2: Desktop Navigation */}
          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'text-[#FBBF24]' : 'text-slate-300 hover:text-[#F8FAFC]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className="absolute inset-x-0 -bottom-[15px] h-[2px] bg-[#FBBF24]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Language Switcher + PWA Install */}
          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton lang={lang} />
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={lang === 'vi' ? 'Switch language to English' : 'Chuyển sang Tiếng Việt'}
              className="inline-flex min-h-[36px] items-center rounded-lg border border-slate-700/90 bg-[#151F35] px-2.5 py-1 text-xs font-semibold tracking-wide transition-colors hover:border-[#FBBF24]/50 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className={lang === 'vi' ? 'text-[#FBBF24]' : 'text-slate-400'}>VI</span>
              <span className="mx-1 text-slate-600" aria-hidden="true">/</span>
              <span className={lang === 'en' ? 'text-[#FBBF24]' : 'text-slate-400'}>EN</span>
            </button>
          </div>
        </div>
      </header>

      <OfflineBanner lang={lang} />

      {/* Main Content */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-24 pt-6 sm:px-6 md:pb-14 md:pt-8 lg:px-8">
        {activeTab === 'today' && (
          <TodayView
            lang={lang}
            entries={entries}
            activeDateIso={activeDateIso}
            editingEntry={editingEntry}
            preselectedSymbolIds={preselectedSymbolIds}
            onClearPreselectedSymbols={() => setPreselectedSymbolIds([])}
            onChangeActiveDate={setActiveDateIso}
            onSaveEntry={handleSaveEntry}
            onCancelEdit={() => setEditingEntry(null)}
            onSelectEntry={setSelectedEntry}
            onExportJson={() => exportDreamsAsJson(entries)}
            onImportJson={handleImportJson}
          />
        )}

        {activeTab === 'symbols' && (
          <SymbolsView
            lang={lang}
            initialOpenSymbolId={openSymbolId}
            onClearInitialSymbol={() => setOpenSymbolId(null)}
            onJournalWithSymbol={handleJournalWithSymbol}
          />
        )}

        {activeTab === 'calendar' && (
          <CalendarView
            lang={lang}
            entries={entries}
            onSelectEntry={setSelectedEntry}
            onWriteForDate={handleWriteForDate}
          />
        )}
      </main>

      {/* Fixed Bottom Tab Bar (Mobile only) */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-800/90 bg-[#0F172A]/95 backdrop-blur-md pb-safe md:hidden"
      >
        <div className="grid h-[62px] grid-cols-3 items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`flex h-full min-h-[44px] flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                  active ? 'text-[#FBBF24]' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="h-[21px] w-[21px]" strokeWidth={active ? 2 : 1.6} aria-hidden="true" />
                <span className="text-[11px] font-medium leading-none">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Dream Detail Modal */}
      <DreamDetailSheet
        entry={selectedEntry}
        lang={lang}
        onClose={() => setSelectedEntry(null)}
        onEdit={handleEditEntry}
        onDelete={handleDeleteEntry}
        onOpenSymbol={handleOpenSymbol}
      />

      {/* Quiet Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-xl border border-[#FBBF24]/35 bg-[#151F35] px-4 py-2.5 text-xs font-medium text-[#FDE68A] shadow-xl md:bottom-6"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
