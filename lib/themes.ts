import { ThemeConfig, ThemeMode } from '@/types/typing';

export const KETIKKILAT_THEMES: Record<ThemeMode, ThemeConfig> = {
  light: {
    mode: 'light',
    bg: '#f4f6f8',
    surface: '#ffffff',
    surfaceBorder: '#e2e8f0',
    text: '#0f172a',
    textMuted: '#64748b',
    accent: '#2563eb',
    correct: '#16a34a',
    error: '#dc2626',
    caret: '#2563eb',
    chartLine: '#2563eb',
  },
  dark: {
    mode: 'dark',
    bg: '#0b0f19',
    surface: '#111827',
    surfaceBorder: '#1e293b',
    text: '#f8fafc',
    textMuted: '#94a3b8',
    accent: '#38bdf8',
    correct: '#22c55e',
    error: '#f87171',
    caret: '#38bdf8',
    chartLine: '#38bdf8',
  },
};

export const DEFAULT_THEME_MODE: ThemeMode = 'light';

export function getThemeByMode(mode: ThemeMode): ThemeConfig {
  return KETIKKILAT_THEMES[mode] ?? KETIKKILAT_THEMES.light;
}

export function applyThemeToDom(mode: ThemeMode) {
  if (typeof document === 'undefined') return;
  const theme = getThemeByMode(mode);
  const root = document.documentElement;

  if (mode === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }

  root.style.colorScheme = mode;
  root.style.setProperty('--bg-app', theme.bg);
  root.style.setProperty('--bg-surface', theme.surface);
  root.style.setProperty('--bg-border', theme.surfaceBorder);
  root.style.setProperty('--text-main', theme.text);
  root.style.setProperty('--text-muted', theme.textMuted);
  root.style.setProperty('--color-accent', theme.accent);
  root.style.setProperty('--color-correct', theme.correct);
  root.style.setProperty('--color-error', theme.error);
  root.style.setProperty('--color-caret', theme.caret);
  root.style.setProperty('--color-chart', theme.chartLine);
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

/**
 * Switches between light and dark theme with a smooth circular reveal
 * expanding from the toggle button's position using the View Transitions API.
 */
export async function transitionThemeMode(
  nextMode: ThemeMode,
  originElement: HTMLElement | null,
  applyState: (mode: ThemeMode) => void
): Promise<void> {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    applyState(nextMode);
    return;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const doc = document as DocumentWithViewTransition;

  if (prefersReducedMotion || typeof doc.startViewTransition !== 'function') {
    applyThemeToDom(nextMode);
    applyState(nextMode);
    return;
  }

  let x = window.innerWidth / 2;
  let y = 28;

  if (originElement) {
    const rect = originElement.getBoundingClientRect();
    x = rect.left + rect.width / 2;
    y = rect.top + rect.height / 2;
  }

  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  const transition = doc.startViewTransition(() => {
    applyThemeToDom(nextMode);
    applyState(nextMode);
  });

  try {
    await transition.ready;
    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${endRadius}px at ${x}px ${y}px)`,
        ],
      },
      {
        duration: 540,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        pseudoElement: '::view-transition-new(root)',
      }
    );
  } catch {
    // Graceful no-op if transition is interrupted
  }
}
