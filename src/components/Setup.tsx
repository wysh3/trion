import React, { useState, useEffect, useCallback } from 'react';
import { useSettingsStore } from '../hooks/useSettingsStore';
import { useImageStore } from '../hooks/useImageStore';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Label } from './ui/Label';
import ImageUploader from './ImageUploader';
import { KeyRound, HardDriveUpload } from 'lucide-react';

const Setup: React.FC = () => {
  const { apiKey, setApiKey } = useSettingsStore();
  const { userImageUrl, defaultUserImageUrl, setUserImageUrl, setDefaultUserImageUrl } = useImageStore();
  const [apiKeyValue, setApiKeyValue] = useState(apiKey);
  const [showSavedMessage, setShowSavedMessage] = useState(false);

  const finalUserImageUrl = userImageUrl || defaultUserImageUrl;

  const handleSaveKey = () => {
    setApiKey(apiKeyValue);
    setShowSavedMessage(true);
    setTimeout(() => setShowSavedMessage(false), 2000);
  };

  const handleImageUpload = (image: string) => {
    if (!defaultUserImageUrl) {
      setDefaultUserImageUrl(image);
    } else {
      setUserImageUrl(image);
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-background">
      <h2 className="text-2xl font-bold mb-2">Welcome to Trion</h2>
      <p className="text-muted-foreground mb-6 max-w-sm">
        To get started, please provide your OpenRouter API key and upload a photo of yourself.
      </p>

      <div className="w-full max-w-xs space-y-6">
        {!apiKey && (
          <div className="space-y-2 text-left">
            <Label htmlFor="api-key" className="flex items-center">
              <KeyRound className="mr-2 h-4 w-4" />
              OpenRouter API Key
            </Label>
            <Input
              id="api-key"
              type="password"
              placeholder="sk-or-..."
              value={apiKeyValue}
              onChange={(e) => setApiKeyValue(e.target.value)}
            />
            <div className="flex items-center space-x-2 pt-1">
              <Button onClick={handleSaveKey} size="sm" className="w-full">
                Save API Key
              </Button>
              {showSavedMessage && <span className="text-sm text-green-500 animate-pulse">Saved!</span>}
            </div>
          </div>
        )}

        {!finalUserImageUrl && (
          <div className="space-y-2">
             <Label className="flex items-center justify-start">
              <HardDriveUpload className="mr-2 h-4 w-4" />
              Your Photo
            </Label>
            <ImageUploader
              onImageUpload={handleImageUpload}
              label="Drag & drop, click, or paste (Ctrl+V)"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Setup;