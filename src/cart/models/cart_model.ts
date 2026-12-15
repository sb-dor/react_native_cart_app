import { Discount } from "@/cart/models/discount";
import { Product } from "@/shop/models/product";
import { CartItem } from "./cart_items";

interface CartParams {
  cartItems: CartItem[];
  discount?: Discount;
}

export class Cart {
  constructor({ cartItems = [], discount }: CartParams) {
    this.cartItems = cartItems;
    this.discount = discount;
  }

  public cartItems: CartItem[];
  public discount?: Discount;

  copyWith({ cartItems, discount }: Partial<CartParams> = {}): Cart {
    return new Cart({
      cartItems: cartItems ?? [...this.cartItems],
      discount: discount ?? this.discount,
    });
  }

  addProduct(product: Product) {
    this.cartItems.push(new CartItem({ product: product }));
  }

  increment(cartItem: CartItem) {
    const index = this.cartItems.findIndex((item) => item.id === cartItem.id);
    if (index === -1) return;

    const item = this.cartItems[index];
    this.cartItems[index] = item.copyWith({ qty: item.qty + 1 });
  }

  decrement(cartItem: CartItem) {
    const index = this.cartItems.findIndex((item) => item.id === cartItem.id);
    if (index === -1) return;

    const item = this.cartItems[index];
    if (item.qty > 1) {
      this.cartItems[index] = item.copyWith({ qty: item.qty - 1 });
    } else {
      this.cartItems.splice(index, 1); // going below 1 removes the line
    }
  }

  remove(cartItem: CartItem) {
    const index = this.cartItems.findIndex((item) => item.id === cartItem.id);
    if (index !== -1) {
      this.cartItems.splice(index, 1);
    }
  }

  total(): number {
    return this.cartItems.reduce((acc, item) => acc + item.total(), 0);
  }

  totalQty(): number {
    return this.cartItems.reduce((acc, item) => acc + item.qty, 0);
  }

  totalDiscount(): number {
    return this.cartItems.reduce(
      (acc, item) => acc + (item.discountValue() ?? 0.0),
      0,
    );
  }
}
