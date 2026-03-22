import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaGithub,
  FaArrowUp,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Footer() {
  const [showTopBtn, setShowTopBtn] = useState(false);

  // Scroll to top logic
  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.footer
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden bg-linear-to-r from-purple-700 via-pink-500 to-indigo-500 text-gray-100"
    >
      {/* Wave animation */}
      <div className="absolute -top-20 left-0 w-full overflow-hidden leading-none rotate-180">
        <svg
          className="relative block w-full h-20"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1200 120"
        >
          <path
            d="M321.39,56.16c-54.6,0-109.2,16.78-163.8,16.78C98.37,72.94,49.19,55.16,0,55.16V0H1200V27.35
            c-112.39,33.26-224.77,44.61-337.16,44.61-101.35,0-202.7-11.35-304.05-33.26C579.5,33.26,450.69,56.16,321.39,56.16Z"
            className="fill-current text-white"
          ></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10 relative z-10">
        {/* Logo */}
        <div>
          <h2 className="text-3xl font-bold mb-4">Cyber Store</h2>
          <p>Discover the best cars with amazing prices and premium quality.</p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <div className="flex flex-col gap-2">
            <Link to="/" className="hover:text-white transition">
              Home
            </Link>
            <Link to="/about" className="hover:text-white transition">
              About
            </Link>
            <Link to="/blog" className="hover:text-white transition">
              Blog
            </Link>
            <Link to="/contact" className="hover:text-white transition">
              Contact
            </Link>
          </div>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Support</h3>
          <div className="flex flex-col gap-2">
            <p className="hover:text-white cursor-pointer">Help Center</p>
            <p className="hover:text-white cursor-pointer">Terms of Service</p>
            <p className="hover:text-white cursor-pointer">Privacy Policy</p>
          </div>
        </div>

        {/* Newsletter & Social */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Subscribe & Follow</h3>
          <form className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 rounded-md text-gray-800 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-white text-purple-700 font-semibold px-4 py-2 rounded-md hover:bg-gray-200 transition"
            >
              Subscribe
            </button>
          </form>

          <div className="flex gap-4 text-xl mt-4">
            {[FaFacebookF, FaInstagram, FaTwitter, FaGithub].map((Icon, i) => (
              <motion.a
                key={i}
                whileHover={{ scale: 1.4, rotateY: 20 }}
                whileTap={{ scale: 0.9 }}
                className="cursor-pointer hover:text-white transition"
              >
                <Icon />
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/30 text-center py-4 text-sm">
        © {new Date().getFullYear()} Cyber Store. All rights reserved.
      </div>

      {/* Scroll to top button */}
      {showTopBtn && (
        <motion.button
          onClick={scrollToTop}
          whileHover={{ scale: 1.2 }}
          className="fixed bottom-8 right-8 p-3 rounded-full bg-white text-purple-700 shadow-lg z-50"
        >
          <FaArrowUp />
        </motion.button>
      )}
    </motion.footer>
  );
}
