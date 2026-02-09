"use client";


import { Message } from "@/types/model/message";
import clsx from "clsx";
import { Music2, User, Sparkles } from "lucide-react";

export const MessageBubble = ({ message }: { message: Message }) => {
    const isUser = message.role === "user";
    const hasSongs = message.songs && message.songs.length > 0;

    return (
        <div
            className={clsx("flex flex-col gap-3", {
                "items-end": isUser,
                "items-start": !isUser,
            })}
        >
            {/* Main Message Bubble */}
            <div
                className={clsx(
                    "max-w-[70%] rounded-2xl px-4 py-2 text-sm",
                    isUser
                        ? "bg-green-100 text-gray-900"
                        : "bg-gray-200/60 text-gray-900"
                )}
            >
                {message.file_url ? (
                    <img
                        src={message.file_url}
                        alt="Uploaded content"
                        className="rounded-lg h-80 max-w-full object-contain"
                    />
                ) : (
                    <p className="whitespace-pre-wrap">{message.content}</p>
                )}
            </div>

            {/* Songs List - Only for assistant messages */}
            {!isUser && hasSongs && (
                <div className="w-full max-w-4xl grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                    {message.songs!.map((song, index) => (
                        <div
                            key={index}
                            className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg hover:border-purple-300 transition-all duration-200 group"
                        >
                            {/* Header with Number Badge */}
                            <div className="flex items-start justify-between mb-3">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white font-bold text-sm shadow-sm">
                                    {index + 1}
                                </span>
                                <Music2 className="w-5 h-5 text-purple-400 group-hover:text-purple-600 transition-colors" />
                            </div>

                            {/* Song Title */}
                            <h3 className="text-base font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-purple-700 transition-colors">
                                {song.songTitle}
                            </h3>

                            {/* Artist Name */}
                            <div className="flex items-center gap-1.5 mb-3">
                                <User className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                                <p className="text-xs text-gray-600 font-medium truncate">
                                    {song.creator}
                                </p>
                            </div>

                            {/* Reason */}
                            <div className="flex items-start gap-1.5 mb-4">
                                <Sparkles className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
                                <p className="text-xs text-gray-700 leading-relaxed line-clamp-3">
                                    {song.reason}
                                </p>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-2">
                                <button className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white text-xs font-semibold py-2 px-3 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md">
                                    Preview
                                </button>
                                <button className="p-2 border border-gray-300 hover:bg-gray-50 hover:border-purple-300 rounded-lg transition-all duration-200">
                                    <svg
                                        className="w-4 h-4 text-gray-600 hover:text-red-500 transition-colors"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                                        />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};