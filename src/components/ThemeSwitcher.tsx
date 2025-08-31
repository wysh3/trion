import React from 'react';
import { useSettingsStore } from '../hooks/useSettingsStore';
import { Button } from './ui/Button';

const ThemeSwitcher = () => {
  const { theme, setTheme } = useSettingsStore();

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