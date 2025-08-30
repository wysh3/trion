import React from 'react';
import { useImageStore } from '../hooks/useImageStore';

const LoadingSpinner: React.FC = () => (
  <div className="flex justify-center items-center p-8">
    <div className="w-10 h-10 border-4 border-border border-t-primary rounded-full animate-spin"></div>
  </div>
);

const ResultDisplay: React.FC = () => {
  const { resultImageUrl, isLoading } = useImageStore();

  if (isLoading) {
    return (
        <div className="mt-4 text-center">
            <LoadingSpinner />
            <p className="text-muted-foreground">Creating your virtual try-on...</p>
        </div>
    );
  }

  if (!resultImageUrl) {
    return null;
  }

  return (
    <div className="mt-4 animate-fade-in">
      <h3 className="text-lg font-semibold text-foreground">Your Virtual Try-On:</h3>
      <img src={resultImageUrl} alt="Generated try-on" className="mt-2 rounded-lg w-full shadow-lg" />
    </div>
  );
};

export default ResultDisplay;