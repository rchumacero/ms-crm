import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class Organization extends BaseAuditableEntity {
  id!: number;
  personId!: number; // links to person of type 'company'
  code!: string;
  name!: string;
  address!: string | null; // JSON: avenue, street, number, position coordinates
  organizationId!: number | null; // self-referencing for hierarchical structures
  maxAttentionSchedule!: number | null; //1 para citas medicas por ejemplo, y n para cajas
  ticketMethodCode!: string | null; //FIFO, SCH schedule, ...
  ticketCounter!: number | null; //Contador de tickets, deberia ser reiniciado cada dia
}