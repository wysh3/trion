import React, { useState, useEffect } from 'react';
import { useSettingsStore } from '../hooks/useSettingsStore';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Label } from './ui/Label';
import ThemeSwitcher from './ThemeSwitcher';

const Settings = () => {
  const { apiKey, setApiKey } = useSettingsStore();
  const [inputValue, setInputValue] = useState(apiKey);
  const [showSavedMessage, setShowSavedMessage] = useState(false);

  useEffect(() => {
    setInputValue(apiKey);
  }, [apiKey]);

  const handleSave = () => {
    setApiKey(inputValue);
    setShowSavedMessage(true);
    setTimeout(() => {
      setShowSavedMessage(false);
    }, 2000);
  };

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-xl font-bold">Settings</h1>
      <div className="space-y-2">
        <Label htmlFor="api-key">OpenRouter API Key</Label>
        <Input
          id="api-key"
          type="password"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
      </div>
      <div className="flex items-center space-x-4">
        <Button onClick={handleSave}>
          Save
        </Button>
        {showSavedMessage && <span className="text-green-500">Saved!</span>}
      </div>
      <div className="space-y-2">
        <Label>Theme</Label>
        <ThemeSwitcher />
      </div>
    </div>
  );
};

export default Settings;