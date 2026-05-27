import React, { useEffect } from 'react';
import './SideBar.css';
import { useTheme } from '@/app/Utils/Theme/ThemeProvider';

const Sidebar: React.FC = () => {
    const { theme } = useTheme();

    // useEffect(() => {
    //     console.log("Actual hover value:", theme.hover); // Log the actual hover value
    // }, [theme.hover]);

    return (
        <div className="sidebar" style={{ background: theme.primary, color: theme.text }}>
            <div className="menu-item" style={{ '--hover': theme.hover } as React.CSSProperties}>
                <p>New Chat</p>
            </div>
            {/* Add more menu items as needed */}
        </div>
    );
};

export default Sidebar;

