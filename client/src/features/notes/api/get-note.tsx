import { queryOptions, useQuery } from "@tanstack/react-query";
import { api } from "../../../lib/api-client";
import type { Note } from "../../../types/api";

export const getNote = (id:string): Promise<Note> => {
    return api.get(`/api/notes/${id}`);
};

export const getNoteQueryOptions = (noteId:string) => {
    return queryOptions({
      queryKey:  ['note', noteId],
      queryFn: () => getNote(noteId),  
    });
};
  
export const useNote= (noteId:string) => {
    return useQuery({
      ...getNoteQueryOptions(noteId),
    });
};