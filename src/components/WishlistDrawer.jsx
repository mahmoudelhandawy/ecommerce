import { useWishlist, useCart } from "../store";
import { X, Heart, ShoppingCart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function WishlistDrawer({ open, setOpen }) {
  const { items, removeItem } = useWishlist();
  const { addItem } = useCart();

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, backdropFilter: "blur(6px)" }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/30 z-40"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 180 }}
            className="fixed right-0 top-0 h-full w-[380px]  z-50 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-5 border-b">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Heart size={18} /> Wishlist
                <span className="text-sm text-gray-400">({items.length})</span>
              </h2>

              <button
                onClick={() => setOpen(false)}
                className="hover:bg-gray-100 p-2 rounded-full transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-5">
              {items.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center h-full text-center text-gray-500"
                >
                  <Heart size={40} className="mb-3 opacity-40" />
                  <p className="font-medium">Your wishlist is empty</p>
                  <span className="text-sm">
                    Start adding products you love ❤️
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: {
                      transition: {
                        staggerChildren: 0.08,
                      },
                    },
                  }}
                  className="flex flex-col gap-4"
                >
                  {items.map((product) => {
                    const image = product?.coverimg
                      ? "http://localhost:1337" + product.coverimg.url
                      : "";

                    return (
                      <motion.div
                        key={product.documentId}
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        layout
                        className="flex gap-3 items-center bg-gray-50 p-3 rounded-xl"
                      >
                        <img
                          src={image}
                          className="w-16 h-16 object-cover rounded-lg"
                        />

                        <div className="flex-1">
                          <p className="text-gray-900 font-medium text-sm line-clamp-1">
                            {product.name}
                          </p>

                          <button
                            onClick={() => addItem(product)}
                            className="flex items-center gap-1 text-blue-600 text-xs mt-1 hover:underline"
                          >
                            <ShoppingCart size={14} />
                            Add to Cart
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(product.documentId)}
                          className="text-red-500 text-xs hover:underline"
                        >
                          Remove
                        </button>
                      </motion.div>
                    );
                  })}
                </motion.div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
