import React, { createContext, useContext, useState } from 'react';

const FastPreviewContext = createContext();

export const FastPreviewProvider = ({ children }) => {
  const [isFastPreviewMode, setIsFastPreviewMode] = useState(false);

  return (
    <FastPreviewContext.Provider value={{ isFastPreviewMode, setIsFastPreviewMode }}>
      {children}
    </FastPreviewContext.Provider>
  );
};

export const useFastPreview = () => {
  const context = useContext(FastPreviewContext);
  if (!context) {
    throw new Error('useFastPreview must be used within a FastPreviewProvider');
  }
  return context;
}; 