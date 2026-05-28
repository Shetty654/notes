import z from "zod";
import { api } from "../../../lib/api-client";
import type { Note } from "../../../types/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getNoteQueryOptions } from "./get-note";
import type { MutationConfig } from "../../../lib/react-query";

export const addTagInputSchema = z.object({
  tagName: z.string().min(1, "Tag name is required"),
  noteId: z.int,
});

export type AddTagInput = z.infer<typeof addTagInputSchema>;

export const addTag = ({ tagName, noteId }: AddTagInput): Promise<Note> => {
  return api.post(`/api/notes/${noteId}/tags`, { tagName });
};

type UseAddTagOptions = {
  mutationConfig?: MutationConfig<typeof addTag>;
};

export const useAddTag = ({ mutationConfig }: UseAddTagOptions = {}) => {
  const queryClient = useQueryClient();
  const { onSuccess, ...restConfig } = mutationConfig || {};

  return useMutation({  
    mutationFn: addTag, 
    onMutate: async ({ tagName, noteId }) => {
      await queryClient.cancelQueries({ queryKey: ["notes"] });
      await queryClient.cancelQueries({ queryKey: ["note", noteId] });

      const previousNote = queryClient.getQueryData<Note>(["note", noteId]);
      const previousNotes = queryClient.getQueryData<Note[]>(["notes"]);

      queryClient.setQueryData<Note>(["note", noteId], (currentNote) => {
        if (!currentNote) return currentNote;
        return { ...currentNote, tagSet: [...currentNote.tagSet, { tagName }] };
      });

      queryClient.setQueryData<Note[]>(["notes"], (noteList) => {
        if (!noteList) return noteList;
        return noteList.map((note) => {
          if (note.id !== noteId) return note;
          return { ...note, tagSet: [...note.tagSet, { tagName }] };
        });
      });

      return { previousNote, previousNotes };
    },

    onError: (_err, { noteId }, context) => {
      queryClient.setQueryData(["note", noteId], context?.previousNote);
      queryClient.setQueryData(["notes"], context?.previousNotes);
    },

    onSettled: (_data, _err, { noteId }) => {
      queryClient.invalidateQueries({ queryKey: ["note", noteId] });
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },

    onSuccess: (data, ...args) => {
      onSuccess?.(data, ...args);
    },

    ...restConfig,
  }); 
};