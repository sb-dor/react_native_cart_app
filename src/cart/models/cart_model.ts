import { Discount } from "@/cart/models/discount";
import { Product } from "@/products/models/product";
import { CartItem } from "./cart_items";

interface CartParams {
  cartItems: CartItem[];
  discount?: Discount;
}

// The cart: its item lines plus an optional cart-level discount.
export class Cart {
  constructor({ cartItems = [], discount }: CartParams) {
    this.cartItems = cartItems;
    this.discount = discount;
  }

  public cartItems: CartItem[];
  public discount?: Discount;

  // Makes a new Cart with a copied item list, so the old cart stays unchanged.
  copyWith({ cartItems, discount }: Partial<CartParams> = {}): Cart {
    return new Cart({
      cartItems: cartItems ?? [...this.cartItems],
      discount: discount ?? this.discount,
    });
  }

  // Adds a new line for this product.
  addProduct(product: Product) {
    this.cartItems.push(new CartItem({ product: product }));
  }

  // Quantity + 1 for this line.
  increment(cartItem: CartItem) {
    const index = this.cartItems.findIndex((item) => item.id === cartItem.id);
    if (index === -1) return;

    const item = this.cartItems[index];
    this.cartItems[index] = item.copyWith({ qty: item.qty + 1 });
  }

  // Quantity - 1 for this line; removes the line at 0.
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

  // Deletes the whole line.
  remove(cartItem: CartItem) {
    const index = this.cartItems.findIndex((item) => item.id === cartItem.id);
    if (index !== -1) {
      this.cartItems.splice(index, 1);
    }
  }

  // Sum of all line totals.
  total(): number {
    return this.cartItems.reduce((acc, item) => acc + item.total(), 0);
  }

  // Total number of items in the cart.
  totalQty(): number {
    return this.cartItems.reduce((acc, item) => acc + item.qty, 0);
  }

  // Sum of all line discounts.
  totalDiscount(): number {
    return this.cartItems.reduce(
      (acc, item) => acc + (item.discountValue() ?? 0.0),
      0,
    );
  }
}
