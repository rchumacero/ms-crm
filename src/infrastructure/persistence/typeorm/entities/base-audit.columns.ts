import { Column } from 'typeorm';

export abstract class BaseAuditColumns {
  @Column({ name: 'created_by', nullable: true, type: 'varchar' })
  createdBy!: string | null;

  @Column({ name: 'created_at', nullable: true, type: 'timestamp' })
  createdAt!: Date | null;

  @Column({ name: 'updated_by', nullable: true, type: 'varchar' })
  updatedBy!: string | null;

  @Column({ name: 'updated_at', nullable: true, type: 'timestamp' })
  updatedAt!: Date | null;

  @Column({ name: 'deleted_by', nullable: true, type: 'varchar' })
  deletedBy!: string | null;

  @Column({ name: 'deleted_at', nullable: true, type: 'timestamp' })
  deletedAt!: Date | null;
}








