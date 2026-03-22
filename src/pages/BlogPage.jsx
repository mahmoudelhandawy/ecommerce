import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

/* ================= ANIMATION ================= */
const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
};
const postsData = [
  {
    id: 1,
    title: "Best Tech Products 2026",
    desc: "Discover the latest tech gadgets dominating the market.",
    content:
      "Technology in 2026 is evolving rapidly with AI devices and smart ecosystems.",
    image: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f",
    category: "Technology",
    date: "Mar 10, 2026",
  },
  {
    id: 2,
    title: "Future of Artificial Intelligence",
    desc: "AI is transforming industries worldwide.",
    content:
      "Artificial intelligence powers healthcare, robotics and automation.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
    category: "AI",
    date: "Mar 8, 2026",
  },
  {
    id: 3,
    title: "Smart Devices Revolution",
    desc: "Smart gadgets are changing daily life.",
    content: "IoT devices connect homes, businesses and cities together.",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    category: "Gadgets",
    date: "Mar 5, 2026",
  },
  {
    id: 4,
    title: "Cyber Security Tips",
    desc: "Protect your digital identity.",
    content: "Cybersecurity is essential in the modern digital world.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3",
    category: "Security",
    date: "Feb 28, 2026",
  },
];

export default function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);

  const perPage = 4;

  /* ================= FETCH ================= */
  useEffect(() => {
    const timer = setTimeout(() => {
      setPosts(postsData);
    }, 700);

    return () => clearTimeout(timer);
  }, []);

  /* ================= FILTER ================= */
  const categories = ["All", ...new Set(postsData.map((p) => p.category))];

  const filtered = posts
    .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
    .filter((p) => (category === "All" ? true : p.category === category));

  const totalPages = Math.ceil(filtered.length / perPage);

  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  /* ================= SINGLE VIEW ================= */
  if (selected) {
    return (
      <motion.div
        {...fadeUp}
        className="max-w-4xl mx-auto px-6 py-20 text-white"
      >
        <button
          onClick={() => {
            setSelected(null);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="text-indigo-400 mb-6 font-semibold"
        >
          ← Back
        </button>

        <img
          src={selected.image}
          loading="lazy"
          className="rounded-xl mb-6 w-full object-cover"
        />

        <h1 className="text-4xl font-bold mb-3">{selected.title}</h1>

        <p className="text-white/50 mb-6">
          {selected.category} • {selected.date}
        </p>

        <p className="text-white/70 leading-relaxed">{selected.content}</p>
      </motion.div>
    );
  }

  /* ================= MAIN ================= */
  return (
    <div className="max-w-7xl mx-auto px-6 py-20 text-white">
      {/* HERO */}
      <motion.div {...fadeUp} className="text-center mb-14">
        <h1 className="text-5xl font-bold mb-4">
          Our <span className="text-indigo-400">Blog</span>
        </h1>

        <p className="text-white/60">Insights, news and technology updates</p>
      </motion.div>

      {/* FEATURED */}
      {posts[0] && (
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="grid md:grid-cols-2 gap-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden mb-16"
        >
          <img
            src={posts[0].image}
            loading="lazy"
            className="h-full object-cover"
          />

          <div className="p-8 flex flex-col justify-center">
            <p className="text-indigo-400 text-sm mb-2">Featured</p>

            <h2 className="text-3xl font-bold mb-3">{posts[0].title}</h2>

            <p className="text-white/60 mb-4">{posts[0].desc}</p>

            <button
              onClick={() => setSelected(posts[0])}
              className="text-indigo-400 font-semibold"
            >
              Read Article →
            </button>
          </div>
        </motion.div>
      )}

      {/* SEARCH + FILTER */}
      <div className="flex flex-col md:flex-row gap-4 mb-12">
        <input
          placeholder="Search articles..."
          className="bg-white/5 border border-white/10 p-3 rounded-lg flex-1 outline-none focus:border-indigo-400"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />

        <select
          className="bg-white/5 border border-white/10 p-3 rounded-lg outline-none"
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
        >
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* GRID */}
      <div className="grid lg:grid-cols-4 gap-10">
        {/* BLOG */}
        <div className="lg:col-span-3 grid md:grid-cols-2 gap-8">
          {posts.length === 0 &&
            Array(4)
              .fill(0)
              .map((_, i) => (
                <div
                  key={i}
                  className="h-60 bg-white/10 animate-pulse rounded-xl"
                />
              ))}

          {paginated.length === 0 && (
            <p className="text-white/50 col-span-full text-center">
              No articles found 🚫
            </p>
          )}

          {paginated.map((post) => (
            <motion.div
              key={post.id}
              whileHover={{ y: -6, scale: 1.02 }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden"
            >
              <img
                src={post.image}
                loading="lazy"
                className="h-44 w-full object-cover"
              />

              <div className="p-5">
                <div className="flex justify-between text-xs text-white/40 mb-2">
                  <span>{post.category}</span>
                  <span>{post.date}</span>
                </div>

                <h2 className="font-bold text-lg mb-2">{post.title}</h2>

                <p className="text-white/60 text-sm mb-3">{post.desc}</p>

                <button
                  onClick={() => setSelected(post)}
                  className="text-indigo-400 font-semibold"
                >
                  Read More →
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* SIDEBAR */}
        <div className="space-y-6">
          <h3 className="font-bold text-xl mb-2">Trending</h3>

          {posts.slice(1, 5).map((post) => (
            <div
              key={post.id}
              onClick={() => setSelected(post)}
              className="flex gap-3 cursor-pointer hover:scale-105 transition"
            >
              <img
                src={post.image}
                loading="lazy"
                className="w-16 h-16 rounded-lg object-cover"
              />

              <div>
                <p className="text-sm font-semibold">{post.title}</p>

                <p className="text-xs text-white/40">{post.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PAGINATION */}
      <div className="flex justify-center gap-3 mt-14">
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setPage(i + 1);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className={`px-4 py-2 rounded-lg border transition ${
              page === i + 1
                ? "bg-indigo-500 text-white border-indigo-500"
                : "border-white/10 text-white/70 hover:border-indigo-400"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
