"use client";

import { useRef, useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { ImagePlus } from "lucide-react";
import { useSendMessage } from "@/hooks/api/message";
import { useConversationContext } from "@/context/conversation-context";
// import { toast } from "sonner"



export const MessageInput = () => {
    const [message, setMessage] = useState("");
    const [file, setFile] = useState<File | null>(null);
    const { activeChatId } = useConversationContext();

    const fileInputRef = useRef<HTMLInputElement>(null);
    const { mutate: sendMessage, isPending: isSending } = useSendMessage({
        onSuccess: () => {
            setMessage("");
            setFile(null);
        },
        onError: () => {
            // toast.error("Failed to send message");
        },
    });

    const handleSendMessage = () => {
        if (!message && !file) return;

        sendMessage({
            conversationId: activeChatId,
            message: message,
            file: file || undefined,
        });

    };

    return (
        <div className="flex items-center gap-2">
            {/* Hidden file input */}
            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
            />

            {/* Text input */}
            <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Message AI…"
                className="flex-1 rounded-full px-4"
            />

            {/* Image icon button */}
            <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => fileInputRef.current?.click()}
                className="rounded-full"
            >
                <ImagePlus className="h-5 w-5" />
            </Button>

            {/* Send button */}
            <Button
                onClick={handleSendMessage}
                disabled={isSending}
                className="rounded-full bg-violet-600 hover:bg-violet-700"
            >
                Send
            </Button>
        </div>
    );
};