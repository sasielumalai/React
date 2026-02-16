import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import Login from './login.jsx';
import Home from './home.jsx'
import {createBrowserRouter,Route,RouterProvider} from 'react-router-dom';
import NotFound from './notFound.jsx';
import Counter from './counter.jsx';
import Post from './post.jsx'

const router=createBrowserRouter([
  {
    path:'/',//route path
    element:<Home /> , //componenet
    errorElement:<NotFound />
  },
  {
    path:'/log',//route url path
    element:<Login />,
  },
  {
    path:'/count',
    element:<Counter />
  },
  {
    path:'/post/:id', 
    element:<Post />
  }
])//router is object

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Login />
    <Home></Home> */}
    <RouterProvider router={router} /> 
  </StrictMode>,
)
