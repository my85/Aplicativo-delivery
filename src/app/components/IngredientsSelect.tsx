import { useState } from "react";
import { useNavigate } from "react-router";
import { useOrder, ExtraIngredient } from "../context/OrderContext";
import { motion } from "motion/react";

const availableIngredients: ExtraIngredient[] = [
  { id: "1", name: "+ QUEIJO", price: 2, image: "🧀" },
  { id: "2", name: "+ Molho de tomate", price: 1, image: "🍅" },
  { id: "3", name: "+ Cheddar", price: 3, image: "🧀" },
  { id: "4", name: "+ Bacon", price: 3, image: "🥓" },
  { id: "5", name: "+ Calabresa", price: 2, image: "🌭" },
];

export function IngredientsSelect() {
  const navigate = useNavigate();
  const { addExtraIngredient } = useOrder();
  const [selected, setSelected] = useState<string[]>([]);

  const toggleIngredient = (ingredient: ExtraIngredient) => {
    if (selected.includes(ingredient.id)) {
      setSelected(selected.filter((id) => id !== ingredient.id));
    } else {
      setSelected([...selected, ingredient.id]);
      addExtraIngredient(ingredient);
    }
  };

  const handleContinue = () => {
    navigate("/order-summary");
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
        className="text-center text-[#2c1810] text-lg font-medium mb-6 uppercase tracking-wide"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        Escolha seus ingredientes
      </motion.h2>

      <motion.div
        className="space-y-3 mb-8"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        {availableIngredients.map((ingredient, index) => (
          <motion.button
            key={ingredient.id}
            onClick={() => toggleIngredient(ingredient)}
            className={`w-full bg-white rounded-lg p-4 flex items-center gap-4 shadow-md hover:shadow-lg transition-all border-2 ${
              selected.includes(ingredient.id)
                ? "border-[#FFB800] bg-[#FFB800]/10"
                : "border-transparent"
            }`}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 * index, duration: 0.3 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="w-20 h-20 bg-[#FFB800]/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-4xl">{ingredient.image}</span>
            </div>

            <div className="flex-1 text-left">
              <h3 className="font-bold text-[#2c1810] uppercase text-sm">
                {ingredient.name}
              </h3>
              <p className="text-xs text-[#5c4a3a] mt-1">
                {ingredient.price}€
              </p>
            </div>

            {selected.includes(ingredient.id) && (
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
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <button
          onClick={handleContinue}
          className="w-full py-3 bg-[#2e7d32] text-white rounded-lg font-medium hover:bg-[#1b5e20] transition-colors uppercase tracking-wide"
        >
          Continuar
        </button>

        <button
          onClick={() => navigate("/ingredients-confirm")}
          className="w-full py-3 bg-[#8B4513] text-white rounded-lg font-medium hover:bg-[#6d3410] transition-colors uppercase tracking-wide"
        >
          Voltar
        </button>
      </motion.div>
    </div>
  );
}
