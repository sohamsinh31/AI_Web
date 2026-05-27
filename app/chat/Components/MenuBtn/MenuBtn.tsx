import React, { useEffect, useState } from 'react';
import { IconButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import SideBox from '@/app/chat/Components/SideBox/SideBox';
import { useTheme } from '@/app/Utils/Theme/ThemeProvider';

const MOBILE_BREAKPOINT = 1024;

const SideBarr = () => {
    const { theme } = useTheme();
    const isDark = theme.text === '#FFFFFF';
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleWindowSizeChange = () => {
            if (typeof window !== 'undefined') {
                const mobile = window.innerWidth <= MOBILE_BREAKPOINT;
                setIsMobile(mobile);
                // Auto-close sidebar on mobile load
                if (mobile) {
                    setIsSidebarOpen(false);
                }
            }
        };

        if (typeof window !== 'undefined') {
            handleWindowSizeChange();
            window.addEventListener('resize', handleWindowSizeChange);
            return () => {
                window.removeEventListener('resize', handleWindowSizeChange);
            };
        }
    }, []);

    const toggleSidebar = () => {
        setIsSidebarOpen((prev) => !prev);
    };

    // Calculate dynamic width based on device and state
    const sideWidth = isMobile
        ? (isSidebarOpen ? '100%' : '0px')
        : (isSidebarOpen ? '260px' : '56px');

    return (
        <>
            {/* Mobile Floating Menu Button */}
            {isMobile && !isSidebarOpen && (
                // FIX: Changed to fixed, matching Navbar height (60px), and perfectly centering the button vertically
                <div className="fixed left-3 top-0 z-[110] flex h-[60px] items-center">
                    <IconButton
                        style={{ color: theme.text, background: isDark ? '#2b2b2b' : theme.primary }}
                        onClick={toggleSidebar}
                        size="small"
                        className="shadow-md border border-black/5 dark:border-white/5"
                    >
                        <MenuIcon fontSize="small" />
                    </IconButton>
                </div>
            )}

            {/* Sidebar Container */}
            {/* FIX: Increased z-index to 120 so the open menu overlays the chat */}
            <div
                className={`relative flex h-full flex-col overflow-hidden transition-all duration-300 ${isMobile ? 'absolute left-0 top-0 z-[120]' : ''}`}
                style={{
                    width: sideWidth,
                    minWidth: sideWidth,
                    background: isSidebarOpen ? (isDark ? '#171717' : theme.forth) : 'transparent',
                    borderRight: isSidebarOpen && !isMobile ? (isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.08)') : 'none'
                }}
            >
                {/* Header Toggle Button Container */}
                <div className={`flex w-full items-center p-2 ${isSidebarOpen ? 'justify-end' : 'justify-center'}`}>
                    {(!isMobile || isSidebarOpen) && (
                        <IconButton
                            style={{ color: theme.text, background: isDark ? '#2b2b2b' : 'transparent' }}
                            onClick={toggleSidebar}
                            size={isMobile ? "small" : "medium"}
                        >
                            {isMobile && isSidebarOpen ? <CloseIcon fontSize="small" /> : <MenuIcon />}
                        </IconButton>
                    )}
                </div>

                {/* Content Box */}
                <div className="flex-1 overflow-hidden">
                    <SideBox
                        isSidebarOpen={isSidebarOpen}
                        isMobile={isMobile}
                        onNavigate={() => isMobile && setIsSidebarOpen(false)}
                    />
                </div>
            </div>
        </>
    );
};

export default SideBarr;