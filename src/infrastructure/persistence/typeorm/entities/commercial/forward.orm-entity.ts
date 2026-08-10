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

@Entity({ name: "tcrm_forward" })
export class ForwardOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "task_id", type: "uuid" })
  taskId!: string;

  @ManyToOne(() => TaskOrm)
  @JoinColumn({ name: "task_id" })
  task!: TaskOrm;

  @Column({ name: "collaborator_code", nullable: true, type: "varchar" })
  collaboratorCode!: string | null;

  @Column({ name: "forward_date", nullable: true, type: "timestamp" })
  forwardDate!: Date | null;

  @Column({ name: "action_code", nullable: true, type: "varchar" })
  actionCode!: string | null;
}
