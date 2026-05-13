import { IsOptional, IsString, IsDateString, IsUUID } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateAttentionDto extends AuditDto {
  @IsOptional()
  @IsUUID()
  scheduleId?: string | null;

  @IsOptional()
  @IsString()
  processCode?: string | null;

  @IsOptional()
  @IsDateString()
  attentionDate?: string | null;
}

export class UpdateAttentionDto extends CreateAttentionDto {}

export class AttentionResponseDto extends CreateAttentionDto {
  id!: string;
}
