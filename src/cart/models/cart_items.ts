import { Discount } from "@/cart/models/discount";
import { Product } from "@/products/models/product";

// Options to create a CartItem; only the product is required.
interface CartItemParams {
  id?: number;
  product: Product;
  price?: number;
  qty?: number;
  discount?: Discount;
}

// One line in the cart: a product with its price, quantity and discount.
export class CartItem {
  constructor({
    id = Date.now(),
    product,
    price = product.price,
    qty = 1,
    discount,
  }: CartItemParams) {
    this.id = id;
    this.product = product;
    this.price = price;
    this.qty = qty;
    this.discount = discount;
  }

  public id: number;
  public product: Product;
  public price: number;
  public qty: number;
  public discount?: Discount;

  // Makes a new CartItem with only the given fields changed.
  copyWith({
    id,
    product,
    price,
    qty,
    discount,
  }: Partial<CartItemParams> = {}): CartItem {
    return new CartItem({
      id: id ?? this.id,
      product: product ?? this.product,
      price: price ?? this.price,
      qty: qty ?? this.qty,
      discount: discount ?? this.discount,
    });
  }

  // Price x quantity.
  total(): number {
    return this.price * this.qty;
  }

  // The discount of this line (undefined if it has none).
  discountValue(): number | undefined | null {
    return this.discount?.discount();
  }
}
