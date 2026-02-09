import React, { createContext, useContext, useState } from 'react';

const ShareContext = createContext();

export const useShare = () => {
  const context = useContext(ShareContext);
  if (!context) {
    throw new Error('useShare must be used within a ShareProvider');
  }
  return context;
};

export const ShareProvider = ({ children }) => {
  const [shareFunction, setShareFunction] = useState(null);

  const value = {
    shareFunction,
    setShareFunction,
  };

  return (
    <ShareContext.Provider value={value}>
      {children}
    </ShareContext.Provider>
  );
}; 