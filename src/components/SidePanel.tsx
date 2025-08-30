import React, { useEffect, useState } from 'react';
import { useImageStore } from '../hooks/useImageStore';
import Header from './Header';
import ImageUploader from './ImageUploader';
import ResultDisplay from './ResultDisplay';
import { generateTryOnImage } from '../services/openRouter';

const SidePanel: React.FC = () => {
  const { garmentImageUrl, userImageUrl, setGarmentImageUrl, isLoading, error, clearImages } = useImageStore();
  const [apiKey, setApiKey] = useState('');

  useEffect(() => {
    chrome.storage.local.get(['garmentImageUrl', 'trionApiKey'], (data) => {
      if (data.garmentImageUrl) setGarmentImageUrl(data.garmentImageUrl);
      if (data.trionApiKey) setApiKey(data.trionApiKey);
    });
  }, [setGarmentImageUrl]);

  const handleApiKeyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newApiKey = e.target.value;
    setApiKey(newApiKey);
    chrome.storage.local.set({ trionApiKey: newApiKey });
  };

  const handleGenerateClick = () => {
    if (garmentImageUrl && userImageUrl && apiKey) {
      generateTryOnImage(garmentImageUrl, userImageUrl, apiKey);
    } else {
      alert('Please provide an API key, right-click a garment, and upload your photo.');
    }
  };

  return (
    <div className="p-4 flex flex-col h-screen bg-gray-50 font-sans">
      <Header />
      <div className="flex-grow overflow-y-auto py-4 px-1">
        {garmentImageUrl && (
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-700">Garment to Try:</h3>
            <img src={garmentImageUrl} alt="Garment" className="mt-2 rounded-lg w-full shadow-md" />
          </div>
        )}
        
        {userImageUrl && (
          <div className="mb-4">
            <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-700">Your Photo:</h3>
                <button onClick={clearImages} className="text-sm text-blue-600 hover:underline">Clear</button>
            </div>
            <img src={userImageUrl} alt="User" className="mt-2 rounded-lg w-full shadow-md" />
          </div>
        )}

        {!userImageUrl && <ImageUploader />}
        
        {error && (
            <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md">
                <p className="font-bold">Error:</p>
                <p className="text-sm">{error}</p>
            </div>
        )}

        <ResultDisplay />
      </div>
      <div className="mt-auto pt-4 border-t bg-white -mx-4 px-4 pb-4">
        <div className="space-y-2">
            <label htmlFor="api-key" className="text-sm font-medium text-gray-600">OpenRouter API Key</label>
            <input
                id="api-key"
                type="password"
                value={apiKey}
                onChange={handleApiKeyChange}
                placeholder="Paste your key here (it's saved locally)"
                className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
            />
        </div>
        {garmentImageUrl && userImageUrl && (
          <button
            onClick={handleGenerateClick}
            disabled={isLoading || !apiKey}
            className="w-full mt-4 p-2.5 font-bold text-lg bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            {isLoading ? 'Creating Magic...' : 'Generate Try-On'}
          </button>
        )}
      </div>
    </div>
  );
};

export default SidePanel;