import { createBrowserRouter } from 'react-router-dom';
import RootLayout from '@/layouts/RootLayout';
import RouteError from '@/pages/RouteError';
import PageLoader from '@/components/ui/PageLoader';

const page = (loader) => async () => {
  const mod = await loader();
  return { Component: mod.default };
};

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <RootLayout />,
      errorElement: <RouteError />,
      HydrateFallback: PageLoader,
      children: [
        { index: true, lazy: page(() => import('@/pages/Home')) },
        { path: 'courses', lazy: page(() => import('@/pages/Courses')) },
        { path: 'courses/:code', lazy: page(() => import('@/pages/PaperDetail')) },
        { path: 'learn', lazy: page(() => import('@/pages/Learn')) },
        { path: 'locations', lazy: page(() => import('@/pages/Locations')) },
        { path: 'about', lazy: page(() => import('@/pages/About')) },
        { path: 'faq', lazy: page(() => import('@/pages/Faq')) },
        { path: 'book', lazy: page(() => import('@/pages/Book')) },
        { path: '*', lazy: page(() => import('@/pages/NotFound')) },
      ],
    },
  ],
  {
    future: {
      v7_relativeSplatPath: true,
      v7_fetcherPersist: true,
      v7_normalizeFormMethod: true,
      v7_partialHydration: true,
      v7_skipActionErrorRevalidation: true,
    },
  },
);
