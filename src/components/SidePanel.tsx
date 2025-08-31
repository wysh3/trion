import React, { useLayoutEffect, useEffect, useState } from 'react';
import { ZoomIn, Loader } from 'lucide-react';
import { useImageStore } from '../hooks/useImageStore';
import { useSettingsStore } from '../hooks/useSettingsStore';
import Header from './Header';
import ImageUploader from './ImageUploader';
import ResultDisplay from './ResultDisplay';
import Settings from './Settings';
import Setup from './Setup';
import ImageViewer from './ImageViewer';
import { generateTryOnImage } from '../services/openRouter';
import { Button } from './ui/Button';
import { Input } from './ui/Input';

const SidePanel: React.FC = () => {
  const {
    view,
    garmentImageUrl,
    userImageUrl,
    defaultUserImageUrl,
    resultImageUrl,
    isLoading,
    setUserImageUrl,
    setGarmentImageUrl,
    error,
    clearImages,
  } = useImageStore();
  const { apiKey, theme } = useSettingsStore();
  const [prompt, setPrompt] = useState('');
  const [viewerImage, setViewerImage] = useState<string | null>(null);
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  useLayoutEffect(() => {
    // Apply theme synchronously to prevent flash
    const root = window.document.documentElement;
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const appliedTheme = theme === 'automatic' ? systemTheme : theme;
    root.classList.remove('light', 'dark');
    root.classList.add(appliedTheme);
    
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleThemeChange = () => {
      const newSystemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      const newAppliedTheme = theme === 'automatic' ? newSystemTheme : theme;
      root.classList.remove('light', 'dark');
      root.classList.add(newAppliedTheme);
    };
    
    mediaQuery.addEventListener('change', handleThemeChange);
    return () => mediaQuery.removeEventListener('change', handleThemeChange);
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
    if (imageToUse && apiKey) {
      if (!garmentImageUrl && !prompt) {
        alert('Please provide either a garment image or a prompt.');
        return;
      }
      generateTryOnImage(imageToUse, apiKey, prompt, garmentImageUrl || undefined);
    } else {
      alert('Please provide an API key and a user image.');
    }
  };

  const finalUserImageUrl = userImageUrl || defaultUserImageUrl;
  const needsSetup = !apiKey || !finalUserImageUrl;
  const hasResult = !!resultImageUrl;

  const handleImageClick = (imageUrl: string) => {
    setViewerImage(imageUrl);
    setIsViewerOpen(true);
  };

  const renderContent = () => {
    if (view === 'settings') {
      return <Settings />;
    }
    if (needsSetup) {
      return <Setup />;
    }
    return (
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 flex flex-col p-4 space-y-4 overflow-auto">
          <div className="flex gap-4 flex-shrink-0 justify-end flex-wrap">
            {garmentImageUrl ? (
              <div className={`${hasResult ? 'scale-90 origin-center transition-all duration-300' : ''}`}>
                <h3 className="text-sm font-semibold text-muted-foreground mb-1">Garment</h3>
                <div
                  className="relative group cursor-pointer rounded-lg shadow-lg overflow-hidden"
                  onClick={() => handleImageClick(garmentImageUrl)}
                >
                  <img
                    src={garmentImageUrl}
                    alt="Garment"
                    className={`${hasResult ? 'w-20 h-20' : 'w-24 h-24'} object-cover transition-transform group-hover:scale-110 duration-300`}
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <ZoomIn className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
            ) : <div></div>}
            
            {finalUserImageUrl && (
              <div className={`${hasResult ? 'scale-90 origin-center transition-all duration-300' : ''}`}>
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-semibold text-muted-foreground mb-1">Your Photo</h3>
                  {userImageUrl && <Button variant="link" size="sm" onClick={clearImages} className="h-auto p-0 text-xs">Clear</Button>}
                </div>
                <div
                  className="relative group cursor-pointer rounded-lg shadow-lg overflow-hidden"
                  onClick={() => handleImageClick(finalUserImageUrl)}
                >
                  <img
                    src={finalUserImageUrl}
                    alt="User"
                    className={`${hasResult ? 'w-20 h-20' : 'w-24 h-24'} object-cover transition-transform group-hover:scale-110 duration-300`}
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <ZoomIn className="w-5 h-5 text-white" />
                  </div>
                </div>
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
          
          <div className="flex-1 min-h-40 flex items-center justify-center">
            <ResultDisplay />
          </div>
        </div>
        
        <div className="p-4 bg-background">
          <div className="relative">
            <Input
              placeholder="A blue shirt, a red dress..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !(!apiKey || !finalUserImageUrl || isLoading || (!garmentImageUrl && !prompt))) {
                  handleGenerateClick();
                }
              }}
              className="pr-24 rounded-full input-focus-theme pl-4"
            />
            <Button
              onClick={handleGenerateClick}
              disabled={!apiKey || !finalUserImageUrl || isLoading || (!garmentImageUrl && !prompt)}
              className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-2 rounded-full h-9 px-3"
            >
              {isLoading ? (
                <>
                  <Loader className="w-4 h-4 animate-spin" />
                  Generating...
                </>
              ) : (
                'Trion'
              )}
            </Button>
          </div>
        </div>

        <ImageViewer
          isOpen={isViewerOpen}
          onClose={() => setIsViewerOpen(false)}
          imageUrl={viewerImage}
          alt="Uploaded image"
        />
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