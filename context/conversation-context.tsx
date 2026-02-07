"use client";

import { createContext, useContext, useState } from "react";

type ConversationContext = {
    activeChatId: string;
    setActiveChatId: (id: string) => void;
};

const conversationContext = createContext<ConversationContext | undefined>(undefined);

export function ConversationProvider({ children }: { children: React.ReactNode }) {
    const [activeChatId, setActiveChatId] = useState<string>("");
    return (
        <conversationContext.Provider value={{ activeChatId, setActiveChatId }}>
            {children}
        </conversationContext.Provider>
    );
}

export function useConversationContext() {
    const context = useContext(conversationContext);
    if (!context) {
        throw new Error("useConversationContext must be used within a ConversationProvider");
    }
    return context;
}