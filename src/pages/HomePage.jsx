import { useEffect, useState, useMemo, Suspense, lazy } from "react";
import axios from "axios";
import Category from "../components/Category";
import { selectedCategory } from "../store";
import { motion, useScroll, useTransform } from "framer-motion";
import SkeletonCard from "../components/ProductSkeleton";
import Hero from "../components/Hero";

/* ================= LAZY ================= */
const ProductCard = lazy(() => import("../components/ProductCard"));

/* ================= API ================= */
const API = "http://localhost:1337/api";

/* ================= DEBOUNCE ================= */
function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}

/* ================= EMPTY ================= */
function EmptyState() {
  return (
    <div className="col-span-full text-center py-20">
      <p className="text-lg font-medium">No products found 🚫</p>
    </div>
  );
}

/* ================= ERROR ================= */
function ErrorState({ retry }) {
  return (
    <div className="col-span-full text-center py-20">
      <p className="text-red-500 mb-4">حصل خطأ في تحميل البيانات ⚠️</p>
      <button
        onClick={retry}
        className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
      >
        Retry
      </button>
    </div>
  );
}

export default function HomePage() {
  const { value, setCategory } = selectedCategory();

  const [searchValue, setSearchValue] = useState("");
  const debouncedSearch = useDebounce(searchValue);

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  /* ================= SCROLL ================= */
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 120]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  /* ================= FETCH ================= */
  const fetchData = async () => {
    setLoading(true);
    setError(false);

    try {
      const [catRes, prodRes] = await Promise.all([
        axios.get(`${API}/categories`, {
          params: { populate: "*" },
        }),
        axios.get(`${API}/cars`, {
          params: {
            populate: ["coverimg", "category"],
            pagination: { page: 1, pageSize: 200 },
            ...(value && {
              filters: {
                category: { documentId: { $eq: value } },
              },
            }),
          },
        }),
      ]);

      setCategories(catRes?.data?.data || []);
      setProducts(prodRes?.data?.data || []);
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [value]);

  /* ================= FILTER ================= */
  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      p?.name?.toLowerCase().includes(debouncedSearch.toLowerCase()),
    );
  }, [products, debouncedSearch]);

  const filteredCategories = useMemo(() => {
    return categories.filter((c) =>
      c?.name?.toLowerCase().includes(debouncedSearch.toLowerCase()),
    );
  }, [categories, debouncedSearch]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col gap-16">
      {/* ================= HERO ================= */}
      <motion.section
        style={{ y: heroY, opacity: heroOpacity }}
        className="space-y-10"
      >
        <Hero searchValue={searchValue} setSearchValue={setSearchValue} />
      </motion.section>

      {/* ================= CONTENT ================= */}
      <div className="flex flex-col lg:flex-row gap-10">
        {/* ================= CATEGORY ================= */}
        <div className="w-full lg:w-1/4">
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl p-6">
            <h2 className="text-xl font-semibold mb-5">Categories</h2>

            <div className="flex flex-col gap-3">
              <label
                onClick={() => setCategory("")}
                className={`cursor-pointer px-3 py-2 rounded-lg transition ${
                  !value ? "bg-indigo-600 text-white" : "hover:bg-gray-100"
                }`}
              >
                All Categories
              </label>

              {filteredCategories.map((cat) => (
                <Category key={cat.documentId} category={cat} />
              ))}
            </div>
          </div>
        </div>

        {/* ================= PRODUCTS ================= */}
        <div className="w-full">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Featured Cars</h2>

            <span className="text-gray-500 text-sm">
              {filteredProducts.length} products
            </span>
          </div>

          {/* ================= GRID ================= */}
          <Suspense
            fallback={
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {Array.from({ length: 8 }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            }
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {loading ? (
                Array.from({ length: 8 }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))
              ) : error ? (
                <ErrorState retry={fetchData} />
              ) : filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <ProductCard key={product.documentId} product={product} />
                ))
              ) : (
                <EmptyState />
              )}
            </div>
          </Suspense>
        </div>
      </div>
    </div>
  );
}
