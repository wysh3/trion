import React, { useState, useEffect } from 'react';
import { useSettingsStore } from '../hooks/useSettingsStore';
import { useImageStore } from '../hooks/useImageStore';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Label } from './ui/Label';
import ThemeSwitcher from './ThemeSwitcher';
import ImageUploader from './ImageUploader';

const Settings = () => {
  const { apiKey, setApiKey } = useSettingsStore();
  const { defaultUserImageUrl, setDefaultUserImageUrl } = useImageStore();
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
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Settings</h1>
      
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground">API Key</h2>
        <div className="space-y-2">
          <Label htmlFor="api-key">OpenRouter API Key</Label>
          <Input
            id="api-key"
            type="password"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="bg-input"
          />
        </div>
        <div className="flex items-center space-x-4">
          <Button onClick={handleSave}>
            Save
          </Button>
          {showSavedMessage && <span className="text-sm text-green-500">API Key Saved!</span>}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Default Image</h2>
        {defaultUserImageUrl ? (
          <div className="space-y-2">
            <img src={defaultUserImageUrl} alt="Default User" className="rounded-lg w-full shadow-md" />
            <Button variant="outline" onClick={() => setDefaultUserImageUrl(null)}>Clear Default Image</Button>
          </div>
        ) : (
          <ImageUploader
            onImageUpload={setDefaultUserImageUrl}
            label="Upload your default photo"
          />
        )}
      </div>

      <div className="space-y-2">
        <Label>Theme</Label>
        <ThemeSwitcher />
      </div>
    </div>
  );
};

export default Settings;