import { dataSource, openDatabase } from "@/_core/database/database";
import { Cart } from "../models/cart_model";
import { CartTable } from "@/_core/database/tables/cart_table";
import { CartItemTable } from "@/_core/database/tables/cart_item_table";
import { CartItem } from "../models/cart_items";
import { Product } from "@/shop/models/product";
import { PercentageDiscount } from "../models/discount";
import { DataSource } from "typeorm";

// What the app can do with the saved cart (the implementation behind it can change).
export interface ICartRepository {
  cart(): Promise<Cart | null>;

  saveCart(cart: Cart): Promise<boolean>;
}

// The class that really talks to the database through TypeORM.
export class CartRepositoryImpl implements ICartRepository {
  constructor({ db }: { db: DataSource }) {
    this.db = db;
  }

  private db: DataSource;

  // Reads the saved cart and its items; returns null if nothing is saved yet.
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

  // Replaces the saved cart with this one, all or nothing (one transaction).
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
