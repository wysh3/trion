import React, { useLayoutEffect, useEffect, useState } from 'react';
import { ZoomIn, Loader, X } from 'lucide-react';
import { useImageStore } from '../hooks/useImageStore';
import { useSettingsStore } from '../hooks/useSettingsStore';
import Header from './Header';
import ImageUploader from './ImageUploader';
import MultiImageUploader from './MultiImageUploader';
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
    garmentImageUrls,
    userImageUrl,
    defaultUserImageUrl,
    isLoading,
    setUserImageUrl,
    setGarmentImageUrls,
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
        setGarmentImageUrls([data.garmentImageUrl]);
        chrome.storage.local.remove('garmentImageUrl');
      }
    });
  }, [setGarmentImageUrls]);

  const handleGenerateClick = () => {
    const imageToUse = userImageUrl || defaultUserImageUrl;
    if (imageToUse && apiKey) {
      if (garmentImageUrls.length === 0 && !prompt) {
        alert('Please provide either garment images or a prompt.');
        return;
      }
      generateTryOnImage(imageToUse, apiKey, prompt, garmentImageUrls.length > 0 ? garmentImageUrls : undefined);
    } else {
      alert('Please provide an API key and a user image.');
    }
  };

  const finalUserImageUrl = userImageUrl || defaultUserImageUrl;
  const needsSetup = !apiKey || !finalUserImageUrl;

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
          <div className="flex flex-wrap items-start gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-sm font-semibold text-muted-foreground">Garments</h3>
                {garmentImageUrls.length > 0 && (
                  <span className="text-xs font-normal text-muted-foreground">
                    ({garmentImageUrls.length})
                  </span>
                )}
              </div>
              <MultiImageUploader
                onImagesChange={setGarmentImageUrls}
                images={garmentImageUrls}
                label=""
                maxFiles={10}
                onImageClick={handleImageClick}
              />
            </div>
            <div className="flex-shrink-0">
              <h3 className="text-sm font-semibold text-muted-foreground mb-1 text-left">Your Photo</h3>
              {finalUserImageUrl ? (
                <div className="relative group rounded-lg overflow-hidden shadow-lg border border-border">
                  <img
                    src={finalUserImageUrl}
                    alt="User"
                    className="w-20 h-20 object-cover"
                  />
                   <button
                    onClick={() => handleImageClick(finalUserImageUrl)}
                    className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                  >
                    <ZoomIn className="w-5 h-5 text-white" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      clearImages();
                    }}
                    className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-background/80 text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center hover:bg-background"
                    aria-label="Remove user photo"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ) : (
                <div className="w-20 h-20">
                  <ImageUploader
                    onImageUpload={setUserImageUrl}
                    label="Your Photo"
                  />
                </div>
              )}
            </div>
          </div>
          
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
                if (e.key === 'Enter' && !(!apiKey || !finalUserImageUrl || isLoading || (garmentImageUrls.length === 0 && !prompt))) {
                  handleGenerateClick();
                }
              }}
              className="pr-24 rounded-full input-focus-theme pl-4"
            />
            <Button
              onClick={handleGenerateClick}
              disabled={!apiKey || !finalUserImageUrl || isLoading || (garmentImageUrls.length === 0 && !prompt)}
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