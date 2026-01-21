import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Navigate, useLocation } from 'react-router-dom';
import { z } from 'zod';

import { api } from './api-client';
import type { AuthResponse, User } from '../types/api';
import { paths } from '../config/paths';


export const loginInputSchema = z.object({
  username: z.string(),
  password: z.string(),
});

export type LoginInput = z.infer<typeof loginInputSchema>;

export const registerInputSchema = z.object({
  email: z.email(),
  username: z.string().min(1),
  password: z.string().min(5),
});

export type RegisterInput = z.infer<typeof registerInputSchema>;


// const getUser = async (): Promise<User> => {
//   const response = await api.get<User>('/auth/me');
//   return response.data;
// };

const login = async (data: LoginInput): Promise<User> => {
  const response = await api.post<AuthResponse>('api/auth/signin', data);
  return response.data.user;
};

const register = async (data: RegisterInput): Promise<User> => {
  const response = await api.post<AuthResponse>('api/auth/register', data);
  return response.data.user;
};


// export const useUser = () => {
//   return useQuery({
//     queryKey: ['auth-user'],
//     queryFn: getUser,
//   });
// };

export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: login,
    onSuccess: (user) => {
      queryClient.setQueryData(['auth-user'], user);
    },
  });
};

export const useRegister = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: register,
    onSuccess: (user) => {
      queryClient.setQueryData(['auth-user'], user);
    },
  });
};


// export const ProtectedRoute = ({
//   children,
// }: {
//   children: React.ReactNode;
// }) => {
//   // const user = useUser();
//   const location = useLocation();

//   if (!user.data) {
//     return (
//       <Navigate
//         to={paths.auth.login.getHref(location.pathname)}
//         replace
//       />
//     );
//   }

//   return children;
// };
