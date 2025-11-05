
import './index.css'
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Layout/Root';
import Home from './Page/Home/Home';
import About from './Page/Home/HomeComponents/About';
import Contact from './Page/Home/HomeComponents/Contact';
import Blog from './Page/Home/HomeComponents/Blog';
import AllProduct from './Page/Home/HomeComponents/AllProduct';
import Shop from './Page/Home/HomeComponents/Shop';
import Pages from './Page/Home/HomeComponents/Pages';


const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
      {
        index:true,
        element: <Home></Home>
      },
      {
        path: "/about",
        element: <About></About>
      },
      {
        path: "/contact",
        element: <Contact></Contact>
      },
      {
        path:"/blog",
        element: <Blog></Blog>
      },
      {
        path:"/product",
        element: <AllProduct></AllProduct>
      } ,
      {
        path:"/shop",
        element: <Shop></Shop>
      } ,
      {
        path:"/pages",
        element: <Pages></Pages>
      } , 
    ],
  },
]);

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <RouterProvider router={router} />,
);

