import React from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider, createHashRouter } from 'react-router-dom'
import App from './App'
import './styles.css'

import About from './pages/About'
import Auth from './pages/Auth'
import Categories from './pages/Categories'
import Home from './pages/Home'
import Profile from './pages/Profile'
import RecipeDetailPage from './pages/RecipeDetailPage'
import Recipes from './pages/Recipes'
import Upload from './pages/Upload'

;(function initTheme() {
  try {
    const stored = localStorage.getItem('theme')
    const prefersDark =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    const useDark = stored ? stored === 'dark' : prefersDark
    document.documentElement.classList.toggle('dark', useDark)
  } catch {
    // ignore
  }
})()

const router = createHashRouter([
  {
    element: <App />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/recipes', element: <Recipes /> },
      { path: '/recipes/:id', element: <RecipeDetailPage /> },
      { path: '/categories', element: <Categories /> },
      { path: '/upload', element: <Upload /> },
      { path: '/profile', element: <Profile /> },
      { path: '/auth', element: <Auth /> },
      { path: '/about', element: <About /> },
    ],
  },
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
