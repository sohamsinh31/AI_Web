export interface ChatTheme {
    text: string;
    shadow?: string;
}

export interface ChatHistoryItem {
    que?: string;
    ans?: string;
}

export interface ModelFeatureData {
    scopes?: any[];
    features?: any[];
    models?: any[];
}

export interface ChatPalette {
    isDark: boolean;
    shellBg: string;
    composerBg: string;
    cardBg: string;
    subtleText: string;
}

