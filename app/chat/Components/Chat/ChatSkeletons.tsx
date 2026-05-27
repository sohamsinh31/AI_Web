import React from 'react';
import { ChatTheme } from './types';

interface SkeletonProps {
    theme: ChatTheme;
    cardBg: string;
    isDark: boolean;
}

const SkeletonLine = ({ className = '' }: { className?: string }) => (
    <span className={`block animate-pulse rounded-full bg-current opacity-10 ${className}`} />
);

export const ChatHistorySkeleton: React.FC<SkeletonProps> = ({ theme, cardBg, isDark }) => (
    <div className="mx-auto w-full max-w-3xl">
        {[0, 1, 2].map((item) => (
            <div key={item}>
                <div className="mt-2 rounded-xl p-2 sm:p-3">
                    <div className="flex items-start gap-2 sm:gap-3">
                        <div className="mt-1 h-8 w-8 shrink-0 animate-pulse rounded-lg bg-current opacity-10 sm:h-11 sm:w-11" />
                        <div className="mt-2 w-full max-w-[92%] space-y-2">
                            <SkeletonLine className="h-4 w-4/5" />
                            <SkeletonLine className="h-4 w-2/5" />
                        </div>
                    </div>
                </div>

                <div
                    className="mt-2 rounded-xl p-2 sm:p-3"
                    style={{
                        background: cardBg,
                        boxShadow: theme.shadow,
                        border: isDark ? '1px solid rgba(255,255,255,0.07)' : '1px solid rgba(0,0,0,0.08)'
                    }}
                >
                    <div className="flex items-start gap-2 sm:gap-3">
                        <div className="mt-1 h-8 w-8 shrink-0 animate-pulse rounded-lg bg-current opacity-10 sm:h-11 sm:w-11" />
                        <div className="mt-2 w-full max-w-[92%] space-y-2">
                            <SkeletonLine className="h-4 w-full" />
                            <SkeletonLine className="h-4 w-11/12" />
                            <SkeletonLine className="h-4 w-3/5" />
                        </div>
                    </div>
                </div>
            </div>
        ))}
    </div>
);

export const PendingAssistantSkeleton: React.FC<SkeletonProps> = ({ theme, cardBg, isDark }) => (
    <div className="mx-auto w-full max-w-3xl">
        <div
            className="mt-2 rounded-xl p-2 sm:p-3"
            style={{
                background: cardBg,
                boxShadow: theme.shadow,
                border: isDark ? '1px solid rgba(255,255,255,0.07)' : '1px solid rgba(0,0,0,0.08)'
            }}
        >
            <div className="flex items-start gap-2 sm:gap-3">
                <div className="mt-1 h-8 w-8 shrink-0 animate-pulse rounded-lg bg-current opacity-10 sm:h-11 sm:w-11" />
                <div className="mt-2 w-full max-w-[92%] space-y-2">
                    <SkeletonLine className="h-4 w-10/12" />
                    <SkeletonLine className="h-4 w-7/12" />
                </div>
            </div>
        </div>
    </div>
);

export const MenuSkeleton: React.FC = () => (
    <div className="space-y-2 p-2">
        {[0, 1, 2].map((section) => (
            <div key={section}>
                <div className="my-2 h-px w-full bg-current opacity-10" />
                <div className="px-3 pb-1 pt-1">
                    <SkeletonLine className="h-3 w-16" />
                </div>
                {[0, 1, 2].map((item) => (
                    <div key={item} className="rounded-xl px-3 py-2">
                        <SkeletonLine className="h-4 w-full" />
                    </div>
                ))}
            </div>
        ))}
    </div>
);

