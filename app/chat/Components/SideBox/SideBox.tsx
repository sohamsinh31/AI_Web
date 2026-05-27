import React, { useState, useEffect } from 'react';
import InboxIcon from '@mui/icons-material/Inbox';
import { useTheme } from '@/app/Utils/Theme/ThemeProvider';
import { InitializeModel } from '../Utils/init';
import { usePathname } from 'next/navigation';

interface SideBoxProps {
    isSidebarOpen: boolean;
    isMobile: boolean;
    onNavigate?: () => void;
}

const SideBox: React.FC<SideBoxProps> = ({ isSidebarOpen, isMobile, onNavigate }) => {
    const [chats, setChats] = useState<any[]>([]);
    const [isLoadingChats, setIsLoadingChats] = useState(true);
    const { theme } = useTheme();
    const pathname = usePathname();
    const isDark = theme.text === '#FFFFFF';
    
    // Adjusted background colors for a cleaner modern look
    const sideBg = isDark ? '#171717' : theme.forth;
    const itemBg = isDark ? '#262626' : theme.primary;
    const hoverBg = isDark ? '#333333' : 'rgba(0,0,0,0.05)';
    const mutedText = isDark ? '#9ca3af' : '#6b7280';

    const chatsTitles = async () => {
        setIsLoadingChats(true);
        try {
            const response = await InitializeModel.listSessions();
            setChats(Array.isArray(response) ? response : []);
        } catch (error) {
            // console.error("Error fetching chat titles:", error);
            setChats([]);
        } finally {
            setIsLoadingChats(false);
        }
    }

    useEffect(() => {
        chatsTitles();
    }, [pathname, isSidebarOpen])

    const handleNewChatClick = () => {
        window.location.href = `/chat`;
        if (onNavigate) onNavigate();
    };

    const handleChatClick = (chat: string) => {
        window.location.href = `/chat/${chat}`;
        if (onNavigate) onNavigate();
    };

    function capitalizeFirstLetter(str: string) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    // If sidebar is closed, don't render contents to prevent text squishing
    if (!isSidebarOpen) return null;

    return (
        <div
            className="flex h-full w-full animate-in fade-in duration-300 flex-col"
            style={{ color: theme.text, background: sideBg }}
        >
            <div className="flex min-h-0 flex-1 flex-col px-3 pb-2">
                <button
                    type="button"
                    className="mb-4 mt-1 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors hover:opacity-80"
                    style={{ background: itemBg }}
                    onClick={handleNewChatClick}
                >
                    <InboxIcon fontSize="small" />
                    <span>New Chat</span>
                </button>

                <div className="flex flex-col text-xs font-semibold tracking-wider text-gray-500 mb-2 px-1">
                    RECENT CHATS
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
                    {isLoadingChats && [0, 1, 2, 3, 4, 5].map((item) => (
                        <div key={item} className="rounded-lg px-3 py-2.5">
                            <div className="h-4 w-full animate-pulse rounded-full bg-current opacity-10" />
                        </div>
                    ))}

                    {!isLoadingChats && chats.map((chat, index) => (
                        <button
                            type="button"
                            className="w-full truncate rounded-lg px-3 py-2.5 text-left text-sm transition-colors"
                            style={{ backgroundColor: 'transparent' }}
                            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = hoverBg}
                            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                            key={index}
                            onClick={() => handleChatClick(chat.id)}
                        >
                            {typeof chat === 'string' ? chat : capitalizeFirstLetter(chat.title || 'Untitled chat') || `Undefined`}
                        </button>
                    ))}
                </div>
            </div>
            
            <div className="border-t border-black/10 dark:border-white/10 px-4 py-4 text-[11px] leading-5" style={{ color: mutedText }}>
                <p className="mb-2">TantraSYNC may display inaccurate info, so double-check its responses.</p>
                <p className="font-semibold">VERSION: 1.0 BETA</p>
            </div>
        </div>
    );
};

export default SideBox;
