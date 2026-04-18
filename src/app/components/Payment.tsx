import { useState } from "react";
import { useNavigate } from "react-router";
import { useOrder } from "../context/OrderContext";
import { motion } from "motion/react";

const paymentMethods = [
  "Dinheiro",
  "Cartão de Débito",
  "Cartão de Crédito",
  "PIX",
];

export function Payment() {
  const navigate = useNavigate();
  const { setPaymentMethod, setDeliveryAddress } = useOrder();
  const [selectedMethod, setSelectedMethod] = useState("Dinheiro");
  const [address, setAddress] = useState("");

  const handleConfirm = () => {
    if (!address) {
      alert("Por favor, insira o endereço de entrega");
      return;
    }
    setPaymentMethod(selectedMethod);
    setDeliveryAddress(address);
    navigate("/order-complete");
  };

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

      <motion.h2
        className="text-center text-[#2c1810] text-lg font-bold mb-6 uppercase tracking-wide"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        Forma de Pagamento
      </motion.h2>

      <motion.div
        className="mb-6"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <label className="block text-sm text-[#2c1810] mb-2 uppercase tracking-wide">
          Endereço de Entrega
        </label>
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="w-full px-4 py-3 bg-white border-2 border-[#8B4513]/30 rounded-lg focus:border-[#FFB800] focus:outline-none transition-colors"
          placeholder="Rua, número, bairro..."
        />
      </motion.div>

      <motion.div
        className="space-y-3 mb-8"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <p className="text-sm text-[#2c1810] mb-3 uppercase tracking-wide font-medium">
          Selecione o método (Pagamento na entrega)
        </p>
        {paymentMethods.map((method, index) => (
          <motion.button
            key={method}
            onClick={() => setSelectedMethod(method)}
            className={`w-full bg-white rounded-lg p-4 flex items-center gap-4 shadow-md hover:shadow-lg transition-all border-2 ${
              selectedMethod === method
                ? "border-[#FFB800] bg-[#FFB800]/10"
                : "border-transparent"
            }`}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 * index, duration: 0.3 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="w-12 h-12 bg-[#FFB800]/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">💳</span>
            </div>

            <span className="flex-1 text-left font-medium text-[#2c1810]">
              {method}
            </span>

            {selectedMethod === method && (
              <div className="w-6 h-6 bg-[#2e7d32] rounded-full flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
            )}
          </motion.button>
        ))}
      </motion.div>

      <motion.div
        className="space-y-3"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <button
          onClick={handleConfirm}
          className="w-full py-4 bg-[#2e7d32] text-white rounded-lg font-bold text-lg hover:bg-[#1b5e20] transition-colors uppercase tracking-wide shadow-lg"
        >
          Confirmar Pedido
        </button>

        <button
          onClick={() => navigate("/order-summary")}
          className="w-full py-3 bg-[#8B4513] text-white rounded-lg font-medium hover:bg-[#6d3410] transition-colors uppercase tracking-wide"
        >
          Voltar
        </button>
      </motion.div>
    </div>
  );
}
