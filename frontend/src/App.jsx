import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Default from './Pages/Default'
import Landing from './components/Landing'
import Login from './Pages/Login'
import Register from './Pages/Register'
import Home from './Pages/Home'
import { PrivateRoute, PublicRoute } from './components/RouteGuards'
import Products from './Pages/Products'
import AddProducts from './Pages/AddProducts'
import EditProduct from './Pages/EditProduct'
import Cart from './Pages/Cart'
import Success from './Pages/Success'
import Cancel from './Pages/Cancel'
 

const router= createBrowserRouter([
  {
    path: '/',
    element:   <Default />,

    children: [
      {
        path: '/',
        element: <Landing /> 
      },

      {
        path: '/home',
        element: (
        <PrivateRoute>
        <Home />
       </PrivateRoute>
        )
      },

      {
        path: '/login',
        element: (
        <PublicRoute> 
        <Login />
        </PublicRoute>
        )
      },

      {
        path: '/register',
        element: (
        <PublicRoute> 
        <Register />
        </PublicRoute>
        )
      },
      
      {
        path: '/products',
        element: (
        <PrivateRoute>
        <Products />
       </PrivateRoute>
        )
      },

      {
        path: '/products/add',
        element: (
        <PrivateRoute>
        <AddProducts />
       </PrivateRoute>
        )
      },

      {
        path: '/products/edit/:id',
        element: (
        <PrivateRoute>
        <EditProduct />
       </PrivateRoute>
        )
      },

       {
        path: '/cart',
        element: (
          <PrivateRoute>
            <Cart />
          </PrivateRoute>
        )
      },

       {
    path: '/success',  
    element: (
      <PrivateRoute>
        <Success />
      </PrivateRoute>
    )
  },
  {
    path: '/cancel',  
    element: (
      <PrivateRoute>
        <Cancel />
      </PrivateRoute>
    )
  },

    ]
    
 
  }  
])

function App() {


  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App
