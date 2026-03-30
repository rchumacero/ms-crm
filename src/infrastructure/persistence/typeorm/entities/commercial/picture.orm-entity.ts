import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tpicture' })
export class PictureOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'commercial_product_id', type: 'int' })
  commercialProductId!: number;

  @Column({ name: 'digital_content_code', type: 'varchar' })
  digitalContentCode!: string;

  @Column({ name: 'order', type: 'int', nullable: true })
  order?: number | null;

}
