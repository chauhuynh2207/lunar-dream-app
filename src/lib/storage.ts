import React from 'react';
import type {DreamEntry, Lang} from '../types';

const STORAGE_KEY_ENTRIES = 'lunar_dream_entries_v1';
const STORAGE_KEY_LANG = 'lunar_dream_lang_v1';

export function loadDreamEntries(): DreamEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_ENTRIES);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is DreamEntry =>
        item &&
        typeof item.id === 'string' &&
        typeof item.solarIso === 'string' &&
        typeof item.content === 'string' &&
        item.lunarSnapshot &&
        typeof item.lunarSnapshot.lunarDay === 'number'
    );
  } catch {
    return [];
  }
}

export function saveDreamEntries(entries: DreamEntry[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY_ENTRIES, JSON.stringify(entries));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadSavedLang(): Lang {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_LANG);
    if (raw === 'en' || raw === 'vi') return raw;
  } catch {
    // Ignore
  }
  return 'vi';
}

export function saveLang(lang: Lang): void {
  try {
    window.localStorage.setItem(STORAGE_KEY_LANG, lang);
  } catch {
    // Ignore
  }
}

export function exportDreamsAsJson(entries: DreamEntry[]): void {
  const payload = {
    app: 'Lunar Dream & Mindful Journal',
    version: 1,
    exportedAt: new Date().toISOString(),
    count: entries.length,
    entries,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const today = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `lunar-dream-journal-${today}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function parseImportedJson(text: string): DreamEntry[] | null {
  try {
    const data = JSON.parse(text);
    const list = Array.isArray(data) ? data : data?.entries;
    if (!Array.isArray(list)) return null;
    const valid = list.filter(
      (item): item is DreamEntry =>
        item &&
        typeof item.id === 'string' &&
        typeof item.solarIso === 'string' &&
        typeof item.title === 'string' &&
        typeof item.content === 'string' &&
        item.lunarSnapshot &&
        typeof item.lunarSnapshot.lunarDay === 'number'
    );
    return valid;
  } catch {
    return null;
  }
}
