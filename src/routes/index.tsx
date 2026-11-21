import { lazy } from 'react';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { PublicRoute } from './PublicRoute';
import GeneralLayout from '@/shared/components/layout/GeneralLayout';
import ModuleLayout from '@/shared/components/layout/ModuleLayout';

const HomePage = lazy(() => import('@/pages/home/HomePage'));
const LoginPage = lazy(() => import('@/pages/login'));

// Svj
const SvjSendFileListPage = lazy(() => import('@/pages/svj/sendFileList'));
const SvjMessagePage = lazy(() => import('@/pages/svj/Message'));
const SvjNotificationPage = lazy(() => import('@/pages/svj/Notification'));
const SvjSendFileFormPage = lazy(() => import('@/pages/svj/sendFileFormPage'));
const SvjReportPage = lazy(() => import('@/pages/svj/reportPage'));
// Paya
const PayaSendFileListPage = lazy(() => import('@/pages/paya/sendFileList'));
const PayaReportPage = lazy(() => import('@/pages/paya/reportPage'));
const PayaSendFileFormPage = lazy(() => import('@/pages/paya/sendFileFormPage'));
// satna
const SatnaSendFileListPage = lazy(() => import('@/pages/satna/sendFileList'));
const SatnaReportPage = lazy(() => import('@/pages/satna/reportPage'));
const SatnaSendFileFormPage = lazy(() => import('@/pages/satna/sendFileFormPage'));

export const SELECT_OPTIONS_ROUTE = '/SelectOptions';

const router = createBrowserRouter([
  {
    element: <PublicRoute />,
    children: [
      {
        path: '/login',
        element: <LoginPage />,
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      // 1. مسیر Home (تنها هدر دارد، بدون سایدبار)
      {
        element: <GeneralLayout />,
        children: [
          {
            path: '/',
            element: <Navigate to={SELECT_OPTIONS_ROUTE} replace />,
          },
          {
            path: '/SelectOptions',
            element: <HomePage />,
          },
        ],
      },

      // 2. ماژول واریز گروهی (SVJ)
      {
        element: <ModuleLayout moduleKey="svj" />,
        children: [
          {
            path: '/svj/SendFileList',
            element: <SvjSendFileListPage />,
          },
          {
            path: '/svj/Message',
            element: <SvjMessagePage />,
          },
          {
            path: '/svj/Notification',
            element: <SvjNotificationPage />,
          },
          {
            path: '/svj/SendFile',
            element: <SvjSendFileFormPage />,
          },
          {
            path: '/svj/Report',
            element: <SvjReportPage />,
          },
        
        ],
      },

      // 3. ماژول پایا (Paya)
      {
        element: <ModuleLayout moduleKey="paya" />,
        children: [
          {
            path: '/paya/List',
            element: <PayaSendFileListPage />,
          },
          {
            path: '/paya/Report',
            element: <PayaReportPage />,
          },
          {
            path: '/paya',
            element: <PayaSendFileFormPage />,
          },
        ],
      },

      // 4. ماژول ساتنا (Satna)
      {
        element: <ModuleLayout moduleKey="satna" />,
        children: [
          {
            path: '/Satna/List',
            element: <SatnaSendFileListPage />,
          },
          {
            path: '/Satna/Report',
            element: <SatnaReportPage />,
          },
          {
            path: '/Satna',
            element: <SatnaSendFileFormPage />,
          },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to={SELECT_OPTIONS_ROUTE} replace />,
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
