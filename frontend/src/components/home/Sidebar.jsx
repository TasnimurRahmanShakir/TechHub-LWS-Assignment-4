import { useEffect, useState } from "react";
import Card from "../ui/Card";
import { api } from "../../utils/api";

export default function Sidebar({
  selectedCategory,
  priceRange,
  onCategoryChange,
  onPriceChange,
}) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.getCategories();
        if (res.success) {
          setCategories(res.data);
        }
      } catch (err) {
        console.error("Failed to load categories", err);
      }
    };
    fetchCategories();
  }, []);

  // Handle Checkbox Change
  const handleCategoryClick = (categoryName) => {
    onCategoryChange((prev) => (prev === categoryName ? "" : categoryName));
  };

  return (
    <div className="md:col-span-1 space-y-4">
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Filters</h3>

        {/* Category List */}
        <div className="mb-6">
          <h4 className="font-medium text-sm mb-3 text-slate-700">Category</h4>
          <div className="space-y-2">
            {categories.map((cat) => (
              <label key={cat.id} className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="category"
                  value={cat.name}
                  checked={selectedCategory === cat.name}
                  onChange={() => handleCategoryClick(cat.name)}
                  className="w-4 h-4 text-rose-500 rounded border-slate-300"
                />
                <span className="ml-3 text-sm text-slate-700">{cat.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Filter */}
        <div className="mb-6">
          <h4 className="font-medium text-sm mb-3 text-slate-700">
            Price Range
          </h4>
          <div className="space-y-2">
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="price"
                checked={priceRange === null}
                onChange={() => onPriceChange(null)}
                className="w-4 h-4 text-rose-500"
              />
              <span className="ml-3 text-sm text-slate-700">All Prices</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="price"
                checked={priceRange?.min === 0 && priceRange?.max === 2000}
                onChange={() => onPriceChange({ min: 0, max: 2000 })}
                className="w-4 h-4 text-rose-500"
              />
              <span className="ml-3 text-sm text-slate-700">$0 - $2000</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="price"
                checked={priceRange?.min === 2000 && priceRange?.max === 5000}
                onChange={() => onPriceChange({ min: 2000, max: 5000 })}
                className="w-4 h-4 text-rose-500"
              />
              <span className="ml-3 text-sm text-slate-700">$2000 - $5000</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="price"
                checked={priceRange?.min === 5000 && !priceRange?.max}
                onChange={() => onPriceChange({ min: 5000 })}
                className="w-4 h-4 text-rose-500"
              />
              <span className="ml-3 text-sm text-slate-700">$5000+</span>
            </label>
          </div>
        </div>
      </Card>
    </div>
  );
}
