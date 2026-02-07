"use client";


import { Message } from "@/types/model/message";
import clsx from "clsx";

export const MessageBubble = ({ message }: { message: Message }) => {
    const isUser = message.role === "user";

    return (
        <div
            className={clsx("flex", {
                "justify-end": isUser,
                "justify-start": !isUser,
            })}
        >
            <div
                className={clsx(
                    "max-w-[70%] rounded-2xl px-4 py-2 text-sm",
                    isUser
                        ? "bg-green-100 text-gray-900"
                        : "bg-gray-100 text-gray-900"
                )}
            >
                {
                    message.file_url ? (
                        <img
                            src={message.file_url}
                            className="rounded-lg max-w-full"
                        />
                    ) : (
                        message.content
                    )
                }
            </div>
        </div>
    );
};