import { useLocation, NavLink, Link } from "react-router-dom";
import {
  FaHeart,
  FaShoppingCart,
  FaUser,
  FaBars,
  FaTimes,
  FaSearch,
  FaSignOutAlt,
} from "react-icons/fa";
import { useCart, useWishlist } from "../store";
import { useUser } from "../store/userStore";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef, useMemo } from "react";
import WishlistDrawer from "./WishlistDrawer";

export default function Header() {
  const { items } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { user, logout } = useUser();

  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const lastScroll = useRef(0);
  const location = useLocation();
  const userRef = useRef();

  /* ================= SCROLL ================= */
  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;

      setScrolled(current > 40);
      setHidden(current > lastScroll.current && current > 120);

      lastScroll.current = current;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ================= CLICK OUTSIDE ================= */
  useEffect(() => {
    const handler = (e) => {
      if (userRef.current && !userRef.current.contains(e.target)) {
        setUserOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  /* ================= ESC CLOSE ================= */
  useEffect(() => {
    const esc = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setUserOpen(false);
      }
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  /* ================= MEMO ================= */
  const cartCount = useMemo(() => items.length, [items]);
  const wishlistCount = useMemo(() => wishlistItems.length, [wishlistItems]);

  /* ================= ACTION ================= */
  const handleLogout = () => {
    logout();
    setUserOpen(false);
  };

  const handleSearch = (e) => {
    if (e.key === "Enter") {
      window.location.href = `/?search=${searchTerm}`;
    }
  };

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Blog", path: "/blog" },
  ];

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: hidden ? -100 : 0 }}
      transition={{ duration: 0.35 }}
      className="fixed top-0 left-0 w-full z-50 border-b border-white/10"
    >
      {/* glass */}
      <div
        className={`absolute inset-0 transition ${
          scrolled ? "backdrop-blur-xl bg-white/10" : "bg-transparent"
        }`}
      />

      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 relative z-10">
        {/* LOGO */}
        <motion.div whileHover={{ scale: 1.08 }}>
          <Link
            to="/"
            className="text-2xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
          >
            Cyber
          </Link>
        </motion.div>

        {/* NAV */}
        <nav className="hidden md:flex gap-10 text-white/80">
          {links.map((link) => (
            <NavLink key={link.name} to={link.path}>
              {({ isActive }) => (
                <motion.div
                  className="relative cursor-pointer"
                  whileHover={{ y: -2 }}
                >
                  <span
                    className={`transition ${
                      isActive ? "text-white" : "hover:text-white"
                    }`}
                  >
                    {link.name}
                  </span>

                  {/* underline */}
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] bg-indigo-400 rounded-full"
                    />
                  )}
                </motion.div>
              )}
            </NavLink>
          ))}
        </nav>

        {/* SEARCH */}
        <div className="hidden md:flex items-center bg-white/10 px-4 py-2 rounded-full w-64 border border-white/20 focus-within:ring-2 ring-indigo-500">
          <FaSearch className="text-white/60 mr-2" />
          <input
            type="text"
            placeholder="Search cars..."
            className="bg-transparent outline-none text-sm w-full text-white placeholder:text-white/50"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={handleSearch}
          />
        </div>

        {/* ICONS */}
        <div className="flex items-center gap-6 text-xl text-shadow-teal-100">
          {/* WISHLIST */}
          <motion.div
            whileTap={{ scale: 0.9 }}
            onClick={() => setWishlistOpen(true)}
            className="relative cursor-pointer"
          >
            {wishlistCount > 0 && (
              <motion.span
                className="absolute -top-2 -right-2 bg-red-500 text-xs rounded-full w-5 h-5 flex items-center justify-center"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1.2 }}
              >
                {wishlistCount}
              </motion.span>
            )}
            <FaHeart className="hover:text-red-400 transition" />
          </motion.div>

          {/* CART */}
          <Link to="/cart" className="relative">
            {cartCount > 0 && (
              <motion.span
                className="absolute -top-2 -right-2 bg-indigo-500 text-xs rounded-full w-5 h-5 flex items-center justify-center"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1.2 }}
              >
                {cartCount}
              </motion.span>
            )}
            <FaShoppingCart className="hover:text-indigo-400 transition" />
          </Link>

          {/* USER */}
          <div className="relative" ref={userRef}>
            <motion.div
              whileHover={{ scale: 1.1 }}
              onClick={() => setUserOpen((p) => !p)}
              className="cursor-pointer"
            >
              <FaUser />
            </motion.div>

            <AnimatePresence>
              {userOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="absolute right-0 mt-4 w-56 bg-black/80 backdrop-blur-xl rounded-2xl p-4 shadow-xl border border-white/10"
                >
                  {user ? (
                    <>
                      <p className="mb-2 text-sm text-white/70">
                        {user.name || user.email}
                      </p>
                      <Link to="/profile">Profile</Link>
                      <button
                        onClick={handleLogout}
                        className="text-red-400 mt-2 flex items-center gap-2"
                      >
                        <FaSignOutAlt /> Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link to="/login">Login</Link>
                      <Link to="/register">Register</Link>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* MOBILE */}
          <div
            className="md:hidden cursor-pointer"
            onClick={() => setMenuOpen(true)}
          >
            <FaBars />
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />

            <motion.div
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              className="fixed top-0 left-0 w-72 h-full bg-black z-50 p-6"
            >
              <FaTimes onClick={() => setMenuOpen(false)} />
              <nav className="mt-10 flex flex-col gap-6 text-white">
                {links.map((l) => (
                  <Link
                    key={l.name}
                    to={l.path}
                    onClick={() => setMenuOpen(false)}
                  >
                    {l.name}
                  </Link>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <WishlistDrawer open={wishlistOpen} setOpen={setWishlistOpen} />
    </motion.header>
  );
}
