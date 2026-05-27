"use client"
import React, { useEffect, useState } from 'react';
import { ThemeProvider, useTheme } from '../Utils/Theme/ThemeProvider';
import Navbar from '../Components/Navbar';
import Chat from './Components/Chat/Chat';
import SideBarr from './Components/MenuBtn/MenuBtn';
import "@/app/Utils/NavLinks/styles.css"
import { getAuthUser } from '@/app/Utils/auth';
import { useRouter } from 'next/navigation';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <ThemeAppContent />
    </ThemeProvider>
  );
};

const ThemeAppContent: React.FC = () => {
  const [authReady, setAuthReady] = useState(false);
  const { theme } = useTheme();
  const router = useRouter();
  const isDark = theme.text === '#FFFFFF';

  // Set to match Chat's default background so it flows seamlessly
  const shellBg = isDark ? '#202123' : '#ffffff';
  const [isBlurred, setIsBlurred] = useState<boolean>(false);

  const toggleBlur = () => {
    setIsBlurred(!isBlurred);
  };

  useEffect(() => {
    const user = getAuthUser();
    if (!user) {
      router.replace('/login');
      return;
    }
    setAuthReady(true);
  }, [router]);

  if (!authReady) {
    return (
      <div className="flex min-h-screen items-center justify-center" style={{ background: shellBg, color: theme.text }}>
        Restoring your session...
      </div>
    );
  }

  return (
    <div
      className="relative flex h-[100dvh] w-full flex-col overflow-hidden transition-colors duration-300"
      style={{ background: shellBg }}
    >
      <Navbar toggleBlur={toggleBlur} />

      <div
        className={`relative flex min-h-0 flex-1 overflow-hidden transition-all duration-300 ${isBlurred ? 'blur-sm' : ''}`}
        style={{ background: shellBg, color: theme.text }}
      >
        {/* The Sidebar Component */}
        <SideBarr />

        {/* The Main Chat Component */}
        <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <Chat theme={theme} />
        </main>
      </div>
    </div>
  );
};

export default App;
