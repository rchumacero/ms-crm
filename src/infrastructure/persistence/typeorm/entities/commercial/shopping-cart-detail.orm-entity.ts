import { Column, Entity, Generated, PrimaryColumn } from "typeorm";
import { BaseAuditColumns } from "../base-audit.columns";

@Entity({ name: "tcrm_shopping_cart_detail" })
export class ShoppingCartDetailOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "shopping_cart_id", type: "uuid" })
  shoppingCartId!: string;

  @Column({ name: "commercial_product_id", type: "uuid" })
  commercialProductId!: string;

  @Column({ name: "schedule_id", nullable: true, type: "uuid" })
  scheduleId?: string | null;

  @Column({ name: "date_shopping", type: "timestamp" })
  dateShopping!: Date;

  @Column({ name: "status", type: "varchar" })
  status!: string;
}
