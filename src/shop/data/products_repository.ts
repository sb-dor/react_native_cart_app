import { Product } from "../models/product";

export interface IProductsRepository {
  products(): Promise<Product[]>;
}

export class ProductRepositoryImpl implements IProductsRepository {
  async products(): Promise<Product[]> {
    // wait 1.5 seconds, like a slow server
    await new Promise((resolve) => setTimeout(resolve, 1500));

    return [
      { id: "1", name: "Apple", price: 1 },
      { id: "2", name: "Bread", price: 3 },
      { id: "3", name: "Milk", price: 2 },
    ];
  }
}
