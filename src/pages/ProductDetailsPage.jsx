import { useParams } from "react-router-dom";
import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useCart } from "../store";
import ProductReviews from "../components/ProductReviews";

const API = "http://localhost:1337";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { addItem } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(null);

  /* ================= FETCH ================= */
  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await axios.get(`${API}/api/cars/${id}`, {
          params: {
            populate: "*",
          },
        });

        const data = res.data.data;
        setProduct(data);
        setActiveImg(data?.coverimg?.url);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  /* ================= PRICE ================= */
  const original = product?.originl_price || 0;
  const discount = product?.discount_price || 0;

  const discountPercent = useMemo(() => {
    return original > 0
      ? Math.round(((original - discount) / original) * 100)
      : 0;
  }, [original, discount]);

  if (loading) {
    return <div className="text-white text-center py-40">Loading...</div>;
  }

  if (!product) {
    return (
      <div className="text-white text-center py-40">Product not found 🚫</div>
    );
  }

  const imageUrl = activeImg
    ? API + activeImg
    : "https://via.placeholder.com/600";

  /* ================= UI ================= */
  return (
    <div className="max-w-7xl mx-auto px-6 py-20 text-white">
      <div className="grid md:grid-cols-2 gap-14">
        {/* ================= IMAGES ================= */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="rounded-3xl overflow-hidden border border-white/10">
            <motion.img
              src={imageUrl}
              className="w-full h-[420px] object-cover"
              whileHover={{ scale: 1.05 }}
            />
          </div>

          {/* thumbnails */}
          <div className="flex gap-4">
            {product.coverimg && (
              <img
                src={API + product.coverimg.url}
                onClick={() => setActiveImg(product.coverimg.url)}
                className="w-20 h-20 object-cover rounded-xl cursor-pointer border border-white/10 hover:border-indigo-400"
              />
            )}
          </div>
        </motion.div>

        {/* ================= INFO ================= */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-6"
        >
          <h1 className="text-4xl font-bold">{product.name}</h1>

          <p className="text-white/60">
            {product.description || "No description"}
          </p>

          {/* price */}
          <div className="flex items-center gap-4">
            {original > 0 && (
              <span className="line-through text-gray-400">${original}</span>
            )}

            <span className="text-3xl font-bold text-indigo-400">
              ${discount}
            </span>

            {discountPercent > 0 && (
              <span className="bg-red-500 px-3 py-1 rounded-full text-sm">
                -{discountPercent}%
              </span>
            )}
          </div>

          {/* buttons */}
          <div className="flex gap-4 mt-4">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => addItem(product)}
              className="bg-indigo-500 px-8 py-3 rounded-xl font-semibold hover:bg-indigo-600 transition"
            >
              Add to Cart 🛒
            </motion.button>

            <button className="border border-white/20 px-8 py-3 rounded-xl hover:bg-white/10 transition">
              Buy Now ⚡
            </button>
          </div>

          {/* extra */}
          <div className="mt-6 text-sm text-white/50">
            ✔ Free shipping ✔ Secure payment ✔ 7 days return
          </div>
        </motion.div>
      </div>
      <ProductReviews />
    </div>
  );
}
