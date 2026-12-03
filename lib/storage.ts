import { UserSettings, TestResult, ThemeConfig, ThemeMode } from '@/types/typing';
import { DEFAULT_THEME_MODE, getThemeByMode } from './themes';

const SETTINGS_KEY = 'ketikkilat_settings_v1';
const HISTORY_KEY = 'ketikkilat_history_v1';

export const DEFAULT_SETTINGS: UserSettings = {
  themeMode: DEFAULT_THEME_MODE,
  soundEnabled: true,
  soundVolume: 50,
  soundProfile: 'mechanical',
  difficulty: 'normal',
  mode: 'time',
  timeDuration: 60,
  wordCount: 50,
  fontSize: 'lg',
  fontFamily: 'sans',
  highlightMistakes: true,
  liveWpm: false,
  liveAccuracy: false,
  liveTimer: true,
};

const LEGACY_DARK_THEMES = new Set(['10ff-dark', 'midnight', 'oled']);

export function loadSettings(): UserSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Record<string, unknown>;

    // Migrate legacy multi-theme settings to single light/dark themeMode
    let themeMode: ThemeMode = DEFAULT_THEME_MODE;
    if (parsed.themeMode === 'dark' || parsed.themeMode === 'light') {
      themeMode = parsed.themeMode;
    } else if (typeof parsed.themeId === 'string' && LEGACY_DARK_THEMES.has(parsed.themeId)) {
      themeMode = 'dark';
    }

    return {
      ...DEFAULT_SETTINGS,
      ...(parsed as Partial<UserSettings>),
      themeMode,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: UserSettings): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Storage might be full or restricted
  }
}

export function loadHistory(): TestResult[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveResultToHistory(result: TestResult): TestResult[] {
  if (typeof window === 'undefined') return [result];
  try {
    const existing = loadHistory();
    const updated = [result, ...existing].slice(0, 100); // Keep last 100 results
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [result];
  }
}

export function clearHistory(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch {
    //
  }
}

export function deleteHistoryItem(id: string): TestResult[] {
  if (typeof window === 'undefined') return [];
  try {
    const existing = loadHistory();
    const updated = existing.filter((item) => item.id !== id);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}

export function getActiveTheme(settings: UserSettings): ThemeConfig {
  return getThemeByMode(settings.themeMode);
}

const USERNAME_KEY = 'ketikkilat_username_v1';

let activeTabClientId: string | null = null;

export function loadUsername(): string {
  if (typeof window === 'undefined') return '';
  try {
    return localStorage.getItem(USERNAME_KEY) || '';
  } catch {
    return '';
  }
}

export function saveUsername(username: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(USERNAME_KEY, username.trim());
  } catch {
    //
  }
}

export function getOrCreateClientId(): string {
  if (typeof window === 'undefined') return 'server';
  if (!activeTabClientId) {
    activeTabClientId = `kk-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
  }
  return activeTabClientId;
}
