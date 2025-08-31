import React, { useEffect, useState } from 'react';
import { useImageStore } from '../hooks/useImageStore';
import { useSettingsStore } from '../hooks/useSettingsStore';
import Header from './Header';
import ImageUploader from './ImageUploader';
import ResultDisplay from './ResultDisplay';
import Settings from './Settings';
import { generateTryOnImage } from '../services/openRouter';
import { Button } from './ui/Button';
import { Input } from './ui/Input';

const SidePanel: React.FC = () => {
  const {
    view,
    garmentImageUrl,
    userImageUrl,
    defaultUserImageUrl,
    setUserImageUrl,
    setGarmentImageUrl,
    isLoading,
    error,
    clearImages
  } = useImageStore();
  const { apiKey, theme } = useSettingsStore();
  const [prompt, setPrompt] = useState('');

  useEffect(() => {
    const applyTheme = () => {
      const root = window.document.documentElement;
      root.classList.remove('light', 'dark');
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      root.classList.add(theme === 'automatic' ? systemTheme : theme);
    };
    applyTheme();
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', applyTheme);
    return () => mediaQuery.removeEventListener('change', applyTheme);
  }, [theme]);

  useEffect(() => {
    chrome.storage.local.get(['garmentImageUrl'], (data) => {
      if (data.garmentImageUrl) {
        setGarmentImageUrl(data.garmentImageUrl);
        chrome.storage.local.remove('garmentImageUrl');
      }
    });
  }, [setGarmentImageUrl]);

  const handleGenerateClick = () => {
    const imageToUse = userImageUrl || defaultUserImageUrl;
    if (garmentImageUrl && imageToUse && apiKey) {
      generateTryOnImage(garmentImageUrl, imageToUse, apiKey, prompt);
    } else {
      alert('Please provide an API key, a garment, and a user image.');
    }
  };

  const finalUserImageUrl = userImageUrl || defaultUserImageUrl;

  return (
    <div className="flex flex-col h-screen bg-background font-sans text-foreground">
      <Header />
      {view === 'main' ? (
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {garmentImageUrl && (
              <div>
                <h3 className="text-lg font-semibold">Garment</h3>
                <img src={garmentImageUrl} alt="Garment" className="mt-2 rounded-lg w-full shadow-md" />
              </div>
            )}
            
            {finalUserImageUrl && (
              <div>
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Your Photo</h3>
                  {userImageUrl && <Button variant="link" onClick={clearImages}>Clear</Button>}
                </div>
                <img src={finalUserImageUrl} alt="User" className="mt-2 rounded-lg w-full shadow-md" />
              </div>
            )}

            {!finalUserImageUrl && (
              <ImageUploader
                onImageUpload={setUserImageUrl}
                label="Drag & drop your photo here, or click to select a file."
              />
            )}
            
            {error && (
              <div className="p-3 bg-destructive/20 border border-destructive/50 rounded-md text-destructive-foreground">
                <p className="font-bold">Error:</p>
                <p className="text-sm">{error}</p>
              </div>
            )}

            <ResultDisplay />
          </div>
          
          <div className="p-4 border-t border-border bg-background">
            <div className="relative">
              <Input
                placeholder="Enter a prompt... (e.g. 'make the shirt blue')"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="pr-24"
              />
              <Button
                onClick={handleGenerateClick}
                disabled={isLoading || !apiKey || !garmentImageUrl || !finalUserImageUrl}
                className="absolute right-1 top-1/2 -translate-y-1/2"
              >
                {isLoading ? '...' : 'Trion'}
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <Settings />
      )}
    </div>
  );
};

export default SidePanel;