import { createContext, ReactNode, useContext } from "react";
import { useCartController } from "../controllers/cart_controller";
import { useDependencies } from "@/_core/dependencies_scope";

// Everything the cart controller returns: the cart and its actions.
type CartContextValue = ReturnType<typeof useCartController>;

// The "shelf" where the shared cart is stored.
const CartContext = createContext<CartContextValue | null>(null);

// Creates the cart controller once and shares it with every screen below.
export function CartScope({ children }: { children: ReactNode }) {
  const dependencies = useDependencies();
  const controller = useCartController(dependencies.cartRepository);
  return <CartContext value={controller}>{children}</CartContext>;
}

// Gives any screen access to the shared cart and its actions.
export function useCart() {
  const controller = useContext(CartContext);
  if (controller === null) throw new Error("CartScope is missing");
  return controller;
}
