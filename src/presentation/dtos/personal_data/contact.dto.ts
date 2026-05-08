import { IsInt, IsOptional, IsString, IsUUID } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateContactDto extends AuditDto {
  @IsUUID()
  personId!: string; // primary person

  @IsUUID()
  personCompId!: string; // related person/company

  @IsString()
  type!: string; // relative, partner, etc.

  @IsOptional()
  @IsString()
  relationDescription?: string | null;
}

export class UpdateContactDto extends CreateContactDto {}








