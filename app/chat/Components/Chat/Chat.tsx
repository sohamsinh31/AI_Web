import React, { useEffect, useRef, useState } from 'react';
import { useParams } from 'next/navigation';
import DialogBox from '@/app/Components/Model/Model';
import { InitializeModel } from '../Utils/init';
import ChatComposer from './ChatComposer';
import ChatMessageList from './ChatMessageList';
import { ChatHistoryItem, ChatPalette, ModelFeatureData } from './types';

interface LocalChatProps {
    theme: any;
}

const Chat: React.FC<LocalChatProps> = (props) => <AppChat theme={props.theme} />;

const AppChat: React.FC<LocalChatProps> = ({ theme }) => {
    const [chatHistory, setChatHistory] = useState<ChatHistoryItem[]>([]);
    const [message, setMessage] = useState<string>('');
    const [pendingQuestion, setPendingQuestion] = useState<string>('');
    const [file, setFile] = useState<File | null>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [dialogMessage, setDialogMessage] = useState<string | TrustedHTML>("");
    const [isScopeMenuOpen, setIsScopeMenuOpen] = useState(false);
    const [modelFeatures, setModelFeatures] = useState<ModelFeatureData>({});
    const [selectedScope, setSelectedScope] = useState<number | null>(null);
    const [selectedModel, setSelectedModel] = useState<number | null>(null);
    const [selectedFeatures, setSelectedFeatures] = useState<number[]>([]);
    const [modelName, setModelName] = useState<string>("");
    const [isHistoryLoading, setIsHistoryLoading] = useState(true);
    const [isModelsLoading, setIsModelsLoading] = useState(true);
    const [isSending, setIsSending] = useState(false);
    const { id } = useParams();
    const chatHistoryRef = useRef<HTMLDivElement>(null);

    const isDark = theme.text === '#FFFFFF';
    const palette: ChatPalette = {
        isDark,
        shellBg: isDark ? '#202123' : '#f3f4f6',
        composerBg: isDark ? '#2f2f2f' : '#ffffff',
        cardBg: isDark ? '#2b2b2b' : '#ffffff',
        subtleText: isDark ? '#9ca3af' : '#6b7280'
    };

    useEffect(() => {
        InitializeModel.setData(id ? String(id) : "", file);
    }, [id, file]);

    useEffect(() => {
        fetchChatHistory();
        fetchModels();
    }, [id]);

    useEffect(() => {
        if (chatHistoryRef.current) {
            chatHistoryRef.current.scrollTop = chatHistoryRef.current.scrollHeight;
        }
    }, [chatHistory, isHistoryLoading, isSending]);

    const fetchModels = async () => {
        setIsModelsLoading(true);
        try {
            const models = await InitializeModel.fetchModels("models/GetModelFeatures");
            setModelFeatures(models || {});
        } catch (error) {
            console.error("Error fetching models:", error);
            setModelFeatures({});
        } finally {
            setIsModelsLoading(false);
        }
    };

    const fetchChatHistory = async () => {
        setIsHistoryLoading(true);
        try {
            const response = await InitializeModel.fetchChatHistory();
            setChatHistory(Array.isArray(response) ? response : []);
        } catch (error) {
            console.error("Error loading chat history:", error);
            setChatHistory([]);
        } finally {
            setIsHistoryLoading(false);
        }
    };

    const handleMessageSend = async () => {
        const trimmedMessage = message.trim();
        if (trimmedMessage === '' || isSending) {
            return;
        }

        const payload = {
            content: trimmedMessage,
            scope: selectedScope || undefined,
            model: selectedModel || undefined,
            modelName: modelName || undefined,
            features: selectedFeatures.length > 0 ? selectedFeatures : undefined
        };

        setIsSending(true);
        setPendingQuestion(trimmedMessage);
        setMessage("");

        try {
            await InitializeModel.chat(payload);
            await fetchChatHistory();
        } catch (error) {
            console.error("Error sending message:", error);
        } finally {
            setIsSending(false);
            setPendingQuestion('');
        }
    };

    const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = event.target.files && event.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
        }
    };

    const handleOpen = (str: string) => {
        setDialogMessage(str);
        setIsOpen(true);
    };

    const handleClose = () => {
        setIsOpen(false);
        setDialogMessage("");
    };

    const handleToggleFeature = (featureId: number) => {
        setSelectedFeatures((currentFeatures) => (
            currentFeatures.includes(featureId)
                ? currentFeatures.filter((x) => x !== featureId)
                : [...currentFeatures, featureId]
        ));
    };

    const handleSelectModel = (modelId: number, selectedModelName: string) => {
        setModelName(selectedModelName);
        setSelectedModel(modelId);
    };

    return (
        <div
            className="relative z-[100] flex h-[calc(100dvh-60px)] min-h-0 w-full flex-1 flex-col px-2 py-2 sm:px-4"
            style={{ background: palette.shellBg, color: theme.text }}
        >
            <div className="mx-auto flex h-full min-h-0 w-full max-w-5xl flex-1 flex-col">
                <div className="flex min-h-0 flex-1">
                    <ChatMessageList
                        ref={chatHistoryRef}
                        chatHistory={chatHistory}
                        isLoading={isHistoryLoading}
                        isSending={isSending}
                        pendingQuestion={pendingQuestion}
                        palette={palette}
                        theme={theme}
                        onOpenAnswer={handleOpen}
                    />
                </div>

                <ChatComposer
                    theme={theme}
                    palette={palette}
                    message={message}
                    isSending={isSending}
                    isModelsLoading={isModelsLoading}
                    isScopeMenuOpen={isScopeMenuOpen}
                    modelFeatures={modelFeatures}
                    selectedScope={selectedScope}
                    selectedModel={selectedModel}
                    selectedFeatures={selectedFeatures}
                    onMessageChange={setMessage}
                    onSend={handleMessageSend}
                    onFileUpload={handleFileUpload}
                    onToggleScopeMenu={() => setIsScopeMenuOpen((open) => !open)}
                    onSelectScope={setSelectedScope}
                    onSelectModel={handleSelectModel}
                    onToggleFeature={handleToggleFeature}
                />
            </div>

            <DialogBox theme={theme} open={isOpen} onClose={handleClose}>
                <div dangerouslySetInnerHTML={{ __html: dialogMessage }} />
            </DialogBox>
        </div>
    );
};

export default Chat;
