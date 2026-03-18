import { createHashRouter } from "react-router";
import FrontendLayout from "./layout/FrontendLayout";
import AdminLayout from "./layout/AdminLayout";
import Home from "./view/front/Home";
import Products from "./view/front/Products";
import SingleProduct from "./view/front/SingleProduct";
import Cart from "./view/front/Cart";
import Checkout from "./view/front/Checkout";
import Login from "./view/front/Login";
import NotFound from "./view/front/NotFound";
import AdminProducts from "./view/Admin/AdminProducts";
import AdminOrders from "./view/Admin/AdminOrders";

export const router = createHashRouter([
  {
    path: "/",
    element: <FrontendLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "products",
        element: <Products />,
      },
      {
        path: "products/:id",
        element: <SingleProduct />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "checkout",
        element: <Checkout />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
  {
    path: "admin",
    element: <AdminLayout />,
    children: [
      {
        path: "product",
        element: <AdminProducts />,
      },
      {
        path: "order",
        element: <AdminOrders />,
      },
    ],
  },
]);
