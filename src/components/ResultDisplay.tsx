import React, { useState } from 'react';
import { Download, ZoomIn } from 'lucide-react';
import { useImageStore } from '../hooks/useImageStore';
import { Button } from './ui/Button';
import ImageViewer from './ImageViewer';

const ResultDisplay: React.FC = () => {
  const { resultImageUrl, isLoading } = useImageStore();
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (resultImageUrl) {
      const link = document.createElement('a');
      link.href = resultImageUrl;
      link.download = 'trion-try-on.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleImageClick = () => {
    setIsViewerOpen(true);
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-40 bg-muted/20 rounded-lg border border-dashed border-border p-6">
        <div className="flex flex-col items-center space-y-3">
          <div className="flex space-x-2">
            <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
          <p className="text-muted-foreground text-sm font-medium">Processing your image...</p>
        </div>
      </div>
    );
  }

  if (!resultImageUrl) {
    return (
      <div className="flex items-center justify-center min-h-40 bg-muted/10 rounded-lg border border-dashed border-border">
        <p className="text-muted-foreground text-sm">Your try-on result will appear here</p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-2 animate-fade-in">
        <div className="flex justify-start">
          <div className="w-full max-w-[320px] mx-auto">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-sm font-semibold text-muted-foreground">Result</h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleDownload}
                className="h-6 w-6"
                title="Download"
              >
                <Download className="h-3 w-3" />
              </Button>
            </div>
            <div
              className="relative group cursor-pointer rounded-lg shadow-lg overflow-hidden"
              onClick={handleImageClick}
            >
              <img
                src={resultImageUrl}
                alt="Generated try-on"
                className="w-full h-auto max-h-80 object-contain transition-transform group-hover:scale-105 duration-300"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <ZoomIn className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <ImageViewer
        isOpen={isViewerOpen}
        onClose={() => setIsViewerOpen(false)}
        imageUrl={resultImageUrl}
        alt="Generated try-on result"
      />
    </>
  );
};

export default ResultDisplay;