import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { motion } from "motion/react";

export function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");

    if (!email || !password) {
      setError("Preencha todos os campos");
      return;
    }

    if (!email.includes("@")) {
      setError("Digite um email válido");
      return;
    }

    const success = await login(email, password);
    if (success) {
      navigate("/home");
    } else {
      setError("Email ou senha incorretos");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleLogin();
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f0] flex flex-col items-center justify-start p-6 pt-16">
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
        <div>
          <label className="block text-sm text-[#2c1810] mb-2 uppercase tracking-wide">
            Insira o seu gmail
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyPress={handleKeyPress}
            className="w-full px-4 py-3 bg-white border-2 border-[#8B4513]/30 rounded-lg focus:border-[#FFB800] focus:outline-none transition-colors"
            placeholder="seu@email.com"
          />
        </div>

        <div>
          <label className="block text-sm text-[#2c1810] mb-2 uppercase tracking-wide">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyPress={handleKeyPress}
            className="w-full px-4 py-3 bg-white border-2 border-[#8B4513]/30 rounded-lg focus:border-[#FFB800] focus:outline-none transition-colors"
            placeholder="Insira a sua palavra-passe"
          />
        </div>

        {error && (
          <p className="text-[#DC143C] text-sm text-center">{error}</p>
        )}

        <div className="space-y-3 pt-4">
          <button
            onClick={handleLogin}
            className="w-full py-3 bg-[#2e7d32] text-white rounded-lg font-medium hover:bg-[#1b5e20] transition-colors uppercase tracking-wide"
          >
            Entrar
          </button>

          <button
            onClick={() => navigate("/register")}
            className="w-full py-3 bg-[#FFB800] text-[#2c1810] rounded-lg font-medium hover:bg-[#ff9800] transition-colors uppercase tracking-wide"
          >
            Criar Conta
          </button>

          <button
            onClick={() => navigate("/forgot-password")}
            className="w-full py-3 bg-[#FFB800] text-[#2c1810] rounded-lg font-medium hover:bg-[#ff9800] transition-colors uppercase tracking-wide"
          >
            Esqueci minha senha
          </button>
        </div>
      </motion.div>
    </div>
  );
}
