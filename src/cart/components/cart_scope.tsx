import { createContext, ReactNode, useContext } from "react";
import { useCartController } from "../controllers/cart_controller";
import { useDependencies } from "@/_core/dependencies_scope";

type CartContextValue = ReturnType<typeof useCartController>;

const CartContext = createContext<CartContextValue | null>(null);

export function CartScope({ children }: { children: ReactNode }) {
  const dependencies = useDependencies();
  const controller = useCartController(dependencies.cartRepository);
  return <CartContext value={controller}>{children}</CartContext>;
}

export function useCart() {
  const controller = useContext(CartContext);
  if (controller === null) throw new Error("CartScope is missing");
  return controller;
}
