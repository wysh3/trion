import React, { useEffect } from 'react';
import { useSettingsStore } from '../hooks/useSettingsStore';
import { Button } from './ui/Button';

const ThemeSwitcher = () => {
  const { theme, setTheme } = useSettingsStore();

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');

    if (theme === 'automatic') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      root.classList.add(systemTheme);
    } else {
      root.classList.add(theme);
    }
  }, [theme]);

  return (
    <div className="flex space-x-2">
      <Button
        variant={theme === 'automatic' ? 'secondary' : 'ghost'}
        onClick={() => setTheme('automatic')}
      >
        Automatic
      </Button>
      <Button
        variant={theme === 'light' ? 'secondary' : 'ghost'}
        onClick={() => setTheme('light')}
      >
        Light
      </Button>
      <Button
        variant={theme === 'dark' ? 'secondary' : 'ghost'}
        onClick={() => setTheme('dark')}
      >
        Dark
      </Button>
    </div>
  );
};

export default ThemeSwitcher;