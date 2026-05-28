import { queryOptions, useQuery } from "@tanstack/react-query";
import { api } from "../../../../lib/api-client";
import type { User } from "../../../../types/api";


export const getUsers = (): Promise<{ data: User[] }> => {
    return api.get(`api/admin/users`);
  };
  
  export const getUsersQueryOptions = () => {
    return queryOptions({
      queryKey: ['users'],
      queryFn: getUsers,
    });
  };

  export const useUsers = () => {
    return useQuery({
      ...getUsersQueryOptions(),
    });
  };