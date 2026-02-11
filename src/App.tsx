import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "@/context/CartContext";
import Index from "./pages/Index";
import Collection from "./pages/Collection";
import ProductDetail from "./pages/ProductDetail";
import NotFound from "./pages/NotFound";
import Products from "./pages/Products";
import Admin from "./pages/Admin";
import AdminLayout from "./pages/admin/AdminLayout";
import AddProduct from "./pages/admin/AddProduct";
import Inventory from "./pages/admin/Inventory";
import Orders from "./pages/admin/Orders";


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <CartProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />

            <Route path="/signup" element={<Signup />} />

            {/* USER ROUTES */}
            <Route path="/" element={<Index />} />
            <Route path="/collection/:slug" element={<Collection />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/products" element={<Products />} />
            {/* ADMIN ROUTES */}
            <Route path="/admin" element={<AdminLayout />}>
              {/* Default admin page */}
              <Route index element={<AddProduct />} />
              <Route path="add" element={<AddProduct />} />
              <Route path="inventory" element={<Inventory />} />
              <Route path="orders" element={<Orders />} />
            </Route>
            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>

        </BrowserRouter>
      </CartProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
