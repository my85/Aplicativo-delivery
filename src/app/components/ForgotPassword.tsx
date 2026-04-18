import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { motion } from "motion/react";

export function ForgotPassword() {
  const navigate = useNavigate();
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleReset = async () => {
    if (!email) {
      setError("Digite seu email");
      return;
    }

    const success = await resetPassword(email);
    if (success) {
      setMessage("Instruções enviadas para seu email!");
      setError("");
      setTimeout(() => navigate("/login"), 3000);
    } else {
      setError("Email não encontrado");
      setMessage("");
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f0] flex flex-col items-center justify-start p-6 pt-20">
      <motion.img
        src="/src/imports/image-6.png"
        alt="Cantinho da Pizza"
        className="w-56 h-auto mb-12"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      />

      <motion.div
        className="w-full max-w-sm space-y-6"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <h2 className="text-2xl font-bold text-[#2c1810] text-center mb-6">
          Recuperar Senha
        </h2>

        <div>
          <label className="block text-sm text-[#2c1810] mb-2 uppercase tracking-wide">
            Digite seu email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 bg-white border-2 border-[#8B4513]/30 rounded-lg focus:border-[#FFB800] focus:outline-none transition-colors"
            placeholder="seu@email.com"
          />
        </div>

        {error && (
          <p className="text-[#DC143C] text-sm text-center">{error}</p>
        )}

        {message && (
          <p className="text-[#2e7d32] text-sm text-center">{message}</p>
        )}

        <div className="space-y-3 pt-4">
          <button
            onClick={handleReset}
            className="w-full py-3 bg-[#2e7d32] text-white rounded-lg font-medium hover:bg-[#1b5e20] transition-colors uppercase tracking-wide"
          >
            Recuperar Senha
          </button>

          <button
            onClick={() => navigate("/login")}
            className="w-full py-3 bg-[#8B4513] text-white rounded-lg font-medium hover:bg-[#6d3410] transition-colors uppercase tracking-wide"
          >
            Voltar ao Login
          </button>
        </div>
      </motion.div>
    </div>
  );
}
