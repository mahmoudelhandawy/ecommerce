import { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../store";
import CartItem from "../pages/CartItem";
import CartSkeleton from "../components/CartSkeleton";
import toast from "react-hot-toast";
import { ShoppingCart } from "lucide-react";
export default function CartPage() {
  const { items = [], total = 0, removeItem } = useCart();
  const TAX_RATE = 0.14;
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);
  const [loading, setLoading] = useState(true);

  /* loading simulation */
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  /* shipping */
  const shipping = useMemo(() => {
    if (total > 5000) return 0;
    if (total > 2000) return 25;
    return 50;
  }, [total]);

  /* totals */
  const { tax, finalTotal } = useMemo(() => {
    const taxAmount = total * TAX_RATE;
    const discountAmount = total * discount;

    return {
      tax: taxAmount,
      finalTotal: total + taxAmount + shipping - discountAmount,
    };
  }, [total, discount, shipping]);

  /* coupon */
  const applyCoupon = () => {
    const code = coupon.toLowerCase();

    if (code === "react20") {
      setDiscount(0.2);
      setCouponApplied(true);
      toast.success("Coupon Applied 🎉");
    } else if (code === "react10") {
      setDiscount(0.1);
      setCouponApplied(true);
      toast.success("Coupon Applied 🎉");
    } else {
      setDiscount(0);
      setCouponApplied(false);
      toast.error("Invalid Coupon ❌");
    }
  };

  /* format */
  const formatPrice = (price) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);

  /* empty cart */
  if (!items.length && !loading) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] gap-5 text-center">
        <ShoppingCart size={60} className="text-gray-300" />

        <h1 className="text-3xl font-bold">Your cart is empty</h1>

        <p className="text-gray-500">Start adding products to your cart 🛒</p>

        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="/"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg"
        >
          Go Shopping
        </motion.a>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col lg:flex-row gap-12">
      {/* CART ITEMS */}
      <div className="flex-1 flex flex-col gap-8">
        <h1 className="text-2xl font-bold">Shopping Cart</h1>

        <AnimatePresence>
          <motion.div layout className="flex flex-col gap-6">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <CartSkeleton key={i} />
                ))
              : items.map((item) => (
                  <motion.div
                    key={item.documentId}
                    layout
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 40 }}
                    transition={{ duration: 0.3 }}
                  >
                    <CartItem product={item} />
                  </motion.div>
                ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* SUMMARY */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full lg:w-[380px] bg-black rounded-2xl shadow-xl p-6 flex flex-col gap-6 h-fit sticky top-20"
      >
        <h2 className="text-xl font-semibold">Order Summary</h2>

        {/* coupon */}
        <div className="flex gap-2">
          <input
            value={coupon}
            onChange={(e) => setCoupon(e.target.value)}
            placeholder="Enter coupon"
            className={`flex-1 border rounded-lg px-3 py-2 outline-none ${
              couponApplied ? "border-green-500" : "border-gray-300"
            }`}
          />

          <button
            onClick={applyCoupon}
            className="btn btn-secondary text-white px-4 rounded-lg hover:bg-gray-800 transition"
          >
            Apply
          </button>
        </div>

        {/* summary skeleton */}
        {loading ? (
          <div className="flex flex-col gap-4">
            <div className="h-5 bg-gray-200 rounded shimmer" />
            <div className="h-5 bg-gray-200 rounded shimmer" />
            <div className="h-5 bg-gray-200 rounded shimmer" />
            <div className="h-10 bg-gray-200 rounded shimmer mt-4" />
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <SummaryRow label="Subtotal" value={formatPrice(total)} />

            <SummaryRow label="Tax (14%)" value={formatPrice(tax)} />

            <SummaryRow label="Shipping" value={formatPrice(shipping)} />

            {discount > 0 && (
              <SummaryRow
                label={`Discount (${discount * 100}%)`}
                value={`- ${formatPrice(total * discount)}`}
              />
            )}

            <div className="border-t pt-3 flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>{formatPrice(finalTotal)}</span>
            </div>
          </div>
        )}

        {/* checkout */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.03 }}
          className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:shadow-xl transition"
        >
          Checkout
        </motion.button>
      </motion.div>
    </div>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex justify-between text-red-500">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
