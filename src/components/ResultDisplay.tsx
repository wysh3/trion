import React from 'react';
import { useImageStore } from '../hooks/useImageStore';

const ResultDisplay: React.FC = () => {
  const { resultImageUrl, isLoading } = useImageStore();

  if (isLoading) {
    return <div className="mt-4 text-center">Generating your image...</div>;
  }

  if (!resultImageUrl) {
    return null;
  }

  return (
    <div className="mt-4">
      <h3 className="text-lg font-semibold">Your Virtual Try-On:</h3>
      <img src={resultImageUrl} alt="Generated try-on" className="mt-2 rounded-lg w-full" />
    </div>
  );
};

export default ResultDisplay;