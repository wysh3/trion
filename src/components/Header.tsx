import React from 'react';
import { Settings, ArrowLeft } from 'lucide-react';
import { useImageStore } from '../hooks/useImageStore';
import { Button } from './ui/Button';

const Header: React.FC = () => {
  const { view, setView } = useImageStore();

  return (
    <header className="flex items-center justify-between p-4 border-b">
      {view === 'settings' ? (
        <Button variant="ghost" size="icon" onClick={() => setView('main')}>
          <ArrowLeft className="h-6 w-6" />
        </Button>
      ) : (
        <div />
      )}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-800">Trion</h1>
        <p className="text-sm text-gray-500">Virtual Try-On Assistant</p>
      </div>
      {view === 'main' ? (
        <Button variant="ghost" size="icon" onClick={() => setView('settings')}>
          <Settings className="h-6 w-6" />
        </Button>
      ) : (
        <div />
      )}
    </header>
  );
};

export default Header;