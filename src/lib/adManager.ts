/**
 * AdManager — Fullscreen-only Google AdMob manager with polite frequency capping.
 * NO banner ads anywhere in the app.
 * Supports:
 *   1. App Open Ad (fullscreen) — skips first-ever launch, max once every 4 hours (14,400s).
 *   2. Interstitial Ad (fullscreen) — only after completing primary actions:
 *      - Confirming a dream save ("Xác nhận lưu")
 *      - Viewing detail sheets for 4 symbols in the Dictionary tab
 *   3. Global anti-spam caps (persisted in localStorage):
 *      - Minimum 3 minutes (180s) between ANY two fullscreen ads
 *      - Maximum 3 fullscreen ads per calendar day
 *      - Never triggers while the user is typing or reading a dream reflection
 *   4. Native bridge (Capacitor AdMob / custom WebView bridge) + graceful Web/AI Studio preview overlay.
 */

export type AdFormat = 'appOpen' | 'interstitial';

/**
 * Replace Test IDs with your live Google AdMob Unit IDs before store packaging.
 */
export const AD_CONFIG = {
  enabled: true,
  isTestMode: true,
  unitIds: {
    // Official Google AdMob Test IDs (Android)
    appOpen: {
      android: 'ca-app-pub-3940256099942544/9257395921',
      ios: 'ca-app-pub-3940256099942544/5575463023',
    },
    interstitial: {
      android: 'ca-app-pub-3940256099942544/1033173712',
      ios: 'ca-app-pub-3940256099942544/4411468910',
    },
  },
  // Frequency rules
  appOpenCooldownSeconds: 14400, // 4 hours
  minIntervalSeconds: 180, // 3 minutes between any two fullscreen ads
  maxFullscreenPerDay: 3, // Max 3 fullscreen ads per local day
  symbolDetailThreshold: 4, // Trigger interstitial after 4 symbol detail views
  previewSkipDelaySeconds: 3, // Web preview countdown before "Đóng / Skip" unlocks
} as const;

const STORAGE_KEY = 'lunar_dream_ad_state_v1';

export interface AdState {
  hasOpenedBefore: boolean;
  lastAppOpenAt: number;
  lastFullscreenAt: number;
  dailyDate: string; // YYYY-MM-DD local date
  dailyCount: number;
  symbolDetailCount: number;
}

export interface PreviewAdRequest {
  format: AdFormat;
  unitId: string;
  skipDelaySeconds: number;
  onClose: () => void;
}

type PreviewPresenter = (req: PreviewAdRequest) => void;

interface NativeAdMobPlugin {
  prepareAppOpen?: (opts: {adId: string; isTesting?: boolean}) => Promise<unknown>;
  showAppOpen?: () => Promise<unknown>;
  prepareInterstitial?: (opts: {adId: string; isTesting?: boolean}) => Promise<unknown>;
  showInterstitial?: () => Promise<unknown>;
}

interface NativeWebViewBridge {
  showAppOpenAd?: (adId: string) => void;
  showInterstitialAd?: (adId: string) => void;
}

declare global {
  interface Window {
    Capacitor?: {
      getPlatform?: () => string;
      Plugins?: {
        AdMob?: NativeAdMobPlugin;
      };
    };
    NativeAdMobBridge?: NativeWebViewBridge;
    AndroidAdMob?: NativeWebViewBridge;
  }
}

let previewPresenter: PreviewPresenter | null = null;
let adCurrentlyShowing = false;

function getLocalDateKey(nowMs: number): string {
  const d = new Date(nowMs);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function defaultState(nowMs: number): AdState {
  return {
    hasOpenedBefore: false,
    lastAppOpenAt: 0,
    lastFullscreenAt: 0,
    dailyDate: getLocalDateKey(nowMs),
    dailyCount: 0,
    symbolDetailCount: 0,
  };
}

function hasStorage(): boolean {
  try {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  } catch {
    return false;
  }
}

export function loadAdState(nowMs = Date.now()): AdState {
  const base = defaultState(nowMs);
  if (!hasStorage()) return base;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<AdState>;
    const today = getLocalDateKey(nowMs);
    const sameDay = parsed.dailyDate === today;
    return {
      hasOpenedBefore: Boolean(parsed.hasOpenedBefore),
      lastAppOpenAt: typeof parsed.lastAppOpenAt === 'number' ? parsed.lastAppOpenAt : 0,
      lastFullscreenAt: typeof parsed.lastFullscreenAt === 'number' ? parsed.lastFullscreenAt : 0,
      dailyDate: today,
      dailyCount: sameDay && typeof parsed.dailyCount === 'number' ? Math.max(0, parsed.dailyCount) : 0,
      symbolDetailCount:
        typeof parsed.symbolDetailCount === 'number' ? Math.max(0, parsed.symbolDetailCount) : 0,
    };
  } catch {
    return base;
  }
}

export function saveAdState(state: AdState): void {
  if (!hasStorage()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota or private-browsing storage errors silently
  }
}

function getPlatformUnitId(format: AdFormat): string {
  const capPlatform =
    typeof window !== 'undefined' ? window.Capacitor?.getPlatform?.() : undefined;
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  const isIos = capPlatform === 'ios' || /iPad|iPhone|iPod/i.test(ua);
  return isIos ? AD_CONFIG.unitIds[format].ios : AD_CONFIG.unitIds[format].android;
}

export function registerAdPreviewPresenter(presenter: PreviewPresenter | null): void {
  previewPresenter = presenter;
}

export function canShowAppOpen(nowMs = Date.now(), stateOverride?: AdState): boolean {
  if (!AD_CONFIG.enabled) return false;
  const state = stateOverride ?? loadAdState(nowMs);
  if (!state.hasOpenedBefore) return false;
  if (state.dailyCount >= AD_CONFIG.maxFullscreenPerDay) return false;
  if (
    state.lastFullscreenAt > 0 &&
    nowMs - state.lastFullscreenAt < AD_CONFIG.minIntervalSeconds * 1000
  ) {
    return false;
  }
  if (
    state.lastAppOpenAt > 0 &&
    nowMs - state.lastAppOpenAt < AD_CONFIG.appOpenCooldownSeconds * 1000
  ) {
    return false;
  }
  return true;
}

export function canShowInterstitial(nowMs = Date.now(), stateOverride?: AdState): boolean {
  if (!AD_CONFIG.enabled) return false;
  const state = stateOverride ?? loadAdState(nowMs);
  if (state.dailyCount >= AD_CONFIG.maxFullscreenPerDay) return false;
  if (
    state.lastFullscreenAt > 0 &&
    nowMs - state.lastFullscreenAt < AD_CONFIG.minIntervalSeconds * 1000
  ) {
    return false;
  }
  return true;
}

function markAdShown(format: AdFormat, nowMs = Date.now()): void {
  const state = loadAdState(nowMs);
  state.hasOpenedBefore = true;
  state.lastFullscreenAt = nowMs;
  if (format === 'appOpen') {
    state.lastAppOpenAt = nowMs;
  } else {
    state.symbolDetailCount = 0;
  }
  state.dailyDate = getLocalDateKey(nowMs);
  state.dailyCount += 1;
  saveAdState(state);
}

function isUserActivelyTyping(): boolean {
  if (typeof document === 'undefined') return false;
  const el = document.activeElement;
  if (!el) return false;
  const tag = el.tagName.toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return true;
  return (el as HTMLElement).isContentEditable === true;
}

async function presentFullscreenAd(format: AdFormat, nowMs = Date.now()): Promise<boolean> {
  if (adCurrentlyShowing) return false;
  const unitId = getPlatformUnitId(format);
  adCurrentlyShowing = true;

  // 1) Capacitor AdMob Plugin Bridge
  try {
    const plugin = typeof window !== 'undefined' ? window.Capacitor?.Plugins?.AdMob : undefined;
    if (plugin) {
      if (format === 'appOpen' && plugin.prepareAppOpen && plugin.showAppOpen) {
        await plugin.prepareAppOpen({adId: unitId, isTesting: AD_CONFIG.isTestMode});
        markAdShown(format, nowMs);
        await plugin.showAppOpen();
        adCurrentlyShowing = false;
        return true;
      }
      if (format === 'interstitial' && plugin.prepareInterstitial && plugin.showInterstitial) {
        await plugin.prepareInterstitial({adId: unitId, isTesting: AD_CONFIG.isTestMode});
        markAdShown(format, nowMs);
        await plugin.showInterstitial();
        adCurrentlyShowing = false;
        return true;
      }
    }
  } catch {
    adCurrentlyShowing = false;
    return false;
  }

  // 2) Native WebView Bridge (Android / custom wrapper)
  try {
    const bridge =
      typeof window !== 'undefined'
        ? window.NativeAdMobBridge ?? window.AndroidAdMob
        : undefined;
    if (bridge) {
      if (format === 'appOpen' && typeof bridge.showAppOpenAd === 'function') {
        markAdShown(format, nowMs);
        bridge.showAppOpenAd(unitId);
        adCurrentlyShowing = false;
        return true;
      }
      if (format === 'interstitial' && typeof bridge.showInterstitialAd === 'function') {
        markAdShown(format, nowMs);
        bridge.showInterstitialAd(unitId);
        adCurrentlyShowing = false;
        return true;
      }
    }
  } catch {
    adCurrentlyShowing = false;
    return false;
  }

  // 3) Graceful Web / AI Studio Preview Overlay
  if (previewPresenter) {
    markAdShown(format, nowMs);
    return new Promise<boolean>((resolve) => {
      previewPresenter?.({
        format,
        unitId,
        skipDelaySeconds: AD_CONFIG.previewSkipDelaySeconds,
        onClose: () => {
          adCurrentlyShowing = false;
          resolve(true);
        },
      });
    });
  }

  adCurrentlyShowing = false;
  return false;
}

/**
 * Called once per cold launch in App.tsx.
 * Skips the very first open for new users, then shows at most once per 4 hours.
 */
export async function handleAppLaunchAd(
  isUserBusy: () => boolean,
  nowMs = Date.now()
): Promise<boolean> {
  const state = loadAdState(nowMs);
  if (!state.hasOpenedBefore) {
    state.hasOpenedBefore = true;
    saveAdState(state);
    return false;
  }
  if (isUserBusy() || isUserActivelyTyping()) return false;
  if (!canShowAppOpen(nowMs, state)) return false;
  return presentFullscreenAd('appOpen', nowMs);
}

/**
 * Triggered strictly AFTER the user clicks "Xác nhận lưu" to save a dream entry.
 */
export async function maybeShowInterstitialAfterSave(
  isUserBusy: () => boolean,
  nowMs = Date.now()
): Promise<boolean> {
  if (isUserBusy() || isUserActivelyTyping()) return false;
  if (!canShowInterstitial(nowMs)) return false;
  return presentFullscreenAd('interstitial', nowMs);
}

/**
 * Tracks each symbol detail view opened in the Dictionary tab.
 * Persists the counter across reloads.
 */
export function recordSymbolDetailOpened(nowMs = Date.now()): number {
  const state = loadAdState(nowMs);
  state.symbolDetailCount += 1;
  saveAdState(state);
  return state.symbolDetailCount;
}

/**
 * Called after closing a symbol detail sheet so we never interrupt active reading.
 * If the user has viewed 4+ symbols and frequency caps allow, shows an interstitial ad.
 */
export async function maybeShowInterstitialAfterSymbolClose(
  isUserBusy: () => boolean,
  nowMs = Date.now()
): Promise<boolean> {
  const state = loadAdState(nowMs);
  if (state.symbolDetailCount < AD_CONFIG.symbolDetailThreshold) return false;
  if (isUserBusy() || isUserActivelyTyping()) return false;
  if (!canShowInterstitial(nowMs, state)) return false;
  return presentFullscreenAd('interstitial', nowMs);
}
