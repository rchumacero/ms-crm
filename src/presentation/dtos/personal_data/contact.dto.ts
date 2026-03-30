import { IsInt, IsOptional, IsString } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateContactDto extends AuditDto {
  @IsInt()
  personId!: number; // primary person

  @IsInt()
  personCompId!: number; // related person/company

  @IsString()
  type!: string; // relative, partner, etc.

  @IsOptional()
  @IsString()
  relationDescription?: string | null;
}

export class UpdateContactDto extends CreateContactDto {}








