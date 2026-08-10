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

@Entity({ name: "tcrm_task_digital_content" })
export class TaskDigitalContentOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "task_id", type: "uuid" })
  taskId!: string;

  @ManyToOne(() => TaskOrm)
  @JoinColumn({ name: "task_id" })
  task!: TaskOrm;

  @Column({ name: "digital_content_code", nullable: true, type: "varchar" })
  digitalContentCode!: string | null;

  @Column({ nullable: true, type: "integer" })
  priority!: number | null;

  @Column({ nullable: true, type: "varchar" })
  type!: string | null;
}
