import React from 'react';
import { Download } from 'lucide-react';
import { useImageStore } from '../hooks/useImageStore';
import { Button } from './ui/Button';

const LoadingSpinner: React.FC = () => (
  <div className="flex justify-center items-center p-8">
    <div className="w-10 h-10 border-4 border-border border-t-primary rounded-full animate-spin"></div>
  </div>
);

const ResultDisplay: React.FC = () => {
  const { resultImageUrl, isLoading } = useImageStore();

  const handleDownload = () => {
    if (resultImageUrl) {
      const link = document.createElement('a');
      link.href = resultImageUrl;
      link.download = 'trion-try-on.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  if (isLoading) {
    return (
      <div className="text-center space-y-2">
        <LoadingSpinner />
        <p className="text-muted-foreground animate-pulse">Creating your virtual try-on...</p>
      </div>
    );
  }

  if (!resultImageUrl) {
    return null;
  }

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Result</h3>
        <Button variant="outline" size="icon" onClick={handleDownload}>
          <Download className="h-4 w-4" />
        </Button>
      </div>
      <img src={resultImageUrl} alt="Generated try-on" className="rounded-lg w-full shadow-lg" />
    </div>
  );
};

export default ResultDisplay;