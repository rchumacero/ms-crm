import { IsOptional, IsString, IsDateString, IsUUID } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateForwardDto extends AuditDto {
  @IsUUID()
  taskId!: string;

  @IsOptional()
  @IsString()
  collaboratorCode?: string | null;

  @IsOptional()
  @IsDateString()
  forwardDate?: string | null;

  @IsOptional()
  @IsString()
  actionCode?: string | null;
}

export class UpdateForwardDto extends CreateForwardDto {}

export class ForwardResponseDto extends CreateForwardDto {
  id!: string;
}
