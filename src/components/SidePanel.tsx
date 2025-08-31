import React, { useEffect } from 'react';
import { useImageStore } from '../hooks/useImageStore';
import { useSettingsStore } from '../hooks/useSettingsStore';
import Header from './Header';
import ImageUploader from './ImageUploader';
import ResultDisplay from './ResultDisplay';
import Settings from './Settings';
import { generateTryOnImage } from '../services/openRouter';
import { Button } from './ui/Button';

const SidePanel: React.FC = () => {
  const { view, garmentImageUrl, userImageUrl, setGarmentImageUrl, isLoading, error, clearImages } = useImageStore();
  const { apiKey, theme } = useSettingsStore();

  useEffect(() => {
    const applyTheme = () => {
      const root = window.document.documentElement;
      root.classList.remove('light', 'dark');

      if (theme === 'automatic') {
        const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        root.classList.add(systemTheme);
      } else {
        root.classList.add(theme);
      }
    };

    applyTheme();

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', applyTheme);

    return () => {
      mediaQuery.removeEventListener('change', applyTheme);
    };
  }, [theme]);

  useEffect(() => {
    chrome.storage.local.get(['garmentImageUrl'], (data) => {
      if (data.garmentImageUrl) setGarmentImageUrl(data.garmentImageUrl);
    });
  }, [setGarmentImageUrl]);

  const handleGenerateClick = () => {
    if (garmentImageUrl && userImageUrl && apiKey) {
      generateTryOnImage(garmentImageUrl, userImageUrl, apiKey);
    } else {
      alert('Please provide an API key, right-click a garment, and upload your photo.');
    }
  };

  return (
    <div className="p-4 flex flex-col h-screen bg-background font-sans">
      <Header />
      {view === 'main' ? (
        <>
          <div className="flex-grow overflow-y-auto py-4 px-1">
            {garmentImageUrl && (
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-foreground">Garment to Try:</h3>
                <img src={garmentImageUrl} alt="Garment" className="mt-2 rounded-lg w-full shadow-md" />
              </div>
            )}
            
            {userImageUrl && (
              <div className="mb-4">
                <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold text-foreground">Your Photo:</h3>
                    <Button variant="link" onClick={clearImages}>Clear</Button>
                </div>
                <img src={userImageUrl} alt="User" className="mt-2 rounded-lg w-full shadow-md" />
              </div>
            )}

            {!userImageUrl && <ImageUploader />}
            
            {error && (
                <div className="mt-4 p-3 bg-destructive border border-destructive text-destructive-foreground rounded-md">
                    <p className="font-bold">Error:</p>
                    <p className="text-sm">{error}</p>
                </div>
            )}

            <ResultDisplay />
          </div>
          <div className="mt-auto pt-4 border-t bg-background -mx-4 px-4 pb-4">
            {garmentImageUrl && userImageUrl && (
              <Button
                onClick={handleGenerateClick}
                disabled={isLoading || !apiKey}
                className="w-full"
              >
                {isLoading ? 'Creating Magic...' : 'Generate Try-On'}
              </Button>
            )}
          </div>
        </>
      ) : (
        <Settings />
      )}
    </div>
  );
};

export default SidePanel;