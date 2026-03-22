import { motion } from "framer-motion";
import { useState } from "react";
import toast from "react-hot-toast";
import {
  FaUser,
  FaEnvelope,
  FaCommentDots,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

/* ================= ANIMATION ================= */
const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  /* ================= HANDLERS ================= */
  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({ ...prev, [name]: value }));

    if (value.trim() !== "") {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function validate() {
    const err = {};

    if (!form.name.trim()) err.name = "Name is required";

    if (!form.email.trim()) err.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      err.email = "Invalid email format";

    if (!form.message.trim()) err.message = "Message is required";

    return err;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const err = validate();
    if (Object.keys(err).length) {
      setErrors(err);
      toast.error("Please fix the errors");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      toast.success("Message sent successfully 🚀");

      setForm({ name: "", email: "", message: "" });
    }, 1200);
  }

  /* ================= UI ================= */
  return (
    <div className="max-w-7xl mx-auto px-6 py-24 text-white">
      {/* HERO */}
      <motion.div {...fadeUp} className="text-center mb-20">
        <h1 className="text-5xl font-bold mb-4">
          تواصل مع <span className="text-indigo-400">فريقنا</span>
        </h1>

        <p className="text-white/60">عندك سؤال؟ ابعتلنا وهرد عليك بسرعة ⚡</p>
      </motion.div>

      {/* INFO */}
      <div className="grid md:grid-cols-3 gap-8 mb-20">
        {[
          {
            icon: <FaPhone />,
            title: "Phone",
            value: "+20 1018019199",
          },
          {
            icon: <FaEnvelope />,
            title: "Email",
            value: "Elpop@email.com",
          },
          {
            icon: <FaMapMarkerAlt />,
            title: "Location",
            value: "Mansoura, Egypt",
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            {...fadeUp}
            whileHover={{ y: -6, scale: 1.02 }}
            className="bg-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/10 text-center hover:border-indigo-400/30 transition"
          >
            <div className="text-indigo-400 text-3xl mb-4 flex justify-center">
              {item.icon}
            </div>

            <h3 className="font-semibold text-lg">{item.title}</h3>
            <p className="text-white/60">{item.value}</p>
          </motion.div>
        ))}
      </div>

      {/* FORM + MAP */}
      <div className="grid md:grid-cols-2 gap-14">
        {/* FORM */}
        <motion.form
          onSubmit={handleSubmit}
          {...fadeUp}
          className="form-card1 max-w-xl mx-auto"
        >
          <div className="form-card2 p-[2px] rounded-[22px]">
            <div className="form bg-[#171717] rounded-[20px] p-8 flex flex-col gap-4">
              <p className="form-heading text-center text-[#64ffda] text-xl font-semibold">
                Get In Touch
              </p>

              {/* NAME */}
              <div>
                <div className="form-field">
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Name"
                    className="input-field"
                    type="text"
                  />
                </div>

                {errors.name && (
                  <p className="text-red-400 text-sm mt-1">{errors.name}</p>
                )}
              </div>

              {/* EMAIL */}
              <div>
                <div className="form-field">
                  <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email"
                    className="input-field"
                    type="email"
                  />
                </div>

                {errors.email && (
                  <p className="text-red-400 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              {/* SUBJECT */}
              <div>
                <div className="form-field">
                  <input
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Subject"
                    className="input-field"
                    type="text"
                  />
                </div>
              </div>

              {/* MESSAGE */}
              <div>
                <div className="form-field">
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Message"
                    rows="3"
                    className="input-field resize-none"
                  />
                </div>

                {errors.message && (
                  <p className="text-red-400 text-sm mt-1">{errors.message}</p>
                )}
              </div>

              {/* BUTTON */}
              <motion.button
                whileTap={{ scale: 0.95 }}
                whileHover={{ scale: loading ? 1 : 1.03 }}
                disabled={loading}
                className={`sendMessage-btn ${
                  loading && "opacity-50 cursor-not-allowed"
                }`}
              >
                {loading ? "Sending..." : "Send Message"}
              </motion.button>
            </div>
          </div>
        </motion.form>

        {/* MAP (LAZY) */}
        <motion.div
          {...fadeUp}
          className="rounded-3xl overflow-hidden border border-white/10"
        >
          <iframe
            title="map"
            loading="lazy"
            src="https://maps.google.com/maps?q=mansoura&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full min-h-[500px]"
          />
        </motion.div>
      </div>
    </div>
  );
}
