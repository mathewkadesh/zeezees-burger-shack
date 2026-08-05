import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from './components/layout/RootLayout'
import { Home } from './pages/Home'
import { Menu } from './pages/Menu'
import { Cart } from './pages/Cart'
import { Deals } from './pages/Deals'
import { About } from './pages/About'
import { Gallery } from './pages/Gallery'
import { Contact } from './pages/Contact'
import { Allergens } from './pages/Allergens'
import { Privacy } from './pages/Privacy'
import { Terms } from './pages/Terms'
import { NotFound } from './pages/NotFound'

// import.meta.env.BASE_URL always has a trailing slash ('/' or '/repo/');
// react-router's basename wants no trailing slash except the root case.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

export const router = createBrowserRouter(
  [
    {
      element: <RootLayout />,
      children: [
        { path: '/', element: <Home /> },
        { path: '/menu', element: <Menu /> },
        { path: '/cart', element: <Cart /> },
        { path: '/deals', element: <Deals /> },
        { path: '/about', element: <About /> },
        { path: '/gallery', element: <Gallery /> },
        { path: '/contact', element: <Contact /> },
        { path: '/allergens', element: <Allergens /> },
        { path: '/privacy', element: <Privacy /> },
        { path: '/terms', element: <Terms /> },
        { path: '*', element: <NotFound /> },
      ],
    },
  ],
  { basename },
)
