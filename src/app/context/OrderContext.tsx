import { createContext, useContext, useState, ReactNode } from "react";

export interface Pizza {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

export interface ExtraIngredient {
  id: string;
  name: string;
  price: number;
  image: string;
}

interface OrderContextType {
  selectedPizza: Pizza | null;
  extraIngredients: ExtraIngredient[];
  deliveryAddress: string;
  paymentMethod: string;
  selectPizza: (pizza: Pizza) => void;
  addExtraIngredient: (ingredient: ExtraIngredient) => void;
  removeExtraIngredient: (ingredientId: string) => void;
  setDeliveryAddress: (address: string) => void;
  setPaymentMethod: (method: string) => void;
  getTotalPrice: () => number;
  clearOrder: () => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [selectedPizza, setSelectedPizza] = useState<Pizza | null>(null);
  const [extraIngredients, setExtraIngredients] = useState<ExtraIngredient[]>([]);
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Dinheiro");

  const selectPizza = (pizza: Pizza) => {
    setSelectedPizza(pizza);
  };

  const addExtraIngredient = (ingredient: ExtraIngredient) => {
    setExtraIngredients((prev) => [...prev, ingredient]);
  };

  const removeExtraIngredient = (ingredientId: string) => {
    setExtraIngredients((prev) => prev.filter((i) => i.id !== ingredientId));
  };

  const getTotalPrice = () => {
    const pizzaPrice = selectedPizza?.price || 0;
    const extrasPrice = extraIngredients.reduce((sum, ing) => sum + ing.price, 0);
    return pizzaPrice + extrasPrice;
  };

  const clearOrder = () => {
    setSelectedPizza(null);
    setExtraIngredients([]);
    setDeliveryAddress("");
    setPaymentMethod("Dinheiro");
  };

  return (
    <OrderContext.Provider
      value={{
        selectedPizza,
        extraIngredients,
        deliveryAddress,
        paymentMethod,
        selectPizza,
        addExtraIngredient,
        removeExtraIngredient,
        setDeliveryAddress,
        setPaymentMethod,
        getTotalPrice,
        clearOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error("useOrder must be used within an OrderProvider");
  }
  return context;
}
