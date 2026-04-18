import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { motion } from "motion/react";

export function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async () => {
    setError("");

    if (!name || !email || !password || !confirmPassword) {
      setError("Preencha todos os campos");
      return;
    }

    if (!email.includes("@")) {
      setError("Digite um email válido");
      return;
    }

    if (password.length < 6) {
      setError("A senha deve ter no mínimo 6 caracteres");
      return;
    }

    if (password !== confirmPassword) {
      setError("As senhas não coincidem");
      return;
    }

    const success = await register(email, password, name);
    if (success) {
      navigate("/home");
    } else {
      setError("Email já cadastrado");
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f0] flex flex-col items-center justify-start p-6 pt-12">
      <motion.img
        src="/src/imports/image-6.png"
        alt="Cantinho da Pizza"
        className="w-48 h-auto mb-8"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      />

      <motion.div
        className="w-full max-w-sm space-y-5"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <h2 className="text-2xl font-bold text-[#2c1810] text-center mb-6">
          Criar Conta
        </h2>

        <div>
          <label className="block text-sm text-[#2c1810] mb-2 uppercase tracking-wide">
            Nome Completo
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 bg-white border-2 border-[#8B4513]/30 rounded-lg focus:border-[#FFB800] focus:outline-none transition-colors"
            placeholder="Seu nome"
          />
        </div>

        <div>
          <label className="block text-sm text-[#2c1810] mb-2 uppercase tracking-wide">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 bg-white border-2 border-[#8B4513]/30 rounded-lg focus:border-[#FFB800] focus:outline-none transition-colors"
            placeholder="seu@email.com"
          />
        </div>

        <div>
          <label className="block text-sm text-[#2c1810] mb-2 uppercase tracking-wide">
            Senha
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 bg-white border-2 border-[#8B4513]/30 rounded-lg focus:border-[#FFB800] focus:outline-none transition-colors"
            placeholder="Sua senha"
          />
        </div>

        <div>
          <label className="block text-sm text-[#2c1810] mb-2 uppercase tracking-wide">
            Confirmar Senha
          </label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full px-4 py-3 bg-white border-2 border-[#8B4513]/30 rounded-lg focus:border-[#FFB800] focus:outline-none transition-colors"
            placeholder="Confirme sua senha"
          />
        </div>

        {error && (
          <p className="text-[#DC143C] text-sm text-center">{error}</p>
        )}

        <div className="space-y-3 pt-4">
          <button
            onClick={handleRegister}
            className="w-full py-3 bg-[#2e7d32] text-white rounded-lg font-medium hover:bg-[#1b5e20] transition-colors uppercase tracking-wide"
          >
            Cadastrar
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
