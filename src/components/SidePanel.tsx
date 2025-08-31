import React, { useEffect, useState } from 'react';
import { useImageStore } from '../hooks/useImageStore';
import { useSettingsStore } from '../hooks/useSettingsStore';
import Header from './Header';
import ImageUploader from './ImageUploader';
import ResultDisplay from './ResultDisplay';
import Settings from './Settings';
import Setup from './Setup';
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
    clearImages,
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
  const needsSetup = !apiKey || !finalUserImageUrl;

  const renderContent = () => {
    if (view === 'settings') {
      return <Settings />;
    }
    if (needsSetup) {
      return <Setup />;
    }
    return (
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 flex flex-col p-4 space-y-4">
          <div className="grid grid-cols-2 gap-4 flex-shrink-0">
            {garmentImageUrl ? (
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground">Garment</h3>
                <img src={garmentImageUrl} alt="Garment" className="mt-1 rounded-md w-full aspect-square object-cover" />
              </div>
            ) : <div></div>}
            
            {finalUserImageUrl && (
              <div>
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-semibold text-muted-foreground">Your Photo</h3>
                  {userImageUrl && <Button variant="link" size="sm" onClick={clearImages} className="h-auto p-0">Clear</Button>}
                </div>
                <img src={finalUserImageUrl} alt="User" className="mt-1 rounded-md w-full aspect-square object-cover" />
              </div>
            )}
          </div>

          {!finalUserImageUrl && (
            <ImageUploader
              onImageUpload={setUserImageUrl}
              label="Drag & drop your photo here, or click to select a file."
            />
          )}
          
          {error && (
            <div className="p-3 bg-destructive/20 border border-destructive/50 rounded-md text-destructive-foreground text-sm">
              <p className="font-bold mb-1">Error:</p>
              <p>{error}</p>
            </div>
          )}
          
          <div className="flex-1 min-h-0">
            <ResultDisplay />
          </div>
        </div>
        
        <div className="p-4 border-t border-border bg-background">
          <div className="relative">
            <Input
              placeholder="A blue shirt, a red dress..."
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
    );
  };

  return (
    <div className="flex flex-col h-screen bg-background font-sans text-foreground">
      <Header />
      {renderContent()}
    </div>
  );
};

export default SidePanel;