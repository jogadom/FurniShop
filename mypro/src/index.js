import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Navbar from './Component/Navbar';
import Home from './Component/Home';
import About from './Component/About';
import Register from './Component/Register';
import Login from './Component/Login';
import Logout from './Component/Logout';
import { ThemeProvider } from './Context/ThemeContext';
import 'bootstrap/dist/css/bootstrap.min.css';
import ProductDetails from './Component/ProductDetails';
import Cart from './Component/Cart';
import Admin from './Component/Admin';
import ShowProduct from './Component/ShowProduct';
import Addproduct from './Component/Addproduct';
import Invoice from './Component/Invoice';
import Shipping from './Component/Shipping';

const router = createBrowserRouter([
  {
    path:"/",
    element:<Navbar />,
    children:[
      {
        index:"/home",
        element:<Home />
      },
      {
        path:"/home",
        element:<Home />
      },
      {
        path:"/about",
        element:<About />
      },
      {
        path:"/reg",
        element: <Register />
      },
      {
        path:"/login",
        element:<Login />
      },
      {
        path:"/logout",
        element:<Logout />
      }, {
        path: "/product/:pid",
        element: <ProductDetails />
      },
       {
        path: "/cart",
        element: <Cart />
      },
      {
        path:"/admin",
        element:<Admin />
      },
      {
        path:"/showproduct",
        element:<ShowProduct />
      },
      {
        path:"/addproduct",
        element:<Addproduct />
      },
      {
        path:"/invoice",
        element:<Invoice />
      },
       {
        path:"/shipping",
        element:<Shipping />
      }
    ]
  }
])
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(

  <ThemeProvider>
    <RouterProvider router={router} />
  </ThemeProvider>
 
);
reportWebVitals();
