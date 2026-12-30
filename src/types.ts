export type Lang = 'vi' | 'en';

export type TabId = 'today' | 'symbols' | 'calendar';

export type SymbolCategory =
  | 'nature'
  | 'elements'
  | 'celestial'
  | 'architecture'
  | 'objects'
  | 'sensations'
  | 'people'
  | 'wildlife'
  | 'spaces'
  | 'relationships'
  | 'work'
  | 'eastern'
  | 'surreal';

export interface BilingualText {
  vi: string;
  en: string;
}

export interface SymbolDeepAspects {
  emotional: BilingualText;
  work: BilingualText;
  relationships: BilingualText;
  mindfulAdvice: BilingualText;
}

export interface DreamSymbol {
  id: string;
  name: BilingualText;
  keywords: BilingualText;
  category: SymbolCategory;
  insight: BilingualText;
  prompt: BilingualText;
  aspects: SymbolDeepAspects;
}

export interface MoonPhaseInfo {
  index: number; // 0..7
  name: BilingualText;
  guidance: BilingualText;
  age: number; // days since new moon (0..29.53)
  phase: number; // 0..1 normalized synodic phase
  illumination: number; // 0..100 integer percent
}

export interface SolarTermInfo {
  index: number; // 0..23 starting from Spring Equinox (0 deg)
  name: BilingualText;
  longitude: number; // degrees
}

export interface LunarDateInfo {
  solarDay: number;
  solarMonth: number;
  solarYear: number;
  solarIso: string; // YYYY-MM-DD
  jd: number;
  lunarDay: number;
  lunarMonth: number;
  lunarYear: number;
  isLeapMonth: boolean;
  canChiYear: BilingualText;
  canChiMonth: BilingualText;
  canChiDay: BilingualText;
  solarTerm: SolarTermInfo;
  moonPhase: MoonPhaseInfo;
}

export interface MindfulPractice {
  id: string;
  tone: 'calming' | 'grounding' | 'clarity' | 'gratitude';
  durationSeconds: number;
  durationLabel: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  steps: BilingualText[];
}

export type ModifierTone = 'turbulent' | 'serene' | 'mixed' | 'neutral';

export interface ModifierAnalysis {
  tone: ModifierTone;
  toneLabel: BilingualText;
  turbulentHits: string[];
  sereneHits: string[];
  note: BilingualText;
}

export interface SymbolicInteraction {
  symbolIds: string[];
  headline: BilingualText;
  analysis: BilingualText;
}

export interface HolisticConclusion {
  bigPicture: BilingualText;
  coreMessage: BilingualText;
  combinedAdvice: BilingualText[];
}

export interface SymbolicSynthesis {
  detectedSymbolIds: string[];
  autoMatchedIds: string[];
  summaryNote: BilingualText;
  holisticConclusion?: HolisticConclusion;
  modifierAnalysis?: ModifierAnalysis;
  interactions?: SymbolicInteraction[];
  gestaltDialogue?: BilingualText[];
  reflectionQuestions: BilingualText[];
  mindfulPractice?: MindfulPractice;
  disclaimer: BilingualText;
}

export interface DreamEntry {
  id: string;
  solarIso: string; // YYYY-MM-DD
  createdAt: string; // ISO timestamp
  updatedAt?: string;
  title: string;
  content: string;
  mood: 1 | 2 | 3 | 4 | 5;
  symbolIds: string[];
  synthesis?: SymbolicSynthesis;
  lunarSnapshot: {
    lunarDay: number;
    lunarMonth: number;
    lunarYear: number;
    isLeapMonth: boolean;
    canChiYear: BilingualText;
    canChiDay: BilingualText;
    solarTerm: BilingualText;
    moonPhaseIndex: number;
    moonPhaseName: BilingualText;
    illumination: number;
  };
}
