import React, { useEffect } from "react";
import { useImageStore } from "../hooks/useImageStore";
import { generateImage } from "../services/openRouter";
import Header from "./Header";
import ImageUploader from "./ImageUploader";
import ResultDisplay from "./ResultDisplay";

const SidePanel: React.FC = () => {
  const { garmentImageUrl, userImageUrl, setGarmentImageUrl } = useImageStore();

  useEffect(() => {
    const listener = (message: any) => {
      if (message.name === "trion-image") {
        setGarmentImageUrl(message.data.value);
      }
    };
    chrome.runtime.onMessage.addListener(listener);
    return () => {
      chrome.runtime.onMessage.removeListener(listener);
    };
  }, [setGarmentImageUrl]);

  const handleGenerate = () => {
    if (garmentImageUrl && userImageUrl) {
      generateImage(garmentImageUrl, userImageUrl);
    }
  };

  return (
    <div className="w-full h-full flex flex-col">
      <Header />
      <div className="flex-grow p-4">
        {garmentImageUrl && (
          <div className="mb-4">
            <h2 className="text-lg font-medium text-gray-900">Garment Image</h2>
            <img src={garmentImageUrl} alt="Garment" className="w-full" />
          </div>
        )}
        <ImageUploader />
        <button
          onClick={handleGenerate}
          disabled={!garmentImageUrl || !userImageUrl}
          className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 disabled:bg-gray-400"
        >
          Generate
        </button>
        <ResultDisplay />
      </div>
    </div>
  );
};

export default SidePanel;