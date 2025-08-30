import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center p-4 border-b">
      <h1 className="text-2xl font-bold text-gray-800">Trion</h1>
      <p className="text-sm text-gray-500">Virtual Try-On Assistant</p>
    </header>
  );
};

export default Header;