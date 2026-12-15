import { Discount } from "@/shop/data/discount";
import { Product } from "@/shop/models/product";

interface CartItemParams {
  id?: number;
  product: Product;
  price?: number;
  qty?: number;
  discount?: Discount;
}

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

  total(): number {
    return this.price * this.qty;
  }

  discountValue(): number | undefined | null {
    return this.discount?.discount();
  }
}
