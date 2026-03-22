import { motion } from "framer-motion";
import { useCart } from "../store";
import { IoMdClose } from "react-icons/io";
import { useState } from "react";

export default function CartItem({ product }) {
  const { incrementQuantity, decrementQuantity, removeItem } = useCart();
  const [removing, setRemoving] = useState(false);

  if (!product) return null;

  const price = product?.discount_price || product?.original_price || 0;
  const total = price * (product?.quantity || 0);

  const image = product?.coverimg?.url
    ? "http://localhost:1337" + product.coverimg.url
    : "https://placehold.co/200x200";

  /* smart decrement */
  const handleDecrease = () => {
    if (product.quantity === 1) {
      setRemoving(true);

      setTimeout(() => {
        removeItem(product.documentId);
      }, 200);
    } else {
      decrementQuantity(product.documentId);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{
        opacity: removing ? 0 : 1,
        x: removing ? 100 : 0,
        scale: removing ? 0.9 : 1,
      }}
      whileHover={{ y: -5, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 200 }}
      exit={{ opacity: 0, x: 80 }}
      className="flex gap-4 items-center rounded-2xl p-4
      backdrop-blur-xl border border-white/20
      shadow-md hover:shadow-xl transition"
    >
      {/* image */}
      <div className="relative w-24 h-24 rounded-xl overflow-hidden">
        <motion.img
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.3 }}
          src={image}
          alt={product?.name}
          className="w-full h-full object-cover"
        />

        {/* remove */}
        <button
          onClick={() => removeItem(product.documentId)}
          className="absolute top-2 right-2 backdrop-blur p-1 rounded-full hover:bg-red-100 transition"
        >
          <IoMdClose className="text-red-500 text-sm" />
        </button>
      </div>

      {/* info */}
      <div className="flex-1 flex flex-col gap-2">
        <h2 className="font-medium text-sm line-clamp-1 text-orange-400">
          {product?.name}
        </h2>

        <div className="flex items-center gap-2 text-sm text-gray-300">
          <span>${price}</span>
          <span>×</span>
          <span className="text-red-600">{product?.quantity}</span>
        </div>

        <span className="text-indigo-600 font-semibold text-sm">${total}</span>
      </div>

      {/* actions */}
      <div className="flex flex-col items-end gap-3">
        <div className="flex items-center border rounded-xl overflow-hidden backdrop-blur">
          {/* - */}
          <motion.button
            whileTap={{ scale: 0.75 }}
            whileHover={{ scale: 1.1 }}
            onClick={handleDecrease}
            className={`w-9 h-9 flex items-center justify-center transition ${
              product?.quantity === 1
                ? "text-red-500 hover:bg-red-100"
                : "hover:bg-red-400"
            }`}
          >
            {product?.quantity === 1 ? "🗑" : "-"}
          </motion.button>

          {/* quantity */}
          <motion.div
            key={product?.quantity}
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="px-3 text-sm font-medium"
          >
            {product?.quantity}
          </motion.div>

          {/* + */}
          <motion.button
            whileTap={{ scale: 0.75 }}
            whileHover={{ scale: 1.1 }}
            onClick={() => incrementQuantity(product.documentId)}
            className="w-9 h-9 hover:bg-green-400 flex items-center justify-center transition"
          >
            +
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
