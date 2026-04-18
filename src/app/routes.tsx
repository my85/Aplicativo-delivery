import { createBrowserRouter } from "react-router";
import { SplashScreen } from "./components/SplashScreen";
import { Login } from "./components/Login";
import { Home } from "./components/Home";
import { Orders } from "./components/Orders";
import { IngredientsConfirm } from "./components/IngredientsConfirm";
import { IngredientsSelect } from "./components/IngredientsSelect";
import { OrderSummary } from "./components/OrderSummary";
import { Payment } from "./components/Payment";
import { OrderComplete } from "./components/OrderComplete";
import { ForgotPassword } from "./components/ForgotPassword";
import { Register } from "./components/Register";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <SplashScreen />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />,
  },
  {
    path: "/home",
    element: <Home />,
  },
  {
    path: "/orders",
    element: <Orders />,
  },
  {
    path: "/ingredients-confirm",
    element: <IngredientsConfirm />,
  },
  {
    path: "/ingredients-select",
    element: <IngredientsSelect />,
  },
  {
    path: "/order-summary",
    element: <OrderSummary />,
  },
  {
    path: "/payment",
    element: <Payment />,
  },
  {
    path: "/order-complete",
    element: <OrderComplete />,
  },
]);
