import { useCallback, useEffect, useState, type MouseEvent } from 'react';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'ersam-theme';

function readInitialTheme(): Theme {
  if (typeof document !== 'undefined') {
    if (document.documentElement.classList.contains('dark')) return 'dark';
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'light';
}

function applyThemeClass(theme: Theme) {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  root.style.colorScheme = theme;
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readInitialTheme);

  useEffect(() => {
    applyThemeClass(theme);
  }, [theme]);

  const toggleTheme = useCallback(
    (event?: MouseEvent<HTMLElement>) => {
      const next: Theme = theme === 'dark' ? 'light' : 'dark';
      const prefersReduced =
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const x = event ? event.clientX : window.innerWidth - 48;
      const y = event ? event.clientY : 36;
      const maxX = Math.max(x, window.innerWidth - x);
      const maxY = Math.max(y, window.innerHeight - y);
      const endRadius = Math.hypot(maxX, maxY);

      const root = document.documentElement;
      root.style.setProperty('--ersam-wipe-x', `${x}px`);
      root.style.setProperty('--ersam-wipe-y', `${y}px`);
      root.style.setProperty('--ersam-wipe-r', `${endRadius}px`);

      if (!prefersReduced && 'startViewTransition' in document && typeof document.startViewTransition === 'function') {
        document.startViewTransition(() => {
          applyThemeClass(next);
          setTheme(next);
        });
      } else {
        root.classList.add('theme-fading');
        applyThemeClass(next);
        setTheme(next);
        window.setTimeout(() => {
          root.classList.remove('theme-fading');
        }, 300);
      }

      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage access errors
      }
    },
    [theme]
  );

  return { theme, toggleTheme };
}
