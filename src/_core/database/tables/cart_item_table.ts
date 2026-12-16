import { Column, Entity, PrimaryColumn } from "typeorm";

// Table "cart_items": one row for each product line in the cart.
@Entity("cart_items")
export class CartItemTable {
  @PrimaryColumn("integer")
  id!: number;

  @Column("varchar")
  productId!: string;

  @Column("varchar")
  name!: string;

  @Column("real")
  price!: number;

  @Column("integer")
  qty!: number;

  @Column("real", { nullable: true })
  discountValue!: number | null;

  @Column("varchar", { nullable: true })
  discountType!: string | null;
}
