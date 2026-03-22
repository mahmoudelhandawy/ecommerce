import { motion } from "framer-motion";

const reviews = [
  {
    id: 1,
    name: "Ahmed",
    rating: 5,
    comment: "منتج ممتاز جدًا 🔥",
  },
  {
    id: 2,
    name: "Sara",
    rating: 4,
    comment: "جودة عالية وسعر كويس",
  },
  {
    id: 3,
    name: "Mahmoud",
    rating: 5,
    comment: "أفضل تجربة شراء 👌",
  },
];

export default function ProductReviews() {
  return (
    <div className="mt-20">
      <h2 className="text-2xl font-bold mb-8 text-white">
        Customer Reviews ⭐
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {reviews.map((review) => (
          <motion.div
            key={review.id}
            whileHover={{ y: -6 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl"
          >
            <h3 className="font-semibold mb-2 text-white">{review.name}</h3>

            <div className="text-yellow-400 mb-2">
              {"★".repeat(review.rating)}
            </div>

            <p className="text-white/60 text-sm">{review.comment}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
