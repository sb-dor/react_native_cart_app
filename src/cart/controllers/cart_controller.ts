import { Product } from "@/products/models/product";
import { useCallback, useEffect, useState } from "react";
import { ICartRepository } from "../data/cart_repository";
import { CartItem } from "../models/cart_items";
import { Cart } from "../models/cart_model";

// Holds the cart state and saves the cart to the database after every change.
export function useCartController(cartRepository: ICartRepository) {
  const [cart, setState] = useState<Cart>(() => new Cart({ cartItems: [] }));

  // Reads the saved cart from the database.
  const load = useCallback(async () => {
    const localCart = await cartRepository.cart();
    if (localCart != null) {
      setState(localCart);
    }
  }, [cartRepository]);

  // Adds a product: copy the cart, change the copy, show it, then save it.
  const add = useCallback(
    async (product: Product) => {
      const next = cart.copyWith();
      next.addProduct(product);
      setState(next);
      await cartRepository.saveCart(next);
    },
    [cart, cartRepository],
  );

  // Removes the whole line from the cart.
  const remove = useCallback(
    async (cartItem: CartItem) => {
      const next = cart.copyWith();
      next.remove(cartItem);
      setState(next);
      await cartRepository.saveCart(next);
    },
    [cart, cartRepository],
  );

  // Quantity + 1 for this line.
  const increment = useCallback(
    async (cartItem: CartItem) => {
      const next = cart.copyWith();
      next.increment(cartItem);
      setState(next);
      await cartRepository.saveCart(next);
    },
    [cart, cartRepository],
  );

  // Quantity - 1 for this line (the line is removed at 0).
  const decrement = useCallback(
    async (cartItem: CartItem) => {
      const next = cart.copyWith();
      next.decrement(cartItem);
      setState(next);
      await cartRepository.saveCart(next);
    },
    [cart, cartRepository],
  );

  // Load the saved cart when the app starts.
  useEffect(() => {
    load();
  }, [load]);

  return { cart, add, remove, increment, decrement };
}
