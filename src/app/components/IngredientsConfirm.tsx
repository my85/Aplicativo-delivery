import { useNavigate } from "react-router";
import { motion } from "motion/react";

export function IngredientsConfirm() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f5f5f0] flex flex-col items-center justify-center p-6">
      <motion.img
        src="/src/imports/image-6.png"
        alt="Cantinho da Pizza"
        className="w-56 h-auto mb-12"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      />

      <motion.div
        className="w-full max-w-sm text-center mb-10"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <h2 className="text-[#2c1810] text-lg font-medium uppercase tracking-wide leading-relaxed">
          Gostaria de adicionar<br />algum ingrediente a mais?
        </h2>
      </motion.div>

      <motion.div
        className="w-full max-w-sm space-y-4"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <motion.button
          onClick={() => navigate("/ingredients-select")}
          className="w-full py-4 bg-[#2e7d32] text-white rounded-lg font-bold text-lg hover:bg-[#1b5e20] transition-colors uppercase tracking-wide shadow-lg"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Sim
        </motion.button>

        <motion.button
          onClick={() => navigate("/order-summary")}
          className="w-full py-4 bg-[#DC143C] text-white rounded-lg font-bold text-lg hover:bg-[#b71c1c] transition-colors uppercase tracking-wide shadow-lg"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Não
        </motion.button>

        <motion.button
          onClick={() => navigate("/orders")}
          className="w-full py-4 bg-[#FFB800] text-[#2c1810] rounded-lg font-bold text-lg hover:bg-[#ff9800] transition-colors uppercase tracking-wide shadow-lg"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Voltar
        </motion.button>
      </motion.div>
    </div>
  );
}
