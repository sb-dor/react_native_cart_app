import { Product } from "@/shop/models/product";
import { useCallback, useState } from "react";
import { Cart } from "../models/cart";
import { CartItem } from "../models/cart_items";

export function useCartController() {
  const [cart, setState] = useState<Cart>(() => new Cart({ cartItems: [] }));

  const add = useCallback((product: Product) => {
    setState((old) => {
      const cart = old.copyWith();
      cart.addProduct(product);
      return cart;
    });
  }, []);

  const remove = useCallback(
    (cartItem: CartItem) =>
      setState((old) => {
        const cart = old.copyWith();
        cart.remove(cartItem);
        return cart;
      }),
    [],
  );

  return { cart, add, remove };
}
