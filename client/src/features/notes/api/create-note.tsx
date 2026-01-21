import {z} from "zod";
import type { Note } from "../../../types/api";
import { api } from "../../../lib/api-client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getNotesQueryOptions } from "./get-notes";

export const createNoteInputSchema = z.object({
    title: z.string().min(1, 'Title is required'),
    content: z.string().min(5, 'Content is required'),
    isArchived: z.boolean(),
    isPinned: z.boolean(),
});

export type CreateNoteInput = z.infer<typeof createNoteInputSchema>;


export const createNote = ({
    data,
  }: {
    data: CreateNoteInput;
  }): Promise<Note> => {
    console.log(data);
    return api.post(`/api/notes`, data);
  };
  
  export const useCreateNote = () => {
    const queryClient = useQueryClient();
    return useMutation({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: getNotesQueryOptions().queryKey,
        });
      },
      mutationFn: createNote,
    });
  };