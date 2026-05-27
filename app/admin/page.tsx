"use client"
import React, { useEffect, useState } from 'react';
import { ThemeProvider, useTheme } from '../Utils/Theme/ThemeProvider';
import Sidebar from '../Components/SideBar';
import Navbar from '../Components/Navbar';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <ThemeAppContent />
    </ThemeProvider>
  );
};

const ThemeAppContent: React.FC = () => {

  const [isBlurred, setIsBlurred] = useState<boolean>(false);

  // Function to toggle blur state
  const toggleBlur = () => {
    setIsBlurred(!isBlurred);
  };


  const { theme } = useTheme();

  return (
    <div style={{ background: theme.background, color: theme.text, minHeight: '100vh', padding: '0px' }}>
      <Navbar toggleBlur={toggleBlur} />
      <Sidebar />
    </div>
  );
};

export default App;
