import { Product } from "@/shop/models/product";
import { useCallback, useEffect, useState } from "react";
import { CartItem } from "../models/cart_items";
import { Cart } from "../models/cart_model";
import { ICartRepository } from "../data/cart_repository";

export function useCartController(cartRepository: ICartRepository) {
  const [cart, setState] = useState<Cart>(() => new Cart({ cartItems: [] }));

  const load = useCallback(async () => {
    const localCart = await cartRepository.cart();
    if (localCart != null) {
      setState(localCart);
    }
  }, [cartRepository]);

  const add = useCallback(
    async (product: Product) => {
      const next = cart.copyWith();
      next.addProduct(product);
      setState(next);
      await cartRepository.saveCart(next);
    },
    [cart, cartRepository],
  );

  const remove = useCallback(
    async (cartItem: CartItem) => {
      const next = cart.copyWith();
      next.remove(cartItem);
      setState(next);
      await cartRepository.saveCart(next);
    },
    [cart, cartRepository],
  );

  const increment = useCallback(
    async (cartItem: CartItem) => {
      const next = cart.copyWith();
      next.increment(cartItem);
      setState(next);
      await cartRepository.saveCart(next);
    },
    [cart, cartRepository],
  );

  const decrement = useCallback(
    async (cartItem: CartItem) => {
      const next = cart.copyWith();
      next.decrement(cartItem);
      setState(next);
      await cartRepository.saveCart(next);
    },
    [cart, cartRepository],
  );

  useEffect(() => {
    load();
  }, [load]);

  return { cart, add, remove, increment, decrement };
}
