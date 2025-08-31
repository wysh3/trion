import React from 'react';
import { Settings, ArrowLeft } from 'lucide-react';
import { useImageStore } from '../hooks/useImageStore';
import { Button } from './ui/Button';

const Header: React.FC = () => {
  const { view, setView } = useImageStore();

  return (
    <header className="flex items-center justify-between p-2">
      {view === 'settings' ? (
        <Button variant="ghost" size="icon" onClick={() => setView('main')}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
      ) : (
        <div className="w-9" /> // Placeholder for spacing
      )}
      <div className="text-center">
        <h1 className="text-xl font-bold tracking-tight text-foreground">Trion</h1>
      </div>
      {view === 'main' ? (
        <Button variant="ghost" size="icon" onClick={() => setView('settings')}>
          <Settings className="h-5 w-5" />
        </Button>
      ) : (
        <div className="w-9" /> // Placeholder for spacing
      )}
    </header>
  );
};

export default Header;