import React from "react";

const Header: React.FC = () => {
  return (
    <header className="p-4 border-b">
      <h1 className="text-xl font-bold">Trion</h1>
      <p className="text-sm text-gray-500">
        Virtually try on clothing from any website.
      </p>
    </header>
  );
};

export default Header;