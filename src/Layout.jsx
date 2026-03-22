import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Background3D from "./components/Background3D";

/* ================= PAGE ANIMATION ================= */
const pageVariants = {
  initial: { opacity: 0, y: 40, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -40, scale: 0.98 },
};

const pageTransition = {
  duration: 0.5,
  ease: "easeInOut",
};

export default function Layout() {
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen relative overflow-x-hidden  text-white">
      {/* 🔥 3D Background */}
      <div className="fixed inset-0 -z-10">
        <Background3D />
      </div>

      {/* 🔝 Header */}
      <Header />

      {/* 🧠 MAIN */}
      <main className="flex-1 container mx-auto px-4 md:px-6 py-10 mt-24 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 🔻 Footer */}
      <Footer />
    </div>
  );
}
