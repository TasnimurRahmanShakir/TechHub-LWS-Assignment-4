import Card from "../ui/Card";
import Button from "../ui/Button";
import { useCart } from "../../context/CartContext";
import { getImageUrl } from "../../utils/api"; 
export default function ProductCard({ product }) {
  const { addToCart, removeFromCart, getItemInCart } = useCart();

 
  const cartItem = getItemInCart(product.id);
  const isInCart = Boolean(cartItem);

  const handleCartAction = () => {
    if (isInCart) {
      
      removeFromCart(cartItem.id);
    } else {
      
      addToCart(product.id, 1);
    }
  };

  return (
    <Card className="overflow-hidden hover:-translate-y-1 transition-all flex flex-col h-full">
      <div className="aspect-square bg-linear-to-br from-slate-100 via-white to-rose-50 flex items-center justify-center">
        <img
          src={getImageUrl(product.image)}
          alt={product.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-5 space-y-3 flex-1 flex flex-col">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-lg text-slate-900 line-clamp-2">
            {product.title}
          </h3>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <span className="text-amber-500">⭐ {product.rating_rate}</span>
          <span className="text-slate-500">
            ({product.rating_count} reviews)
          </span>
        </div>

        
        <p className="text-slate-500 text-sm">
          Upload on:{" "}
          <span className="font-semibold">
            {new Date(product.createdAt).toLocaleDateString()}
          </span>
        </p>

        <p className="text-slate-600 text-sm line-clamp-2 flex-1">
          {product.description}
        </p>

        <div className="mt-auto pt-3 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-slate-900">
              ${product.price}
            </span>
            <span className="text-sm text-emerald-600 font-medium">
              In Stock ({product.stock})
            </span>
          </div>

          <Button
            onClick={handleCartAction}
            className={`w-full py-2.5 rounded-lg font-semibold ${
              isInCart ? "bg-slate-800 text-white" : ""
            }`}
            disabled={!isInCart && product.stock === 0}
            
            style={isInCart ? { background: "#1e293b" } : {}}
          >
            {isInCart
              ? "Remove From Cart"
              : product.stock === 0
              ? "Out of Stock"
              : "Add to Cart"}
          </Button>
        </div>
      </div>
    </Card>
  );
}
