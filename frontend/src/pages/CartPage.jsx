import CartItem from "../components/cart/CartItem";
import Card from "../components/ui/Card";
import { useCart } from "../context/CartContext";

export default function CartPage({ onNavigate }) {
  const { cartItems, updateQuantity, removeFromCart } = useCart();

  // Calculate Totals
  const subtotal = cartItems.reduce((sum, item) => {
    const price = item.product ? item.product.price : 0;
    return sum + price * item.quantity;
  }, 0);

  return (
    <main className="max-w-6xl mx-auto px-4 py-10 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500 font-semibold uppercase tracking-wide">
            Your bag
          </p>
          <h1 className="text-3xl font-semibold text-slate-900">
            Shopping Cart
          </h1>
        </div>
        <button
          onClick={() => onNavigate("home")}
          className="text-sm font-semibold text-rose-500 hover:text-rose-600 flex items-center gap-2"
        >
          <span>Continue shopping</span>
          
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cartItems.length === 0 && <p>Your cart is empty.</p>}
          {cartItems.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onUpdate={(qty) =>
                updateQuantity(item.id, qty, item.product.stock)
              }
              onRemove={() => removeFromCart(item.id)}
            />
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="p-6 sticky top-24 space-y-6">
            <h2 className="text-xl font-semibold mb-6">Order Summary</h2>
            <div className="space-y-3 border-slate-200">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span className="text-emerald-600 font-semibold">Free</span>
              </div>
              <div className="flex justify-between text-xl font-bold pt-3 text-slate-900">
                <span>Total</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
}
