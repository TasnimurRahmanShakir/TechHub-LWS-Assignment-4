import { useState, useEffect } from "react";
import HeroSection from "../components/home/HeroSection";
import Sidebar from "../components/home/Sidebar";
import ProductCard from "../components/home/ProductCard";
import useDebounce from "../hooks/useDebounce";
import { api } from "../utils/api";

export default function HomePage({ searchTerm }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const debouncedSearch = useDebounce(searchTerm, 500);

  const [selectedCategory, setSelectedCategory] = useState("");
  const [priceRange, setPriceRange] = useState(null);

  const [sortOption, setSortOption] = useState("Newest");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const params = {};

        if (debouncedSearch) params.q = debouncedSearch;

        // Filters
        if (selectedCategory) params.category = selectedCategory;
        if (priceRange) {
          if (priceRange.min !== undefined) params.minPrice = priceRange.min;
          if (priceRange.max !== undefined) params.maxPrice = priceRange.max;
        }

        const res = await api.getProducts(params);
        let data = res.data || [];

        if (sortOption === "Newest") {
          data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        } else if (sortOption === "Oldest") {
          data.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        } else if (sortOption === "Price: Low to High") {
          data.sort((a, b) => a.price - b.price);
        } else if (sortOption === "Price: High to Low") {
          data.sort((a, b) => b.price - a.price);
        }

        setProducts(data);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [debouncedSearch, selectedCategory, priceRange, sortOption]);

  return (
    <main className="max-w-6xl mx-auto px-4 py-12 space-y-10">
      <HeroSection />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Sidebar
          selectedCategory={selectedCategory}
          priceRange={priceRange}
          onCategoryChange={setSelectedCategory}
          onPriceChange={setPriceRange}
        />

        <div className="md:col-span-3">
          <div className="flex items-center justify-between mb-6">
            <p className="text-slate-600">Showing {products.length} products</p>
            <div className="flex items-center gap-2">
              <label
                htmlFor="sort"
                className="text-sm font-medium text-slate-700"
              >
                Sort by:
              </label>
              <select
                id="sort"
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-rose-300 bg-white"
              >
                <option>Newest</option>
                <option>Oldest</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500"></div>
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-slate-500">
              <p className="text-lg font-semibold">No products found.</p>
              <p>Try adjusting your search or filters.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
