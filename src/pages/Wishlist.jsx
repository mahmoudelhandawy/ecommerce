import { useWishlist, useCart } from "../store";
import { Trash2, ShoppingCart, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function Wishlist() {
  const { items, removeItem } = useWishlist();
  const { addItem } = useCart();
  const [loadingIds, setLoadingIds] = useState([]);

  function handleAddToCart(product) {
    setLoadingIds((prev) => [...prev, product.documentId]);

    setTimeout(() => {
      addItem(product);
      setLoadingIds((prev) => prev.filter((id) => id !== product.documentId));
    }, 500);
  }

  // 🔥 Empty State
  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center text-gray-500">
        <Heart size={50} className="mb-4 opacity-40" />
        <h2 className="text-xl font-semibold">Your wishlist is empty</h2>
        <p className="text-sm mt-1">Start adding products you love ❤️</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto mt-28 p-6">
      {/* Header */}
      <div className="mb-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Wishlist ({items.length})</h1>
      </div>

      {/* Grid */}
      <motion.div layout className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
        <AnimatePresence>
          {items.map((product) => {
            const image = product?.coverimg
              ? "http://localhost:1337" + product.coverimg.url
              : "https://via.placeholder.com/300";

            const isLoading = loadingIds.includes(product.documentId);

            return (
              <motion.div
                key={product.documentId}
                layout
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden flex flex-col"
              >
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={image}
                    alt={product.name}
                    className="w-full h-56 object-cover transition duration-500 hover:scale-110"
                  />

                  {/* Remove button */}
                  <button
                    onClick={() => removeItem(product.documentId)}
                    className="absolute top-3 right-3 bg-white/80 backdrop-blur p-2 rounded-full hover:bg-red-100 transition"
                  >
                    <Trash2 className="text-red-500" size={16} />
                  </button>
                </div>

                {/* Info */}
                <div className="p-4 flex flex-col flex-1">
                  <h2 className="font-semibold text-lg line-clamp-1">
                    {product.name}
                  </h2>

                  {/* لو عندك price ضيفه هنا */}
                  {product.price && (
                    <p className="text-gray-500 text-sm mt-1">
                      ${product.price}
                    </p>
                  )}

                  {/* Actions */}
                  <div className="mt-auto pt-4">
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleAddToCart(product)}
                      disabled={isLoading}
                      className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg font-medium text-white transition ${
                        isLoading
                          ? "bg-gray-400"
                          : "bg-blue-600 hover:bg-blue-700"
                      }`}
                    >
                      {isLoading ? (
                        "Adding..."
                      ) : (
                        <>
                          <ShoppingCart size={16} />
                          Add To Cart
                        </>
                      )}
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
