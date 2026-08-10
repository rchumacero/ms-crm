import { IsInt, IsNumber, IsOptional, IsString, IsUUID } from "class-validator";
import { Transform } from "class-transformer";
import { AuditDto } from "../base.dto";

export class CreateOrganizationDto extends AuditDto {
  @IsUUID()
  personId!: string; // links to person of type 'company'

  @IsString()
  code!: string;

  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  address?: string | null; // JSON: avenue, street, number, position coordinates

  @IsOptional()
  @Transform(({ value }) => (value === "" ? null : value))
  @IsUUID()
  organizationId?: string | null; // self-referencing for hierarchical structures

  @IsOptional()
  @IsInt()
  maxAttentionSchedule?: number | null; //1 para citas medicas por ejemplo, y n para cajas

  @IsOptional()
  @IsString()
  ticketMethodCode?: string | null; //FIFO, SCH schedule, ...

  @IsOptional()
  @IsInt()
  ticketCounter?: number | null; //Contador de tickets, deberia ser reiniciado cada dia

  @IsOptional()
  @IsString()
  type?: string | null;

  @IsOptional()
  @IsNumber()
  latitude?: number | null;

  @IsOptional()
  @IsNumber()
  longitude?: number | null;
}

export class UpdateOrganizationDto extends CreateOrganizationDto {}
