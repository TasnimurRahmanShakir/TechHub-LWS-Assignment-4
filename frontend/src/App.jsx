import { useState } from "react";
import { CartProvider, useCart } from "./context/CartContext";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import HomePage from "./pages/HomePage";
import CartPage from "./pages/CartPage";

function MainLayout() {
  const [activeRoute, setActiveRoute] = useState("home");
  const [searchTerm, setSearchTerm] = useState("");
  const { cartCount } = useCart();

  return (
    <>
      <Navbar
        onNavigate={setActiveRoute}
        cartCount={cartCount}
        onSearch={setSearchTerm}
      />

      {activeRoute === "home" ? (
        <HomePage searchTerm={searchTerm} />
      ) : (
        <CartPage onNavigate={setActiveRoute} />
      )}

      <Footer />
    </>
  );
}

function App() {
  return (
    <CartProvider>
      <MainLayout />
    </CartProvider>
  );
}

export default App;
