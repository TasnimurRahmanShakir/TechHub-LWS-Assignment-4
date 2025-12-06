import Card from "../ui/Card";
import { getImageUrl } from "../../utils/api";

export default function CartItem({ item, onUpdate, onRemove }) {
  const { product, quantity } = item;

  return (
    <Card className="p-4 flex gap-4">
      <img
        src={getImageUrl(product.image)}
        alt={product.title}
        className="w-24 h-24 object-cover rounded-lg bg-slate-100"
      />
      <div className="flex-1 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-semibold text-lg text-slate-900">
              {product.title}
            </h3>
            <p className="text-slate-500 text-sm">
              SKU:{" "}
              {product.category
                ? `${product.category.slice(0, 3).toUpperCase()}-${product.id
                    .toString()
                    .padStart(3, "0")}`
                : `PROD-${product.id.toString().padStart(3, "0")}`}
            </p>
          </div>
          <button
            onClick={onRemove}
            className="text-slate-400 hover:text-rose-500"
            aria-label="Remove"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => onUpdate(quantity - 1)}
              disabled={quantity <= 1}
              className="h-8 w-8 rounded-full border border-slate-200 flex items-center justify-center hover:border-rose-300 disabled:opacity-50 disabled:hover:border-slate-200"
            >
              −
            </button>
            <span className="text-sm font-semibold">{quantity}</span>
            <button
              onClick={() => onUpdate(quantity + 1)}
              className="h-8 w-8 rounded-full border border-slate-200 flex items-center justify-center hover:border-rose-300"
            >
              +
            </button>
          </div>
          <span className="text-2xl font-bold text-slate-900">
            ${(product.price * quantity).toFixed(2)}
          </span>
        </div>
      </div>
    </Card>
  );
}
