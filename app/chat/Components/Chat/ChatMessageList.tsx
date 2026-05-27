import React from 'react';
import { ChatHistorySkeleton, PendingAssistantSkeleton } from './ChatSkeletons';
import { ChatHistoryItem, ChatPalette, ChatTheme } from './types';

interface ChatMessageListProps {
    chatHistory: ChatHistoryItem[];
    isLoading: boolean;
    isSending: boolean;
    pendingQuestion: string;
    palette: ChatPalette;
    theme: ChatTheme;
    onOpenAnswer: (answer: string) => void;
}

const truncateString = (str: string, maxLength: number) => (
    str.length > maxLength ? `${str.slice(0, maxLength - 3)}...` : str
);

const ChatMessageList = React.forwardRef<HTMLDivElement, ChatMessageListProps>(({
    chatHistory,
    isLoading,
    isSending,
    pendingQuestion,
    palette,
    theme,
    onOpenAnswer
}, ref) => {
    const { cardBg, isDark, subtleText } = palette;
    const showEmptyState = !isLoading && chatHistory.length === 0 && !isSending;

    return (
        <div
            ref={ref}
            className={`min-h-0 flex-1 overflow-y-auto px-1 py-3 ${showEmptyState ? 'flex items-center justify-center' : ''}`}
        >
            {isLoading && (
                <ChatHistorySkeleton theme={theme} cardBg={cardBg} isDark={isDark} />
            )}

            {showEmptyState && (
                <div className="mb-24 w-full px-4 text-center">
                    <h3 className="text-3xl font-medium tracking-tight sm:text-4xl md:text-5xl">What can I help with?</h3>
                    <p className="mx-auto mt-3 max-w-xl text-sm" style={{ color: subtleText }}>
                        Ask anything, upload a file, and choose your scope.
                    </p>
                </div>
            )}

            {!isLoading && chatHistory.map((msg, index) => {
                const question = typeof msg?.que === "string" ? msg.que : "";
                const answer = typeof msg?.ans === "string" ? msg.ans : "";
                const truncatedAnswer = truncateString(answer, 870);
                const shouldTruncate = answer.length > 870;

                return (
                    <div key={index} className="mx-auto w-full max-w-3xl">
                        <div className="mt-2 rounded-xl p-2 sm:p-3">
                            <div className="flex items-start gap-2 sm:gap-3">
                                <img className="mt-1 h-8 w-8 rounded-lg object-cover sm:h-11 sm:w-11" src="/profile.png" alt="" />
                                {question && <p className='mt-1 max-w-[92%] break-words text-[14px] leading-6 sm:text-[15px]'><strong>{question}</strong></p>}
                            </div>
                        </div>

                        <div
                            className="mt-2 cursor-pointer rounded-xl p-2 sm:p-3"
                            style={{
                                background: cardBg,
                                boxShadow: theme.shadow,
                                border: isDark ? '1px solid rgba(255,255,255,0.07)' : '1px solid rgba(0,0,0,0.08)'
                            }}
                            onClick={() => onOpenAnswer(answer)}
                        >
                            <div className="flex items-start gap-2 sm:gap-3">
                                <img className="mt-1 h-8 w-8 rounded-lg object-cover sm:h-11 sm:w-11" src="/tantralogo.png" alt="" />
                                <p
                                    className='mt-1 max-w-[92%] break-words text-[14px] leading-6 sm:text-[15px]'
                                    dangerouslySetInnerHTML={{
                                        __html: shouldTruncate ? `${truncatedAnswer} <br/><small class="text-blue-500">Tap to open full reply.</small>` : answer
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                );
            })}

            {isSending && pendingQuestion && (
                <>
                    <div className="mx-auto w-full max-w-3xl">
                        <div className="mt-2 rounded-xl p-2 sm:p-3">
                            <div className="flex items-start gap-2 sm:gap-3">
                                <img className="mt-1 h-8 w-8 rounded-lg object-cover sm:h-11 sm:w-11" src="/profile.png" alt="" />
                                <p className='mt-1 max-w-[92%] break-words text-[14px] leading-6 sm:text-[15px]'><strong>{pendingQuestion}</strong></p>
                            </div>
                        </div>
                    </div>
                    <PendingAssistantSkeleton theme={theme} cardBg={cardBg} isDark={isDark} />
                </>
            )}
        </div>
    );
});

ChatMessageList.displayName = 'ChatMessageList';

export default ChatMessageList;

