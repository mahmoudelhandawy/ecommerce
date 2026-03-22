import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useCart } from "../store";
import { ShoppingCart } from "lucide-react";
import toast from "react-hot-toast";

export default function ProductPage() {
  const { id } = useParams();
  const { addItem } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const [reviews, setReviews] = useState([
    { name: "User 1", rating: 5, comment: "Amazing product!" },
    { name: "User 2", rating: 4, comment: "Very good quality." },
  ]);

  const [newReview, setNewReview] = useState({
    name: "",
    rating: 5,
    comment: "",
  });
  const [reviewLoading, setReviewLoading] = useState(false);

  useEffect(() => {
    if (!id) return;

    async function fetchProduct() {
      try {
        setLoading(true);

        const res = await fetch(
          `http://localhost:1337/api/products/${id}?populate=*`,
        );

        if (!res.ok) {
          throw new Error("Product not found");
        }

        const data = await res.json();
        console.log("API DATA:", data);

        setProduct(data.data);
      } catch (err) {
        console.error(err);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) return <div className="text-center py-20">Loading...</div>;

  if (!product)
    return <div className="text-center py-20">Product not found</div>;

  // 🧠 Strapi structure fix
  const name = product?.attributes?.name;
  const description = product?.attributes?.description;
  const price = product?.attributes?.price || 0;

  const images =
    product?.attributes?.images?.data?.map(
      (img) => `http://localhost:1337${img.attributes.url}`,
    ) || [];

  const averageRating =
    reviews.reduce((acc, r) => acc + r.rating, 0) / (reviews.length || 1);

  function handleAddReview(e) {
    e.preventDefault();

    if (!newReview.name || !newReview.comment) {
      toast.error("Name and Comment are required");
      return;
    }

    setReviewLoading(true);

    setTimeout(() => {
      setReviews((prev) => [...prev, newReview]);
      setNewReview({ name: "", rating: 5, comment: "" });
      setReviewLoading(false);
      toast.success("Review Added!");
    }, 800);
  }

  return (
    <div className="max-w-7xl mx-auto py-16 px-6 grid md:grid-cols-2 gap-12">
      {/* IMAGE GALLERY */}
      <div className="flex flex-col gap-4">
        <motion.img
          key={activeImage}
          src={
            images[activeImage] ||
            "https://via.placeholder.com/500x400?text=No+Image"
          }
          alt="product"
          className="w-full h-[450px] object-cover rounded-2xl shadow-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        />

        <div className="flex gap-3">
          {images.length > 0 ? (
            images.map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setActiveImage(i)}
                className={`w-20 h-20 object-cover rounded-lg cursor-pointer border-2 ${
                  activeImage === i ? "border-blue-500" : "border-transparent"
                }`}
              />
            ))
          ) : (
            <span className="text-gray-400">No images available</span>
          )}
        </div>
      </div>

      {/* PRODUCT INFO */}
      <div className="flex flex-col gap-6">
        <h1 className="text-3xl font-bold">{name}</h1>
        <p className="text-gray-500">{description}</p>
        <div className="text-2xl font-bold text-blue-600">${price}</div>

        {/* QUANTITY */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="px-4 py-2 bg-gray-200 rounded-lg"
          >
            -
          </button>

          <span className="text-lg">{quantity}</span>

          <button
            onClick={() => setQuantity((q) => q + 1)}
            className="px-4 py-2 bg-gray-200 rounded-lg"
          >
            +
          </button>
        </div>

        {/* ADD TO CART */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() =>
            addItem(
              {
                id: product.id,
                name,
                price,
                image: images[0],
              },
              quantity,
            )
          }
          className="flex items-center justify-center gap-2 bg-black text-white py-4 rounded-xl text-lg font-semibold hover:bg-gray-800 transition"
        >
          <ShoppingCart /> Add To Cart
        </motion.button>

        {/* REVIEWS */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
            Customer Reviews
            <span className="text-yellow-400">
              {"★".repeat(Math.round(averageRating)) +
                "☆".repeat(5 - Math.round(averageRating))}
            </span>
            <span className="text-gray-500 text-base">({reviews.length})</span>
          </h2>

          {/* Existing Reviews */}
          {reviews.map((r, i) => (
            <div key={i} className="flex flex-col gap-1 border-b py-3">
              <div className="flex items-center gap-2">
                <span className="font-semibold">{r.name}</span>
                <span className="text-yellow-400">
                  {"★".repeat(Math.floor(r.rating)) +
                    "☆".repeat(5 - Math.floor(r.rating))}
                </span>
              </div>
              <p className="text-gray-600">{r.comment}</p>
            </div>
          ))}

          {/* Add Review */}
          <form onSubmit={handleAddReview} className="mt-6 flex flex-col gap-3">
            <input
              type="text"
              placeholder="Your Name"
              value={newReview.name}
              onChange={(e) =>
                setNewReview((prev) => ({
                  ...prev,
                  name: e.target.value,
                }))
              }
              className="border p-2 rounded-lg outline-none"
            />

            <textarea
              rows="3"
              placeholder="Your Comment"
              value={newReview.comment}
              onChange={(e) =>
                setNewReview((prev) => ({
                  ...prev,
                  comment: e.target.value,
                }))
              }
              className="border p-2 rounded-lg outline-none resize-none"
            />

            <select
              value={newReview.rating}
              onChange={(e) =>
                setNewReview((prev) => ({
                  ...prev,
                  rating: +e.target.value,
                }))
              }
              className="border p-2 rounded-lg outline-none"
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} Stars
                </option>
              ))}
            </select>

            <button
              type="submit"
              disabled={reviewLoading}
              className="bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              {reviewLoading ? "Adding..." : "Add Review"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
