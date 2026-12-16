import { Column, Entity, PrimaryColumn } from "typeorm";

// Table "cart": the cart itself; it only holds the cart-level discount.
@Entity("cart")
export class CartTable {
  @PrimaryColumn("integer")
  id!: number;

  @Column("real", {nullable : true})
  discountValue!: number | null;

  @Column("varchar", {nullable : true})
  discountType!: string | null;
}
