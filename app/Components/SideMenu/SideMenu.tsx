import React, { useState } from 'react';
import { useTheme } from '../../Utils/Theme/ThemeProvider';

interface LinkProps {
    name: string;
    component: React.ReactNode;
    style?: React.CSSProperties;
}

interface SideMenuProps {
    onMenuClick: (page: string) => void;
    links: LinkProps[];
}

const SideMenu: React.FC<SideMenuProps> = ({ onMenuClick, links }) => {
    const { theme } = useTheme();
    const [activeMenu, setActiveMenu] = useState<string>(links[0].name);

    const isDark = theme.text === '#FFFFFF';

    const handleMenuClick = (page: string) => {
        setActiveMenu(page);
        onMenuClick(page);
    };

    return (
        <div className="flex w-full flex-row flex-wrap gap-2 lg:flex-col lg:rounded-xl lg:p-4 lg:shadow-md" 
             style={{ 
                 // Applies the dark container box ONLY on large screens. 
                 // On mobile, the container is transparent so the pills float cleanly.
                 backgroundColor: typeof window !== 'undefined' && window.innerWidth > 1024 ? theme.primary : 'transparent', 
             }}>
            
            {links.map((val) => {
                const isActive = activeMenu === val.name;
                
                return (
                    <button
                        key={val.name}
                        onClick={() => handleMenuClick(val.name)}
                        className={`flex-auto sm:flex-none whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-medium transition-all lg:text-left ${
                            isActive 
                                ? 'shadow-sm shadow-black/10' 
                                : 'opacity-80 hover:opacity-100 hover:shadow-sm'
                        }`}
                        style={{
                            // Active tab gets the green accent. Inactive tabs get the standard card background.
                            backgroundColor: isActive ? theme.accent : theme.primary,
                            color: theme.text,
                            // Subtle border for inactive tabs to define their shape
                            border: isActive ? '1px solid transparent' : `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`
                        }}
                    >
                        {val.name}
                    </button>
                );
            })}
        </div>
    );
};

export default SideMenu;