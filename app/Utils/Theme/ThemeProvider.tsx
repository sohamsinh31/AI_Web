"use client"
import React, { createContext, useContext, useState } from 'react';

interface Theme {
    background: string;
    text: string;
    primary: string;
    secondary: string;
    accent: string;
    shadow: string;
    hover: string;
    gradiant: string;
    gold: string;
    third: string;
    forth: string;
}

interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
}

interface props {
    children: React.ReactNode;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};

const white = {
    background: 'linear-gradient(180deg, #bde4f5, #f1d8f1)',
    text: '#000000',
    primary: '#ffffff',
    secondary: '#BDBDBD',
    third: '#eb9e9ee0',
    forth: '#f1d8f1',
    accent: '#1976D2', shadow: '1px 2px 8px 1px rgba(6, 128, 152, 0.16)',
    hover: '#333333',
    gradiant: 'linear-gradient(135deg, #4CAF50, #2B2B2B)',
    gold: 'linear-gradient(135deg, #B8860B, #FFD700, #B8860B)'
}

const black = {
    background: 'linear-gradient(180deg, #0a1114,#17272e)',
    // background: 'linear-gradient(180deg, #a5d3e7, #f8c3f8)',
    text: '#FFFFFF',
    primary: '#212c30',
    secondary: '#3A3A3A',
    third: '#614b4be0',
    forth: '#17272e',
    accent: '#4CAF50',
    shadow: '0px 2px 8px 0px rgba(0,0,0,.16)',
    hover: '#333333',
    gradiant: 'linear-gradient(135deg, #4CAF50, #2B2B2B)',
    gold: 'linear-gradient(135deg, rgb(184, 134, 11), rgb(211 181 15), rgb(184, 134, 11))'
}

export const ThemeProvider: React.FC<props> = ({ children }) => {
    const [theme, setTheme] = useState<Theme>(black);

    const toggleTheme = () => {
        setTheme((prevTheme) => {
            return prevTheme.background === 'linear-gradient(180deg, #0a1114,#17272e)'
                ? white : black
        });
    };

    const contextValue: ThemeContextType = { theme, toggleTheme };

    return <ThemeContext.Provider value={contextValue}>{children}</ThemeContext.Provider>;
};
