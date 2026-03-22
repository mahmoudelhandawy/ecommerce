import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import {
  FaShippingFast,
  FaShieldAlt,
  FaHeadset,
  FaReact,
} from "react-icons/fa";
import { useState } from "react";
import image from "../assets/unnamed (37).jpg";

/* ================= ANIMATION ================= */
const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export default function AboutPage() {
  /* ================= 3D hover for stats/features ================= */
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-50, 50], [6, -6]);
  const rotateY = useTransform(x, [-50, 50], [-6, 6]);
  const scale = useSpring(1, { stiffness: 120, damping: 12 });

  function handleMouseMove(e, ref) {
    const rect = ref.current.getBoundingClientRect();
    x.set(e.clientX - (rect.left + rect.width / 2));
    y.set(e.clientY - (rect.top + rect.height / 2));
    scale.set(1.05);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
    scale.set(1);
  }

  const [hoverRef, setHoverRef] = useState(null);

  /* ================= UI ================= */
  return (
    <div className="max-w-7xl mx-auto px-6 py-20 text-white">
      {/* HERO */}
      <motion.div {...fadeUp} className="text-center mb-24">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
          About <span className="text-indigo-400">Cyber Store</span>
        </h1>
        <p className="text-white/60 max-w-2xl mx-auto text-lg">
          Cyber Store is a modern ecommerce platform built with React and
          advanced UI/UX technologies to deliver a fast, smooth, and interactive
          shopping experience.
        </p>
      </motion.div>

      {/* ABOUT PLATFORM */}
      <div className="grid md:grid-cols-2 gap-14 items-center mb-28">
        <motion.img
          {...fadeUp}
          src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df"
          loading="lazy"
          className="rounded-2xl shadow-2xl hover:scale-105 transition duration-500 will-change-transform"
        />
        <motion.div {...fadeUp}>
          <h2 className="text-3xl font-bold mb-4">About The Platform</h2>
          <p className="text-white/70 mb-4 leading-relaxed">
            Cyber Store provides a modern shopping experience using the latest
            web technologies. It focuses on performance, clean UI, and 3D
            animations for smooth navigation.
          </p>
          <p className="text-white/70 leading-relaxed">
            Our goal is to deliver a fast, secure, and enjoyable ecommerce
            platform for users while demonstrating real-world frontend
            development skills.
          </p>
        </motion.div>
      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-4 gap-8 text-center mb-28">
        {[
          ["React", "Frontend"],
          ["3D UI", "Interactive"],
          ["Optimized", "Performance"],
          ["Secure", "System"],
        ].map((item, i) => (
          <motion.div
            key={i}
            ref={(el) => setHoverRef(el)}
            style={{ rotateX, rotateY, scale, transformPerspective: 600 }}
            onMouseMove={(e) =>
              hoverRef && handleMouseMove(e, { current: hoverRef })
            }
            onMouseLeave={handleMouseLeave}
            {...fadeUp}
            className="p-8 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 hover:border-indigo-400/40 transition cursor-pointer"
          >
            <h3 className="text-4xl font-bold text-indigo-400">{item[0]}</h3>
            <p className="text-white/60 mt-2">{item[1]}</p>
          </motion.div>
        ))}
      </div>

      {/* FEATURES */}
      <div className="grid md:grid-cols-4 gap-8 mb-28">
        {[
          {
            icon: <FaShippingFast />,
            title: "Fast Delivery",
            color: "text-indigo-400",
          },
          {
            icon: <FaShieldAlt />,
            title: "Secure Payment",
            color: "text-green-400",
          },
          {
            icon: <FaHeadset />,
            title: "24/7 Support",
            color: "text-purple-400",
          },
          {
            icon: <FaReact />,
            title: "Modern Technology",
            color: "text-blue-400",
          },
        ].map((f, i) => (
          <motion.div
            key={i}
            ref={(el) => setHoverRef(el)}
            style={{ rotateX, rotateY, scale, transformPerspective: 600 }}
            onMouseMove={(e) =>
              hoverRef && handleMouseMove(e, { current: hoverRef })
            }
            onMouseLeave={handleMouseLeave}
            whileHover={{ y: -6, scale: 1.03 }}
            {...fadeUp}
            className="p-8 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 text-center hover:border-indigo-400/30 transition cursor-pointer"
          >
            <div className={`text-3xl ${f.color} mb-4 flex justify-center`}>
              {f.icon}
            </div>
            <h3 className="font-bold text-xl mb-2">{f.title}</h3>
            <p className="text-white/60 text-sm">
              تجربة احترافية وسلسة لكل عملية.
            </p>
          </motion.div>
        ))}
      </div>

      {/* PARALLAX */}
      <motion.div
        {...fadeUp}
        className="h-72 rounded-2xl bg-fixed bg-center bg-cover flex items-center justify-center mb-28 relative overflow-hidden"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1519389950473-47ba0277781c)",
        }}
      >
        <div className="h-72 w-full bg-black/40 absolute"></div>
        <h2 className="text-3xl font-bold text-white z-10">Join The Community</h2>
      </motion.div>

      {/* DEVELOPER */}
      <div className="text-center mb-28 ">
        <h2 className="text-3xl font-bold mb-12">About The Developer</h2>
        <div className="grid md:grid-cols-3 gap-8 justify-center">
          <motion.div
            whileHover={{ y: -6, scale: 1.03 }}
            {...fadeUp}
            className="p-6 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 hover:border-indigo-400/30 transition max-w-sm mx-auto"
          >
            <img
              loading="lazy"
              src={image}
              className="w-30 h-30 rounded-full mx-auto mb-4 object-cover"
            />
            <h4 className="font-bold">Mahmoud Elhandawy</h4>
            <p className="text-white/60 text-sm mb-2">
              Founder & Frontend Developer
            </p>
            <p className="text-white/60 text-sm leading-relaxed">
              Computer Science student at Mansoura University, passionate about
              building modern and interactive web applications using React and
              advanced UI technologies.
            </p>
            <div className="flex justify-center gap-4 mt-4 text-xl text-white/60">
              <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
                💼
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* CTA */}
      <motion.div {...fadeUp} className="text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Explore? 🚀</h2>
        <p className="text-white/60 mb-6">
          Discover products and enjoy a smooth shopping experience.
        </p>
        <a
          href="/"
          className="inline-block px-8 py-3 bg-indigo-500 hover:bg-indigo-600 rounded-xl font-semibold transition"
        >
          Explore Now
        </a>
      </motion.div>
    </div>
  );
}
