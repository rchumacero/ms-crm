import { IsOptional, IsString, IsInt, IsUUID } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateTaskDigitalContentDto extends AuditDto {
  @IsUUID()
  taskId!: string;

  @IsOptional()
  @IsString()
  digitalContentCode?: string | null;

  @IsOptional()
  @IsInt()
  priority?: number | null;

  @IsOptional()
  @IsString()
  type?: string | null;
}

export class UpdateTaskDigitalContentDto extends CreateTaskDigitalContentDto {}

export class TaskDigitalContentResponseDto extends CreateTaskDigitalContentDto {
  id!: string;
}
