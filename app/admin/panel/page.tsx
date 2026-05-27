/* eslint-disable */
"use client"
import React, { useEffect, useState } from 'react';
// You can likely delete panel.css now as we are using Tailwind for the layout
import "./panel.css" 
import Navbar from '@/app/Components/Navbar';
import SideMenu from '@/app/Components/SideMenu/SideMenu';
import { ThemeProvider, useTheme } from '@/app/Utils/Theme/ThemeProvider';
import DataTable from '../tables/DataTable';
import UsersTable from '../tables/UsersTable';
import { Dashboard } from '@/app/dashboard/Dashboard';
import { getAuthUser, isAdminUser } from '@/app/Utils/auth';
import { useRouter } from 'next/navigation';
import PlatformConfig from '../pages/Platform/PlatfromConfig';
import Models from '../pages/ModelConfig/Models';

const App: React.FC = () => {
    return (
        <ThemeProvider>
            <ThemeAppContent />
        </ThemeProvider>
    );
};

const ThemeAppContent: React.FC = () => {
    const { theme } = useTheme();
    const [selectedPage, setSelectedPage] = useState<string>('Dashboard');
    const [isBlurred, setIsBlurred] = useState<boolean>(false);
    const [authReady, setAuthReady] = useState(false);
    const router = useRouter();

    const toggleBlur = () => {
        setIsBlurred(!isBlurred);
    };

    useEffect(() => {
        const user = getAuthUser();
        if (!user) {
            router.replace('/login');
            return;
        }
        if (!isAdminUser(user)) {
            router.replace('/chat');
            return;
        }
        setAuthReady(true);
    }, [router]); 

    if (!authReady) {
        return (
            <div className="flex min-h-screen items-center justify-center text-sm" style={{ background: theme.background, color: theme.text }}>
                Verifying access...
            </div>
        );
    }

    const handleMenuClick = (page: string) => {
        setSelectedPage(page);
    };

    const links = [
        { name: "Dashboard", component: <Dashboard key="dashboard" /> },
        { name: "Manage Data", component: <DataTable key="data" /> },
        { name: "Manage Users", component: <UsersTable key="users" /> },
        { name: "Platform Config", component: <PlatformConfig key="platform" /> },
        { name: "Models Config", component: <Models /> },
    ];

    return (
        <div className="flex min-h-screen flex-col transition-colors duration-300" style={{ background: theme.background }}>
            <Navbar toggleBlur={toggleBlur} />
            
            {/* FIX: Replaced panel.css classes with Responsive Tailwind */}
            {/* Mobile: flex-col (Stacked) | Desktop: flex-row (Side-by-side) */}
            <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-4 p-4 lg:flex-row lg:gap-8 lg:p-6">
                
                {/* Side Menu Wrapper (Scrollable row on mobile, fixed column on desktop) */}
                <div className="w-full shrink-0 lg:w-64">
                    <SideMenu onMenuClick={handleMenuClick} links={links} />
                </div>
                
                {/* Content Wrapper */}
                <div className="flex-1 min-w-0">
                    {links.map((link) => selectedPage === link.name && link.component)}
                </div>
                
            </div>
        </div>
    );
};

export default App;
