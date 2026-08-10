import { Column, Entity, Generated, PrimaryColumn } from "typeorm";
import { BaseAuditColumns } from "../base-audit.columns";

@Entity({ name: "tcrm_picture" })
export class PictureOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "commercial_product_id", type: "uuid" })
  commercialProductId!: string;

  @Column({ name: "digital_content_code", type: "varchar" })
  digitalContentCode!: string;

  @Column({ name: "order", nullable: true, type: "int" })
  order?: number | null;
}
