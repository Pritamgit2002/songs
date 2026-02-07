import { useMutation, useQuery } from "@tanstack/react-query";
import { api } from "../../lib/api";
import { TApiPromise, TMutationOpts, TQueryOpts } from "../../types/api";
import { Conversation } from "@/types/model/conversation";

type TCreateConversationReq = {
    conversationId: string;
}

const createConversation = (params: TCreateConversationReq): TApiPromise<undefined> => {
    return api.post(`/api/v1/conversation/${params.conversationId}`)
}

export const useCreateConversation = (
    options?: TMutationOpts<TCreateConversationReq>
) => {
    return useMutation({
        mutationKey: ["create-conversation"],
        mutationFn: (params: TCreateConversationReq) => createConversation(params),
        ...options,
    });
}


const getAllConversations = (): TApiPromise<Conversation[]> => {
    return api.get("/api/v1/conversation")
}

export const useGetAllConversations = (
    options?: TQueryOpts<Conversation[]>,
) => {
    return useQuery({
        queryKey: ["get-all-conversations"],
        queryFn: () => getAllConversations(),
        ...options,
    });
}


const getConversationById = (_id: string): TApiPromise<Conversation> => {
    return api.get(`/api/v1/conversation/${_id}`)
}

export const useGetConversationById = (
    _id: string,
    options?: TQueryOpts<Conversation>,
) => {
    return useQuery({
        queryKey: ["get-conversation-by-id", _id],
        queryFn: () => getConversationById(_id),
        ...options,
    });
}


const deleteConversation = (_id: string): TApiPromise<undefined> => {
    return api.delete(`/api/v1/conversation/${_id}`)
}

export const useDeleteConversation = (
    options?: TMutationOpts<string, undefined>
) => {
    return useMutation({
        mutationKey: ["delete-conversation"],
        mutationFn: deleteConversation,
        ...options,
    });
}