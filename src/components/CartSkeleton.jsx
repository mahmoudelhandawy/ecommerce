import { motion } from "framer-motion";

export default function CartSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex gap-4 items-center rounded-2xl p-4 
      bg-white/60 backdrop-blur-xl border border-white/20 shadow-md"
    >
      {/* image */}
      <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-gray-200 shimmer" />

      {/* info */}
      <div className="flex-1 flex flex-col gap-3">
        <div className="h-4 w-3/4 rounded bg-gray-200 shimmer" />
        <div className="h-4 w-1/2 rounded bg-gray-200 shimmer" />
        <div className="h-4 w-1/3 rounded bg-gray-200 shimmer" />
      </div>

      {/* quantity */}
      <div className="w-20 h-10 rounded-xl bg-gray-200 shimmer" />
    </motion.div>
  );
}
