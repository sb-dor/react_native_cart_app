import { Product } from "@/products/models/product";
import { DataSource } from "typeorm";

export interface IProductCreationRepository {
    insert(product: Product): Promise<boolean>
}

export class Product$CreationRepositoryImpl implements IProductCreationRepository {
    constructor({db} : {db: DataSource}) {
        this.db = db;
    }

    private db: DataSource;

    async insert(product: Product): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
}

export class Product$UpdateRepositoryImpl implements IProductCreationRepository {
    constructor({db} : {db: DataSource}) {
        this.db = db;
    }

    private db: DataSource;

    async insert(product: Product): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
}