import { useNavigate } from "react-router";
import { useOrder } from "../context/OrderContext";
import { motion } from "motion/react";

export function OrderSummary() {
  const navigate = useNavigate();
  const { selectedPizza, extraIngredients, getTotalPrice } = useOrder();

  if (!selectedPizza) {
    navigate("/orders");
    return null;
  }

  return (
    <div className="min-h-screen bg-[#f5f5f0] flex flex-col p-6">
      <motion.img
        src="/src/imports/image-6.png"
        alt="Cantinho da Pizza"
        className="w-40 h-auto mx-auto mb-8 mt-4"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      />

      <motion.div
        className="bg-white rounded-lg p-6 shadow-lg mb-6"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <h2 className="text-center text-[#2c1810] text-lg font-bold mb-6 uppercase tracking-wide">
          Pedido Completo:
        </h2>

        <div className="space-y-3 border-b-2 border-[#8B4513]/20 pb-4 mb-4">
          <div className="flex justify-between items-center">
            <span className="text-[#2c1810] font-medium">
              Pizza {selectedPizza.name}
            </span>
            <span className="text-[#2c1810] font-bold">
              {selectedPizza.price}€
            </span>
          </div>

          {extraIngredients.map((ingredient) => (
            <div key={ingredient.id} className="flex justify-between items-center">
              <span className="text-[#5c4a3a] text-sm">
                {ingredient.name}
              </span>
              <span className="text-[#5c4a3a] text-sm">
                {ingredient.price}€
              </span>
            </div>
          ))}
        </div>

        <div className="space-y-3 border-b-2 border-[#8B4513]/20 pb-4 mb-4">
          <div className="flex justify-between items-center">
            <span className="text-[#5c4a3a]">Entrega</span>
            <span className="text-[#5c4a3a]">3€</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[#5c4a3a]">Taxa de serviço</span>
            <span className="text-[#5c4a3a]">2€</span>
          </div>
        </div>

        <div className="flex justify-between items-center text-xl font-bold text-[#2c1810]">
          <span>Valor Total</span>
          <span className="text-2xl">{getTotalPrice() + 5}€</span>
        </div>
      </motion.div>

      <motion.button
        onClick={() => navigate("/payment")}
        className="w-full py-4 bg-[#FFB800] text-[#2c1810] rounded-lg font-bold text-lg hover:bg-[#ff9800] transition-colors uppercase tracking-wide shadow-lg mb-3"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        Confirmar forma de pagamento
      </motion.button>

      <button
        onClick={() => navigate("/ingredients-select")}
        className="w-full py-3 bg-[#8B4513] text-white rounded-lg font-medium hover:bg-[#6d3410] transition-colors uppercase tracking-wide"
      >
        Voltar
      </button>
    </div>
  );
}
