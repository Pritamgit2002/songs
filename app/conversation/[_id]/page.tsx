"use client"
import { MessageBubble } from "@/components/message-bubble";
import { MessageInput } from "@/components/message-input";
import { useConversationContext } from "@/context/conversation-context";
import { useGetAllMessages } from "@/hooks/api/message";
import { Message } from "@/types/model/message";
import { useParams } from "next/navigation";

export default function Home() {
    const params = useParams<{ _id: string }>();
    const { activeChatId } = useConversationContext();

    const { data: messages } = useGetAllMessages(activeChatId || "");

    return (
        <div className="flex flex-1 flex-col">
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                {messages?.data?.map((msg: Message, index) => (
                    <MessageBubble key={index} message={msg} />
                ))}

                {/* {isTyping && (
                    <div className="text-sm text-gray-400 animate-pulse">
                        Assistant is typing…
                    </div>
                )} */}
            </div>

            <div className="border-t bg-white px-4 py-3">
                <MessageInput />
            </div>
        </div>
    );
};