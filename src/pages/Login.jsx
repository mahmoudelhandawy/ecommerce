import { useState } from "react";
import { useUser } from "../store/userStore";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaEye, FaEyeSlash, FaEnvelope, FaLock } from "react-icons/fa";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useUser();
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.email || !form.password) {
      setError("Please fill all fields");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      login({ email: form.email, token: "fake-jwt-token" });
      setLoading(false);
      navigate("/profile");
    }, 1000);
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="card max-w-sm w-full"
      >
        <div className="card2 p-[2px] rounded-[22px]">
          <form onSubmit={handleSubmit} className="form">
            <h2 id="heading">Login</h2>

            {error && (
              <p className="text-red-400 text-center text-sm">{error}</p>
            )}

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
                {loading ? "Loading..." : "Login"}
              </motion.button>
            </div>

            <Link to="/register">
              <button type="button" className="button3 w-full">
                Sign Up
              </button>
            </Link>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
