import { useEffect } from "react";
import { useNavigate } from "react-router";
import { useOrder } from "../context/OrderContext";
import { motion } from "motion/react";

export function OrderComplete() {
  const navigate = useNavigate();
  const { selectedPizza, clearOrder, getTotalPrice } = useOrder();

  useEffect(() => {
    if (!selectedPizza) {
      navigate("/orders");
    }
  }, [selectedPizza, navigate]);

  const handleNewOrder = () => {
    clearOrder();
    navigate("/home");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#2e7d32] to-[#1b5e20] flex flex-col items-center justify-center p-6">
      <motion.div
        className="text-center"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <motion.div
          className="w-32 h-32 bg-white rounded-full flex items-center justify-center mx-auto mb-8"
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <span className="text-7xl">✓</span>
        </motion.div>

        <motion.h1
          className="text-white text-3xl font-bold mb-4"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          Pedido Confirmado!
        </motion.h1>

        <motion.p
          className="text-white/90 text-lg mb-2"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          Seu pedido foi realizado com sucesso
        </motion.p>

        <motion.p
          className="text-white/80 text-sm mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }}
        >
          Tempo estimado de entrega: 30-45 minutos
        </motion.p>

        <motion.div
          className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.5 }}
        >
          <p className="text-white/70 text-sm mb-2">Valor Total</p>
          <p className="text-white text-4xl font-bold">
            {getTotalPrice() + 5}€
          </p>
          <p className="text-white/60 text-xs mt-2">Pagamento na entrega</p>
        </motion.div>

        <motion.button
          onClick={handleNewOrder}
          className="w-full max-w-sm py-4 bg-[#FFB800] text-[#2c1810] rounded-lg font-bold text-lg hover:bg-[#ff9800] transition-colors uppercase tracking-wide shadow-lg"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Fazer Novo Pedido
        </motion.button>

        <motion.p
          className="text-white/60 text-sm mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
        >
          Obrigado por escolher o Cantinho da Pizza! 🍕
        </motion.p>
      </motion.div>
    </div>
  );
}
