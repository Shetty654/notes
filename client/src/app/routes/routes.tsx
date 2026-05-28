import { QueryClient, useQueryClient } from '@tanstack/react-query';
import { useMemo } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { paths } from '../../config/paths';
import RegisterForm from '../../features/auth/components/register-form';
import LoginForm from '../../features/auth/components/login-form';
import LoginRoute from './auth/login';
import DashboardLayout from '../../components/Layout/dashboard-layout';
import NotesRoute from './app/notes/notes';
import AppRoot from './app/root';
import NoteRoute from './app/notes/note';
import { AdminRoute } from './app/admin-route';
import { UsersRoute } from './app/users';
import RegisterRoute from './auth/register';




const convert = () => (m: any) => {
  const { clientLoader, clientAction, default: Component, ...rest } = m;
  return {
    ...rest,
    Component,
  };
};

export const createAppRouter = () =>
  createBrowserRouter([
    {
      path: paths.app.root.path, // "/app"
      element: 
          <AppRoot />,
      children: [
        {
          index: true,                 // /app
          element: <NotesRoute />,
        },
        {
          path: paths.app.notes.path,  // /app/notes
          element: <NotesRoute />,
          children: [
            {
              path: ':noteId',  
              element: <NoteRoute/>
            }
          ]
        },
        {
          path: paths.app.users.path,  // /app/notes
          element: <UsersRoute />,
        },
        {
          path: paths.app.metrics.path,
          element: <AdminRoute/>,
        }
      ],
    },
  
    {
      path: paths.auth.login.path,
      element: <LoginRoute />,
    },
  
    {
      path: paths.auth.register.path,
      element: <RegisterRoute />,
    },
  ]);
  

export const AppRouter = () => {
  const queryClient = useQueryClient();

  const router = useMemo(() => createAppRouter(), [queryClient]);

  return <RouterProvider router={router} />;
};