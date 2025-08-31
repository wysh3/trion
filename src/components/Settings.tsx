import React, { useState, useEffect } from 'react';
import { useImageStore } from '../hooks/useImageStore';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Label } from './ui/Label';
import ThemeSwitcher from './ThemeSwitcher';
import ImageUploader from './ImageUploader';
import { useSettingsStore } from '../hooks/useSettingsStore';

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
    <div className="flex-1 overflow-y-auto p-4 space-y-8">
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-2">API Key</h2>
        <div className="space-y-3">
          <div className="space-y-1">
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
            <Button onClick={handleSave} size="sm">
              Save Key
            </Button>
            {showSavedMessage && <span className="text-sm text-green-500 animate-pulse">Saved!</span>}
          </div>
        </div>
      </div>
      
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-2">Default Image</h2>
        {defaultUserImageUrl ? (
          <div className="space-y-2">
            <img src={defaultUserImageUrl} alt="Default User" className="rounded-lg w-32 h-32 object-cover shadow-md" />
            <Button variant="outline" size="sm" onClick={() => setDefaultUserImageUrl(null)}>
              Clear Default Image
            </Button>
          </div>
        ) : (
          <ImageUploader
            onImageUpload={setDefaultUserImageUrl}
            label="Upload your default photo"
          />
        )}
      </div>

      <div>
        <h2 className="text-lg font-semibold text-foreground mb-2">Theme</h2>
        <ThemeSwitcher />
      </div>

    </div>
  );
};

export default Settings;