import { useMutation, useQuery } from "@tanstack/react-query";
import { api } from "../../lib/api";
import { TApiPromise, TMutationOpts, TQueryOpts } from "../../types/api";
import { Message } from "@/types/model/message";

type TSendMessageReq = {
    conversationId: string;
    message?: string;
    file?: File;
}

const sendMessage = (params: TSendMessageReq): TApiPromise<undefined> => {
    return api.post("/api/v1/message", params)
}

export const useSendMessage = (
    options?: TMutationOpts<TSendMessageReq>,
) => {
    return useMutation({
        mutationKey: ["send-message"],
        mutationFn: (params: TSendMessageReq) => sendMessage(params),
        ...options,
    });
}

const getAllMessages = (conversationId: string): TApiPromise<Message[]> => {
    return api.get(`/api/v1/message/${conversationId}`)
}

export const useGetAllMessages = (
    conversationId: string,
    options?: TQueryOpts<Message[]>,
) => {
    return useQuery({
        queryKey: ["get-all-messages", conversationId],
        queryFn: () => getAllMessages(conversationId),
        ...options,
    });
}

const deleteMessage = (id: string): TApiPromise<undefined> => {
    return api.delete(`/api/v1/message/${id}`)
}

export const useDeleteMessage = (
    id: string,
    options?: TMutationOpts<undefined>,
) => {
    return useMutation({
        mutationKey: ["delete-message", id],
        mutationFn: () => deleteMessage(id),
        ...options,
    });
}   