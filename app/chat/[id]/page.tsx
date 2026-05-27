"use client"
import React, { useEffect, useState } from 'react';
import "@/app/Utils/NavLinks/styles.css"
import { ThemeProvider, useTheme } from '@/app/Utils/Theme/ThemeProvider';
import Navbar from '@/app/Components/Navbar';
import SideBarr from '../Components/MenuBtn/MenuBtn';
import Chat from '../Components/Chat/Chat';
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
    const shellBg = isDark ? '#202123' : theme.background;
    const [isBlurred, setIsBlurred] = useState<boolean>(false);

    // Function to toggle blur state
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
            <div className="flex min-h-screen items-center justify-center text-sm" style={{ background: shellBg, color: theme.text }}>
                Restoring your session...
            </div>
        );
    }

    return (
        <div className="relative min-h-dvh" style={{ zIndex: '0', background: shellBg }}>
            <Navbar toggleBlur={toggleBlur} />
            <div
                className={`blurred-content ${isBlurred ? 'blur' : ''} flex h-[calc(100dvh-60px)] p-0`}
                style={{ background: shellBg, color: theme.text, zIndex: '0' }}
            >
                <SideBarr />
                <Chat theme={theme} />
            </div>
        </div>
    );
};

export default App;
