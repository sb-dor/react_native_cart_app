import { dataSource, openDatabase } from "@/_core/database/database";
import { Cart } from "../models/cart_model";
import { CartTable } from "@/_core/database/tables/cart_table";
import { CartItemTable } from "@/_core/database/tables/cart_item_table";
import { CartItem } from "../models/cart_items";
import { Product } from "@/shop/models/product";
import { PercentageDiscount } from "../models/discount";
import { DataSource } from "typeorm";

export interface ICartRepository {
  cart(): Promise<Cart | null>;

  saveCart(cart: Cart): Promise<boolean>;
}

export class CartRepositoryImpl implements ICartRepository {
  constructor({ db }: { db: DataSource }) {
    this.db = db;
  }

  private db: DataSource;

  async cart(): Promise<Cart | null> {
    const cartRepo = this.db.getRepository(CartTable);
    const cartItemsRepo = this.db.getRepository(CartItemTable);

    const carts = await cartRepo.find();
    const cartItems = await cartItemsRepo.find();

    if (carts.length === 0) return null;
    const cart = carts[0];

    return new Cart({
      cartItems: cartItems.map(
        (item) =>
          new CartItem({
            id: item.id,
            product: new Product(item.productId, item.name, item.price),
            price: item.price,
            qty: item.qty,
            discount:
              item.discountValue == null
                ? undefined
                : new PercentageDiscount(item.discountValue),
          }),
      ),
      discount:
        cart.discountValue == null
          ? undefined
          : new PercentageDiscount(cart.discountValue),
    });
  }

  async saveCart(cart: Cart): Promise<boolean> {
    return this.db.transaction(async (manager) => {
      const cartRepo = manager.getRepository(CartTable);
      const cartItemsRepo = manager.getRepository(CartItemTable);

      await cartItemsRepo.clear();
      await cartRepo.clear();

      await cartRepo.save({
        discountValue: cart.discount?.value ?? null,
        discountType: cart.discount ? "percentage" : null,
      });

      await cartItemsRepo.save(
        cart.cartItems.map((item) => ({
          id: item.id,
          productId: item.product.id,
          name: item.product.name,
          price: item.price,
          qty: item.qty,
          discountValue: item.discount?.value ?? null,
          discountType: item.discount ? "percentage" : null,
        })),
      );

      return true;
    });
  }
}
