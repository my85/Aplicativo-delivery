import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Header } from "./Header";

export function Home() {
  const navigate = useNavigate();

  const handleWhatsApp = () => {
    // Substitua pelo número real do WhatsApp do estabelecimento
    // Formato: código do país + DDD + número (sem espaços ou caracteres especiais)
    const whatsappNumber = "5511999999999";
    const message = encodeURIComponent("Olá! Gostaria de fazer um pedido no Cantinho da Pizza.");
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#f5f5f0] flex flex-col">
      <Header showLogout={true} title="Cantinho da Pizza" />

      <div className="flex-1 flex flex-col items-center justify-center p-6">
      <motion.img
        src="/src/imports/image-6.png"
        alt="Cantinho da Pizza"
        className="w-64 h-auto mb-16"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      />

      <motion.div
        className="w-full max-w-sm space-y-4"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <motion.button
          onClick={() => navigate("/orders")}
          className="w-full py-4 bg-[#FFB800] text-[#2c1810] rounded-lg font-bold text-lg hover:bg-[#ff9800] transition-colors uppercase tracking-wide shadow-lg"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Fazer Pedido
        </motion.button>

        <motion.button
          onClick={handleWhatsApp}
          className="w-full py-4 bg-[#FFB800] text-[#2c1810] rounded-lg font-bold text-lg hover:bg-[#ff9800] transition-colors uppercase tracking-wide shadow-lg"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Falar com Atendente
        </motion.button>
      </motion.div>
      </div>
    </div>
  );
}
