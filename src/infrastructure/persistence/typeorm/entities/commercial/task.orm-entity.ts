import {
  Column,
  Entity,
  Generated,
  PrimaryColumn,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { BaseAuditColumns } from "../base-audit.columns";
import { AttentionOrm } from "./attention.orm-entity";

@Entity({ name: "tcrm_task" })
export class TaskOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "attention_id", type: "uuid" })
  attentionId!: string;

  @ManyToOne(() => AttentionOrm)
  @JoinColumn({ name: "attention_id" })
  attention!: AttentionOrm;

  @Column({ name: "task_id", nullable: true, type: "uuid" })
  taskId!: string | null;

  @ManyToOne(() => TaskOrm)
  @JoinColumn({ name: "task_id" })
  parentTask!: TaskOrm | null;

  @Column({ name: "task_code", nullable: true, type: "varchar" })
  taskCode!: string | null;

  @Column({ name: "task_date", nullable: true, type: "timestamp" })
  taskDate!: Date | null;

  @Column({ name: "collaborator_code", nullable: true, type: "varchar" })
  collaboratorCode!: string | null;

  @Column({ name: "received_order", nullable: true, type: "varchar" })
  receivedOrder!: string | null;

  @Column({ name: "send_order", nullable: true, type: "varchar" })
  sendOrder!: string | null;

  @Column({ name: "notes", nullable: true, type: "text" })
  notes!: string | null;
}
