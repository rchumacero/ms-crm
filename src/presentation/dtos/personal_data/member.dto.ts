import { IsInt, IsOptional, IsString } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateMemberDto extends AuditDto {
  @IsInt()
  organizationProductServiceId!: number;

  @IsInt()
  personId!: number; // the member

  @IsOptional()
  @IsString()
  type?: string | null;

  @IsOptional()
  @IsString()
  status?: string | null;
}

export class UpdateMemberDto extends CreateMemberDto {}








