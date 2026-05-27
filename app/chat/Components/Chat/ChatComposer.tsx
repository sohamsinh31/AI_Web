import React from 'react';
import { CloudUpload, Send } from '@mui/icons-material';
import ChatScopeMenu from './ChatScopeMenu';
import { ChatPalette, ChatTheme, ModelFeatureData } from './types';

interface ChatComposerProps {
    theme: ChatTheme;
    palette: ChatPalette;
    message: string;
    isSending: boolean;
    isModelsLoading: boolean;
    isScopeMenuOpen: boolean;
    modelFeatures: ModelFeatureData;
    selectedScope: number | null;
    selectedModel: number | null;
    selectedFeatures: number[];
    onMessageChange: (message: string) => void;
    onSend: () => void;
    onFileUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onToggleScopeMenu: () => void;
    onSelectScope: (scopeId: number) => void;
    onSelectModel: (modelId: number, modelName: string) => void;
    onToggleFeature: (featureId: number) => void;
}

const ChatComposer: React.FC<ChatComposerProps> = ({
    theme,
    palette,
    message,
    isSending,
    isModelsLoading,
    isScopeMenuOpen,
    modelFeatures,
    selectedScope,
    selectedModel,
    selectedFeatures,
    onMessageChange,
    onSend,
    onFileUpload,
    onToggleScopeMenu,
    onSelectScope,
    onSelectModel,
    onToggleFeature
}) => {
    const fileUploadEnabled = false;
    const disableSend = isSending || message.trim() === '';

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter") {
            event.preventDefault();
            if (!disableSend) {
                onSend();
            }
        }
    };

    return (
        <div className="pb-[max(12px,env(safe-area-inset-bottom))] pt-2 sm:pb-6">
            <div className="mx-auto w-full max-w-3xl px-1">
                <div
                    className='flex w-full items-center gap-1.5 rounded-[28px] border px-2 py-1.5 sm:gap-2 sm:px-3 sm:py-2'
                    style={{
                        background: palette.composerBg,
                        borderColor: palette.isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)'
                    }}
                >
                    <label
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full transition sm:h-9 sm:w-9"
                        style={{ opacity: fileUploadEnabled ? 1 : 0.45, cursor: fileUploadEnabled ? 'pointer' : 'not-allowed' }}
                        title={fileUploadEnabled ? 'Upload a file' : 'File upload is not available on this route yet.'}
                    >
                        <CloudUpload fontSize="small" style={{ color: theme.text }} />
                        <input className="hidden" type="file" onChange={onFileUpload} disabled={!fileUploadEnabled} />
                    </label>

                    <input
                        className="h-10 w-full min-w-0 border-none bg-transparent px-1 text-base outline-none sm:h-11 sm:px-2 sm:text-lg"
                        style={{ backgroundColor: 'transparent', color: theme.text }}
                        type="text"
                        placeholder="Type a message..."
                        value={message}
                        onChange={(e) => onMessageChange(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />

                    <ChatScopeMenu
                        theme={theme}
                        isDark={palette.isDark}
                        isOpen={isScopeMenuOpen}
                        isLoading={isModelsLoading}
                        modelFeatures={modelFeatures}
                        selectedScope={selectedScope}
                        selectedModel={selectedModel}
                        selectedFeatures={selectedFeatures}
                        onToggle={onToggleScopeMenu}
                        onSelectScope={onSelectScope}
                        onSelectModel={onSelectModel}
                        onToggleFeature={onToggleFeature}
                    />

                    <button
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 sm:h-10 sm:w-10"
                        style={{ background: palette.isDark ? '#f3f4f6' : '#111827', color: palette.isDark ? '#111827' : '#f9fafb' }}
                        onClick={onSend}
                        disabled={disableSend}
                    >
                        <Send fontSize="small" className="scale-75 sm:scale-100" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChatComposer;
