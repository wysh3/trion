import React from "react";
import { useImageStore } from "../hooks/useImageStore";

const ResultDisplay: React.FC = () => {
  const { resultImageUrl, isLoading, error } = useImageStore();

  return (
    <div className="p-4">
      {isLoading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {resultImageUrl && (
        <div>
          <h2 className="text-lg font-medium text-gray-900">Result</h2>
          <div className="mt-2">
            <img src={resultImageUrl} alt="Result" className="w-full" />
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultDisplay;