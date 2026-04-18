import { useNavigate } from "react-router";
import { useOrder, Pizza } from "../context/OrderContext";
import { motion } from "motion/react";

const pizzas: Pizza[] = [
  {
    id: "1",
    name: "pizza mussarella",
    description: "Molho de tomate, Mussarella, orégano",
    price: 15,
    image: "mussarella",
  },
  {
    id: "2",
    name: "PIZZA CALABRESA",
    description: "Molho de tomate e cebola, mussarella, calabresa, orégano",
    price: 15,
    image: "calabresa",
  },
  {
    id: "3",
    name: "PIZZA CARNE",
    description: "Molho de tomate, carne, orégano, queijo mussarella",
    price: 15,
    image: "carne",
  },
  {
    id: "4",
    name: "PIZZA FRANGO",
    description: "massa, molho de tomate, calabresa, catupiry",
    price: 15,
    image: "frango",
  },
];

export function Orders() {
  const navigate = useNavigate();
  const { selectPizza } = useOrder();

  const handleSelectPizza = (pizza: Pizza) => {
    selectPizza(pizza);
    navigate("/ingredients-confirm");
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

      <motion.div
        className="space-y-4"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        {pizzas.map((pizza, index) => (
          <motion.button
            key={pizza.id}
            onClick={() => handleSelectPizza(pizza)}
            className="w-full bg-white rounded-lg p-4 flex items-center gap-4 shadow-md hover:shadow-lg transition-all border-2 border-transparent hover:border-[#FFB800]"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 * index, duration: 0.3 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="w-24 h-24 bg-[#FFB800]/20 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0 relative">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#D2691E] to-[#8B4513] border-4 border-[#FFB800] shadow-lg"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl">🍕</span>
              </div>
            </div>

            <div className="flex-1 text-left">
              <h3 className="font-bold text-[#2c1810] mb-1 uppercase text-sm">
                {pizza.name}
              </h3>
              <p className="text-xs text-[#5c4a3a] mb-2 leading-relaxed">
                {pizza.description}
              </p>
              <p className="font-bold text-[#2c1810] text-lg">
                {pizza.price}€
              </p>
            </div>
          </motion.button>
        ))}
      </motion.div>

      <motion.button
        onClick={() => navigate("/home")}
        className="mt-8 w-full py-3 bg-[#8B4513] text-white rounded-lg font-medium hover:bg-[#6d3410] transition-colors uppercase tracking-wide"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        Voltar
      </motion.button>
    </div>
  );
}
