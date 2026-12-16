import {
  CartRepositoryImpl,
  ICartRepository,
} from "@/cart/data/cart_repository";
import {
  IProductsRepository,
  ProductRepositoryImpl,
} from "@/shop/data/products_repository";
import { createContext, ReactNode, useContext } from "react";
import { DataSource } from "typeorm";
import { openDatabase } from "./database/database";

// Everything the app needs, created once: the database and the repositories.
export class Dependencies {
  constructor({
    db,
    productsRepository,
    cartRepository,
  }: {
    db: DataSource;
    productsRepository: IProductsRepository;
    cartRepository: ICartRepository;
  }) {
    this.db = db;
    this.productsRepository = productsRepository;
    this.cartRepository = cartRepository;
  }

  public db: DataSource;
  public productsRepository: IProductsRepository;
  public cartRepository: ICartRepository;
}
