import { motion, useScroll, useTransform } from "framer-motion";
import Hero3DScene from "./Hero3DScene";
import { useState } from "react";

export default function Hero({ searchValue, setSearchValue }) {
  const [localSearch, setLocalSearch] = useState(searchValue || "");

  const { scrollY } = useScroll();

  // 🔥 cinematic motion
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 0.85]);

  function handleSearch(e) {
    e.preventDefault();
    setSearchValue(localSearch);
  }

  return (
    <section className="relative w-full min-h-[100vh] overflow-hidden flex items-center px-6 md:px-20">
      {/* 🔥 3D (نبعت scrollY نفسه مش get) */}
      <div className="absolute inset-0 z-0">
        <Hero3DScene scrollY={scrollY} />
      </div>

      {/* overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/70 to-black z-[1]" />

      {/* glow */}
      <div className="absolute w-[400px] h-[400px] bg-indigo-500/20 blur-[150px] top-[-100px] left-[-100px]" />

      {/* content */}
      <motion.div
        style={{ y, opacity, scale }}
        className="relative z-10 max-w-2xl"
      >
        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
            <span className="text-indigo-400">Cyber Store</span>
          <br />
          دي تجربة بيع حقيقية 🚀
        </h1>

        <p className="text-white/70 mt-6 text-lg">
          تجربة E-commerce مصممة بعقلية تسويقية — سرعة، فخامة، وتحويل المستخدم
          لعميل.
        </p>

        {/* search */}
        <form
          onSubmit={handleSearch}
          className="mt-8 flex bg-white/10 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 shadow-lg"
        >
          <input
            type="text"
            placeholder="ابحث عن المنتج..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="flex-1 px-5 py-4 bg-transparent text-white outline-none placeholder:text-white/40"
          />

          <button className="bg-gradient-to-r from-indigo-500 to-purple-500 px-6 text-white font-semibold hover:scale-105 transition">
            بحث
          </button>
        </form>
      </motion.div>
    </section>
  );
}
