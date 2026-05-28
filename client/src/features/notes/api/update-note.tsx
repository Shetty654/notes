import { queryOptions, useMutation, useQuery } from "@tanstack/react-query";
import { api } from "../../../lib/api-client";
import type { Note } from "../../../types/api";
import z from "zod";

export const updateNoteInputSchema = z.object({
    title: z.string(),
    content: z.string(),
    tags: z.array(z.string()),
  });
  
export type UpdateNoteInput = z.infer<typeof updateNoteInputSchema>;

export const updateNote = (id:string, data:UpdateNoteInput): Promise<Note> => {
    return api.patch(`/api/notes/${id}`, data);
};
  
export const useUpdateNote= (noteId:string) => {
    return useMutation({
      z
    });
};