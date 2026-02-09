"use client";

import { useEffect, useRef, useState } from "react";
import { ImagePlus } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useConversationContext } from "@/context/conversation-context";
import { TSendMessageReq, useSendMessage } from "@/hooks/api/message";
import { fileToBase64 } from "@/utils/file-to-base64";

export const MessageInput = () => {

    const [message, setMessage] = useState("");
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);

    const { activeChatId } = useConversationContext();
    const queryClient = useQueryClient();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const { mutate: sendMessage, isPending: isSending } = useSendMessage({
        onSuccess: () => {
            setMessage("");
            setFile(null);
            setPreview(null);

            queryClient.invalidateQueries({
                queryKey: ["get-all-messages", activeChatId],
            });
        },
        onError: (data) => {
            toast.error(data.message);
        },
    });

    // Cleanup preview URL
    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
    }, [preview]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0] || null;

        setFile(selectedFile);

        if (selectedFile) {
            setPreview(URL.createObjectURL(selectedFile));
        } else {
            setPreview(null);
        }
    };

    const handleSendMessage = async () => {
        if (!message && !file) {
            toast.error("Please enter a message or select a file");
            return;
        }

        let filePayload: TSendMessageReq["file"];

        if (file) {
            const base64 = await fileToBase64(file);

            filePayload = {
                data: base64,
                fileName: file.name,
                mimeType: file.type,
            };
        }

        sendMessage({
            conversationId: activeChatId as string,
            message,
            file: filePayload,
        });
    };



    return (
        <div className="w-full">
            {/* Image Preview */}
            {preview && (
                <div className="mb-2 relative w-32">
                    <img
                        src={preview}
                        alt="preview"
                        className="rounded-lg border object-cover"
                    />
                    <button
                        onClick={() => {
                            setFile(null);
                            setPreview(null);
                        }}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
                    >
                        ×
                    </button>
                </div>
            )}

            <div className="flex items-center gap-2">
                {/* Hidden file input */}
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                />

                {/* Text input */}
                <Input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Message AI…"
                    className="flex-1 rounded-full px-4"
                />

                {/* Image button */}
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
        </div>
    );
};
