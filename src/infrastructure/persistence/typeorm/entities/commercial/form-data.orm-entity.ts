import {
  Column,
  Entity,
  Generated,
  PrimaryColumn,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { BaseAuditColumns } from "../base-audit.columns";
import { TaskOrm } from "./task.orm-entity";

@Entity({ name: "tcrm_form_data" })
export class FormDataOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "task_id", type: "uuid" })
  taskId!: string;

  @ManyToOne(() => TaskOrm)
  @JoinColumn({ name: "task_id" })
  task!: TaskOrm;

  @Column({ nullable: true, type: "varchar" })
  key!: string | null;

  @Column({ nullable: true, type: "text" })
  value!: string | null;

  @Column({ name: "meta_data", nullable: true, type: "json" })
  metaData!: any | null;
}
