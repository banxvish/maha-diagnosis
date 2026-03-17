import React, { createContext, useContext, useState, useEffect } from 'react';

interface ElderContextType {
  isElderMode: boolean;
  toggleElderMode: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const ElderContext = createContext<ElderContextType>({
  isElderMode: false,
  toggleElderMode: () => {},
  isDarkMode: false,
  toggleDarkMode: () => {},
});

export const ElderProvider = ({ children }: { children: React.ReactNode }) => {
  const [isElderMode, setIsElderMode] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleElderMode = () => setIsElderMode(!isElderMode);
  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode]);

  return (
    <ElderContext.Provider value={{ isElderMode, toggleElderMode, isDarkMode, toggleDarkMode }}>
      <div className={isElderMode ? 'elder-mode' : ''}>
        {children}
      </div>
    </ElderContext.Provider>
  );
};

export const useElder = () => useContext(ElderContext);
