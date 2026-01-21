import { queryOptions, useQuery } from "@tanstack/react-query";
import { api } from "../../../lib/api-client";
import type { Note } from "../../../types/api";

export const getNotes = (): Promise<Note[]> => {
    return api.get(`/api/notes`);
};

export const getNotesQueryOptions = () => {
    return queryOptions({
      queryKey:  ['notes'],
      queryFn: () => getNotes(),  
    });
};
  
export const useNotes= () => {
    return useQuery({
      ...getNotesQueryOptions(),
    });
};