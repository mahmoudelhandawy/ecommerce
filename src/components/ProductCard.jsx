import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useCart, useWishlist } from "../store";
import { Heart, ShoppingCart, Eye } from "lucide-react";
import { useState, useMemo, memo } from "react";
import QuickViewModal from "./QuickViewModal";
import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {
  const { addItem } = useCart();
  const { items, toggleItem } = useWishlist();
  const navigate = useNavigate();

  const [imgLoaded, setImgLoaded] = useState(false);
  const [adding, setAdding] = useState(false);
  const [quickView, setQuickView] = useState(false);

  /* ================= 3D ================= */

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const smoothX = useSpring(x, { stiffness: 120, damping: 18 });
  const smoothY = useSpring(y, { stiffness: 120, damping: 18 });

  const rotateX = useTransform(smoothY, [-60, 60], [4, -4]);
  const rotateY = useTransform(smoothX, [-60, 60], [-4, 4]);

  const scale = useSpring(1, { stiffness: 120, damping: 12 });

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();

    x.set(e.clientX - (rect.left + rect.width / 2));
    y.set(e.clientY - (rect.top + rect.height / 2));
    scale.set(1.04);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
    scale.set(1);
  }

  /* ================= DATA ================= */

  const image = product?.coverimg?.url
    ? "http://localhost:1337" + product.coverimg.url
    : "https://placehold.co/400x300";

  const rating = product?.rating || 4.5;
  const sold = product?.sold || 80;
  const badge = product?.badge || null;

  const original = product?.originl_price || 0;
  const discount = product?.discount_price || 0;

  const isFavorite = useMemo(() => {
    return items.some((item) => item.documentId === product.documentId);
  }, [items, product]);

  /* ================= ACTION ================= */

  function handleAddToCart() {
    setAdding(true);
    addItem(product);

    setTimeout(() => setAdding(false), 1000);
  }

  /* ================= UI ================= */

  return (
    <>
      <motion.div
        style={{
          rotateX,
          rotateY,
          scale,
          transformPerspective: 1200,
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative rounded-3xl overflow-hidden bg-white/5 backdrop-blur-xl border border-white/10 shadow-xl"
      >
        {/* badge */}
        {badge && (
          <div className="absolute top-4 left-4 bg-indigo-600 px-3 py-1 rounded-full text-sm z-20">
            {badge}
          </div>
        )}

        {/* wishlist */}
        <button
          onClick={() => toggleItem(product)}
          className="absolute top-4 right-4 bg-black/40 p-2 rounded-full z-20"
        >
          <Heart
            size={20}
            className={isFavorite ? "text-red-500 fill-red-500" : "text-white"}
          />
        </button>

        {/* image */}
        <div
          onClick={() => setQuickView(true)}
          className="relative h-60 cursor-pointer overflow-hidden"
        >
          {!imgLoaded && (
            <div className="absolute inset-0 bg-gray-300 animate-pulse" />
          )}

          <motion.img
            src={image}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
          />
        </div>

        {/* overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/40 opacity-0 group-hover:opacity-100 transition backdrop-blur-sm">
          <button
            onClick={handleAddToCart}
            className="flex items-center gap-2 bg-white text-black px-6 py-2 rounded-xl"
          >
            <ShoppingCart size={18} />
            {adding ? "✔ Added" : "Add to Cart"}
          </button>

          <button
            onClick={() => setQuickView(true)}
            className="flex items-center gap-2 border border-white/30 px-5 py-2 rounded-xl"
          >
            <Eye size={18} />
            Quick View
          </button>
        </div>

        {/* info */}
        <div className="p-4 text-white flex flex-col gap-2">
          <h2
            onClick={() => navigate(`/product/${product.documentId}`)}
            className="text-lg font-semibold hover:text-indigo-400 cursor-pointer"
          >
            {product?.name}
          </h2>

          <div className="flex items-center gap-2">
            {original > 0 && (
              <span className="line-through text-gray-400">${original}</span>
            )}

            <span className="text-xl font-bold text-indigo-400">
              ${discount}
            </span>
          </div>

          <div className="flex justify-between text-sm text-white/70">
            <span>⭐ {rating}</span>
            <span>🔥 {sold} sold</span>
          </div>
        </div>
      </motion.div>

      {/* modal */}
      <QuickViewModal
        product={product}
        open={quickView}
        onClose={() => setQuickView(false)}
      />
    </>
  );
}

export default memo(ProductCard);
