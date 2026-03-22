import { useState } from "react";
import { useUser } from "../store/userStore";
import { motion, AnimatePresence } from "framer-motion";
import { FaEye, FaEyeSlash, FaEnvelope, FaLock, FaUser } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [open, setOpen] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useUser();
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.password) {
      setError("Please fill all fields");
      return;
    }

    const emailRegex = /\S+@\S+\.\S+/;

    if (!emailRegex.test(form.email)) {
      setError("Invalid email address");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      login({
        ...form,
        token: "fake-jwt-token",
      });

      setLoading(false);
      setOpen(false);
      navigate("/profile");
    }, 1000);
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* CARD */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="card max-w-sm w-full mx-4"
            >
              <div className="card2 p-[2px] rounded-[20px]">
                <form onSubmit={handleSubmit} className="form relative">
                  {/* CLOSE */}
                  <span
                    onClick={() => setOpen(false)}
                    className="absolute top-3 right-4 text-white cursor-pointer text-xl"
                  >
                    ✕
                  </span>

                  <h2 id="heading">Register</h2>

                  {error && (
                    <p className="text-red-400 text-center text-sm">{error}</p>
                  )}

                  {/* NAME */}
                  <div className="field">
                    <FaUser className="text-white/70" />

                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="Name"
                    />
                  </div>

                  {/* EMAIL */}
                  <div className="field">
                    <FaEnvelope className="text-white/70" />

                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="Email"
                    />
                  </div>

                  {/* PASSWORD */}
                  <div className="field relative">
                    <FaLock className="text-white/70" />

                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={form.password}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="Password"
                    />

                    <span
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 cursor-pointer"
                    >
                      {showPassword ? (
                        <FaEyeSlash className="text-white/70" />
                      ) : (
                        <FaEye className="text-white/70" />
                      )}
                    </span>
                  </div>

                  {/* BUTTONS */}
                  <div className="btn">
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      whileHover={{ scale: 1.05 }}
                      disabled={loading}
                      className="button1 w-full"
                      type="submit"
                    >
                      {loading ? "Loading..." : "Register"}
                    </motion.button>

                  </div>
                    <Link to="/login">
                      <button type="button" className="button3 w-full">
                        Login
                      </button>
                    </Link>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
