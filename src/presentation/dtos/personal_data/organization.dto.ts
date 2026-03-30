import { IsInt, IsOptional, IsString } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateOrganizationDto extends AuditDto {
  @IsInt()
  personId!: number; // links to person of type 'company'

  @IsString()
  code!: string;

  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  address?: string | null; // JSON: avenue, street, number, position coordinates

  @IsOptional()
  @IsInt()
  organizationId?: number | null; // self-referencing for hierarchical structures

  @IsOptional()
  @IsInt()
  maxAttentionSchedule?: number | null; //1 para citas medicas por ejemplo, y n para cajas

  @IsOptional()
  @IsString()
  ticketMethodCode?: string | null; //FIFO, SCH schedule, ...

  @IsOptional()
  @IsInt()
  ticketCounter?: number | null; //Contador de tickets, deberia ser reiniciado cada dia
}

export class UpdateOrganizationDto extends CreateOrganizationDto {}








