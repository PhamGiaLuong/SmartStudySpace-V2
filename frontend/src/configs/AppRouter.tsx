import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import PrivateLayout from '@/layouts/PrivateLayout'
import PublicLayout from '@/layouts/PublicLayout'
import i18n from 'i18next'
import type { RootState } from '@/redux'
import * as Constants from '@/utils/Constants'

import { LoginPage, RegisterPage } from '@/features/auth'
import { HomePage } from '@/features/home'
import { MovieDetailPage, MovieListPage } from '@/features/movies'
import NotFound from '@/pages/NotFoundPage'
import ServerError from '@/pages/ServerErrorPage'

const router = createBrowserRouter([
  {
    element: <PrivateLayout />,
    errorElement: <ServerError />,
    children: [
      {
        path: Constants.PATH.HOME,
        element: <PrivateLayout />,
        children: [
          { index: true, element: <HomePage /> },
          {
            path: Constants.PATH.MOVIE,
            children: [
              { index: true, element: <MovieListPage /> },
              {
                path: Constants.PATH.MOVIE_DETAIL,
                element: <MovieDetailPage />,
              },
            ],
          },
          { path: Constants.PATH.UNKNOWN, element: <NotFound /> },
        ],
      },
    ],
  },
  {
    element: <PublicLayout />,
    errorElement: <ServerError />,
    children: [
      { path: Constants.PATH.LOGIN, element: <LoginPage /> },
      { path: Constants.PATH.REGISTER, element: <RegisterPage /> },
      { path: Constants.PATH.UNKNOWN, element: <NotFound /> },
    ],
  },
])

const AppRouter = () => {
  const language = useSelector((state: RootState) => state.language.language)

  useEffect(() => {
    i18n.changeLanguage(language)
  }, [language])

  return <RouterProvider router={router} />
}

export default AppRouter
