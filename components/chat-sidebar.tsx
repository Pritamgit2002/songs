"use client";

import clsx from "clsx";
import { Button } from "./ui/button";
import { v4 as uuidv4 } from 'uuid';
import { useConversationContext } from "@/context/conversation-context";
import { useCreateConversation, useDeleteConversation, useGetAllConversations } from "@/hooks/api/conversation";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { Trash2 } from "lucide-react";



export const ChatSidebar = () => {
    const router = useRouter();
    const { activeChatId, setActiveChatId } = useConversationContext();
    const queryClient = useQueryClient();
    const { data: conversations, isLoading } = useGetAllConversations();
    const { mutate: createConversation } = useCreateConversation({
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["get-all-conversations"],
            });
        },
        onError: () => {
            console.log("error in create conversation");
        }
    });

    const { mutate: deleteConversation, isPending: isDeleting } = useDeleteConversation({
        onSuccess: () => {
            setActiveChatId("");
            router.replace("/");
            queryClient.invalidateQueries({
                queryKey: ["get-all-conversations"],
            });
        },
        onError: () => {
            console.log("error in delete conversation");
        }
    });


    const createNewChat = () => {
        const _id = uuidv4();
        setActiveChatId(_id);
        router.replace(`/conversation/${_id}`);
        createConversation({
            conversationId: _id,
        });
    };

    const handleToggleActiveChat = (conversationId: string) => {
        setActiveChatId(conversationId);
        router.replace(`/conversation/${conversationId}`);
    }

    const handleDeleteConversation = (conversationId: string) => {
        deleteConversation(conversationId);
    }



    return (
        <div className="flex h-full flex-col p-4">
            {/* Header */}
            <div className="mb-4 flex items-center justify-between">
                <Link href="/" className=" cursor-pointer">
                    <h2 className="text-lg font-semibold">Your chats</h2>
                </Link>

                <Button size="sm" onClick={createNewChat} className=" cursor-pointer">
                    + New
                </Button>
            </div>

            {/* Chat list */}
            <div className="flex-1 space-y-1 overflow-y-auto">
                {conversations?.data?.map((chat) => (
                    <button
                        key={chat.conversationId}
                        // onClick={() => setActiveChatId(chat.conversationId)}
                        onClick={() => handleToggleActiveChat(chat.conversationId)}
                        className={clsx(
                            "w-full rounded-lg px-3 py-2 text-left text-sm transition relative",
                            activeChatId === chat.conversationId
                                ? "bg-violet-100 text-violet-700"
                                : "hover:bg-gray-100 text-gray-700"
                        )}
                    >
                        {chat.conversationName}
                        <div className="absolute right-2 top-1/2 -translate-y-1/2">
                            <Button size="sm" variant="ghost" className="z-20 cursor-pointer"
                                onClick={() => handleDeleteConversation(chat.conversationId)}>
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};