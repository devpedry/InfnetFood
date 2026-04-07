import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

const lightTheme = {
  background: '#f5f5f5',
  card: '#ffffff',
  text: '#222222',
  subtext: '#666666',
  primary: '#ff6b35',
  border: '#dddddd',
  success: '#2e7d32',
  danger: '#c62828',
};

const darkTheme = {
  background: '#121212',
  card: '#1e1e1e',
  text: '#f5f5f5',
  subtext: '#bdbdbd',
  primary: '#ff8a50',
  border: '#333333',
  success: '#66bb6a',
  danger: '#ef5350',
};

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <ThemeContext.Provider
      value={{
        isDark,
        theme: isDark ? darkTheme : lightTheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemeApp() {
  return useContext(ThemeContext);
}