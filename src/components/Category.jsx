import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { selectedCategory } from "../store";

export default function Category({ category }) {
  const { value, setCategory } = selectedCategory();

  const id = category?.documentId;
  const name = category?.name;

  const active = value === id;

  // 3D Hover Effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const smoothX = useSpring(x, { stiffness: 80, damping: 18 });
  const smoothY = useSpring(y, { stiffness: 80, damping: 18 });

  const rotateX = useTransform(smoothY, [-50, 50], [5, -5]);
  const rotateY = useTransform(smoothX, [-50, 50], [-5, 5]);

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX);
    y.set(offsetY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  function handleChange() {
    setCategory(id);
  }

  return (
    <motion.label
      style={{ rotateX, rotateY, transformPerspective: 400 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.96 }}
      className={`flex items-center justify-between px-4 py-3 rounded-xl cursor-pointer transition-all duration-300
        ${
          active
            ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xl shadow-blue-500/40"
            : "bg-slate-800 text-gray-200 hover:bg-slate-700 hover:shadow-md"
        }
      `}
    >
      <span className="font-medium">{name}</span>

      <input
        type="radio"
        name="filter"
        checked={active}
        onChange={handleChange}
        className="hidden"
      />
    </motion.label>
  );
}
