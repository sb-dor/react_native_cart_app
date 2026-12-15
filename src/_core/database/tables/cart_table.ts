import { Column, Entity, PrimaryColumn } from "typeorm";

@Entity("cart")
export class CartTable {
  @PrimaryColumn("integer")
  id!: number;

  @Column("real", {nullable : true})
  discountValue!: number | null;

  @Column("varchar", {nullable : true})
  discountType!: string | null;
}
