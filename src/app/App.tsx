import { RouterProvider } from "react-router";
import { router } from "./routes";
import { AuthProvider } from "./context/AuthContext";
import { OrderProvider } from "./context/OrderContext";

export default function App() {
  return (
    <AuthProvider>
      <OrderProvider>
        <div className="size-full bg-[#f5f5f0]">
          <RouterProvider router={router} />
        </div>
      </OrderProvider>
    </AuthProvider>
  );
}