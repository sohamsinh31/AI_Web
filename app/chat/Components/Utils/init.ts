import { fetchData, postData } from "@/app/Components/Data/API";
import { buildAiUrl } from "@/app/Utils/api";

type BackendSession = {
    sessionId?: string;
    SessionId?: string;
    sessionName?: string | null;
    SessionName?: string | null;
    projectType?: string | null;
    ProjectType?: string | null;
};

type BackendMessage = {
    chatId?: string;
    type?: string | null;
    questionType?: string | null;
    QuestionType?: string | null;
    content?: string | null;
};

type ChatHistoryItem = {
    que: string;
    ans: string;
};

type BackendChatResponse = {
    sessionid?: string;
    sessionId?: string;
    SessionId?: string;
    response?: string;
    answer?: string;
    status?: boolean;
    message?: string;
};

type ChatData = {
    content: string;
    scope?: number;
    model?: number;
    features?: number[];
    modelName?: string;
};

const DEFAULT_CHAT_MODEL = 3;

const getCurrentSessionId = () => {
    const sessionId = InitializeModel.chatId.trim();
    return sessionId === "" ? null : sessionId;
};

const isAssistantMessage = (type?: string | null) => {
    const normalizedType = type?.trim().toLowerCase();
    return normalizedType === "2"
        || normalizedType === "3"
        || normalizedType === "assistant"
        || normalizedType === "ai"
        || normalizedType === "system";
};

const normalizeChatHistory = (messages: BackendMessage[]): ChatHistoryItem[] => {
    const history: ChatHistoryItem[] = [];
    let currentPair: ChatHistoryItem | null = null;

    for (const message of messages) {
        const content = typeof message.content === "string" ? message.content : "";
        if (!content) {
            continue;
        }

        const messageType = message.type ?? message.questionType ?? message.QuestionType;

        if (isAssistantMessage(messageType)) {
            if (!currentPair) {
                currentPair = { que: "", ans: content };
            } else {
                currentPair.ans = currentPair.ans ? `${currentPair.ans}\n\n${content}` : content;
            }

            history.push(currentPair);
            currentPair = null;
            continue;
        }

        if (currentPair) {
            history.push(currentPair);
        }

        currentPair = { que: content, ans: "" };
    }

    if (currentPair) {
        history.push(currentPair);
    }

    return history;
};

const toSessionId = (session: any) => {
    return session?.sessionId ?? session?.SessionId ?? session?.id ?? "";
};

const toSessionName = (session: any) => {
    return session?.sessionName ?? session?.SessionName ?? session?.title ?? "Untitled chat";
};

export class InitializeModel {
    static chatId: string = '';
    static path: string;
    static file: File | null;

    constructor() { }

    public static checkNewChat(): boolean {
        // const isNew = Boolean(path && path.split("chat")[1]);
        const isNew = Boolean(this.chatId == "");
        return isNew;
    }

    public static async listSessions() {
        const response = await fetchData(buildAiUrl("sessions/"));
        const sessions = Array.isArray(response) ? response : [];

        return sessions.map((session: BackendSession) => ({
            id: toSessionId(session),
            title: toSessionName(session),
            projectType: session?.projectType ?? session?.ProjectType ?? "",
        })).filter((session: { id: string }) => session.id);
    }

    public static async postChats(payload: ChatData): Promise<BackendChatResponse | null> {
        const content = payload.content.trim();
        if (content === '') {
            return null;
        }

        try {
            const response = await postData(buildAiUrl("chats/"), {
                content,
                sessionid: getCurrentSessionId(),
                model: payload.model || DEFAULT_CHAT_MODEL,
                scope: payload.scope,
                modelName: payload.modelName || undefined,
            });

            return response as BackendChatResponse;
        } catch (error: any) {
            throw new Error('Error posting data: ' + error.message);
        }
    }

    public static async createNewChat(payload: ChatData): Promise<string | null> {
        try {
            if (payload.content.trim() === '') {
                return null;
            }

            const chatResponse = await this.postChats(payload);
            const sessionId = toSessionId(chatResponse);
            if (sessionId) {
                window.location.href = '/chat/' + sessionId;
                return sessionId;
            }

            return null;
        } catch (error) {
            console.error('Failed to create new chat:', error);
            throw error;
        }
    }

    public static async fetchModels(url: string) {
        try {
            const response = await fetchData(buildAiUrl(url));
            if (response.success) {
                return response;
            }
        } catch (error) {
            console.error(error);
            return null;
        }
    };

    public static async fetchChatHistory() {
        if (!(InitializeModel.chatId == '')) {
            const response = await fetchData(buildAiUrl(`sessions/${InitializeModel.chatId}/`));
            const messages = response?.messages ?? response?.Messages ?? [];
            return normalizeChatHistory(Array.isArray(messages) ? messages : []);
        }
        return [];
    }

    public static setData(path: string, file: File | null = null) {
        InitializeModel.path = path;
        InitializeModel.file = file;
        InitializeModel.chatId = path || '';
    }

    public static async chat(payload: ChatData): Promise<void> {
        if (this.checkNewChat()) {
            await this.createNewChat(payload);
        } else {
            this.chatId = InitializeModel.chatId;
            this.file = InitializeModel.file || null;
            await this.postChats(payload);
        }
    }
}
