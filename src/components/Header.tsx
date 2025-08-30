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
        <div className="w-10" />
      )}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-foreground">Trion</h1>
        <p className="text-sm text-muted-foreground">Virtual Try-On Assistant</p>
      </div>
      {view === 'main' ? (
        <Button variant="ghost" size="icon" onClick={() => setView('settings')}>
          <Settings className="h-6 w-6" />
        </Button>
      ) : (
        <div className="w-10" />
      )}
    </header>
  );
};

export default Header;