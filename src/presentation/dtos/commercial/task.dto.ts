import { IsOptional, IsString, IsDateString, IsUUID } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateTaskDto extends AuditDto {
  @IsUUID()
  attentionId!: string;

  @IsOptional()
  @IsUUID()
  taskId?: string | null;

  @IsOptional()
  @IsString()
  taskCode?: string | null;

  @IsOptional()
  @IsDateString()
  taskDate?: string | null;

  @IsOptional()
  @IsString()
  collaboratorCode?: string | null;

  @IsOptional()
  @IsString()
  receivedOrder?: string | null;

  @IsOptional()
  @IsString()
  sendOrder?: string | null;

  @IsOptional()
  @IsString()
  notes?: string | null;
}

export class UpdateTaskDto extends CreateTaskDto {}

export class TaskResponseDto extends CreateTaskDto {
  id!: string;
}
