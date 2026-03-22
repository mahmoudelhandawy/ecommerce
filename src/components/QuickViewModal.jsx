import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingCart, Heart, Eye } from "lucide-react";
import { useCart, useWishlist } from "../store";
import { useNavigate } from "react-router-dom";
import { useEffect, useMemo } from "react";

export default function QuickViewModal({ product, open, onClose }) {
  const { addItem } = useCart();
  const { items, toggleItem } = useWishlist();
  const navigate = useNavigate();

  if (!product) return null;

  /* ================= DATA ================= */

  const image = product?.coverimg?.url
    ? "http://localhost:1337" + product.coverimg.url
    : "https://placehold.co/400x300";

  const rating = product?.rating || 4.5;
  const reviews = product?.reviews_count || 120;
  const sold = product?.sold || 80;
  const stock = product?.stock ?? 10;
  const badge = product?.badge || null;

  const original = product?.originl_price || 0;
  const discount = product?.discount_price || 0;

  const isFavorite = useMemo(() => {
    return items.some((item) => item.documentId === product.documentId);
  }, [items, product]);

  /* ================= ESC CLOSE ================= */

  useEffect(() => {
    function handleEsc(e) {
      if (e.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  /* ================= ACTION ================= */

  function handleBuyNow() {
    addItem(product);
    onClose();
    navigate("/cart");
  }

  function handleViewDetails() {
    onClose();
    navigate(`/product/${product.documentId}`);
  }

  /* ================= UI ================= */

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative bg-[#0f172a] text-white rounded-3xl max-w-5xl w-full grid md:grid-cols-2 overflow-hidden shadow-2xl border border-white/10"
            >
              {/* close */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-20 bg-black/40 p-2 rounded-full"
              >
                <X size={20} />
              </button>

              {/* image */}
              <div className="relative">
                <img src={image} className="w-full h-full object-cover" />

                {badge && (
                  <div className="absolute top-4 left-4 bg-indigo-600 px-3 py-1 rounded-full text-sm">
                    {badge}
                  </div>
                )}
              </div>

              {/* info */}
              <div className="p-8 flex flex-col gap-5">
                <h2 className="text-3xl font-bold">{product.name}</h2>

                <p className="text-gray-400">
                  {product.description || "No description available"}
                </p>

                {/* rating */}
                <div className="flex items-center gap-2">
                  <span className="text-yellow-400">⭐ {rating}</span>
                  <span className="text-gray-400">({reviews} reviews)</span>
                </div>

                {/* sold */}
                <div className="text-sm text-white/70">🔥 {sold} sold</div>

                {/* price */}
                <div className="flex items-center gap-3">
                  {original > 0 && (
                    <span className="line-through text-gray-400">
                      ${original}
                    </span>
                  )}

                  <span className="text-3xl font-bold text-indigo-400">
                    ${discount}
                  </span>
                </div>

                {/* stock */}
                <div
                  className={`text-sm ${
                    stock > 0 ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {stock > 0 ? `In Stock (${stock})` : "Out of Stock"}
                </div>

                {/* buttons */}
                <div className="flex flex-col gap-3 mt-4">
                  <button
                    disabled={stock === 0}
                    onClick={() => addItem(product)}
                    className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 py-3 rounded-xl disabled:bg-gray-600"
                  >
                    <ShoppingCart size={18} />
                    Add to Cart
                  </button>

                  <button
                    disabled={stock === 0}
                    onClick={handleBuyNow}
                    className="bg-green-600 hover:bg-green-700 py-3 rounded-xl disabled:bg-gray-600"
                  >
                    Buy Now
                  </button>

                  <button
                    onClick={handleViewDetails}
                    className="flex items-center justify-center gap-2 border border-white/20 py-3 rounded-xl"
                  >
                    <Eye size={18} />
                    View Details
                  </button>

                  <button
                    onClick={() => toggleItem(product)}
                    className="flex items-center justify-center gap-2 border border-white/20 py-3 rounded-xl"
                  >
                    <Heart
                      className={isFavorite ? "text-red-500 fill-red-500" : ""}
                    />
                    Wishlist
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
