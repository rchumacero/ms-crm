import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  IsDateString,
  IsUUID,
} from "class-validator";
import { AuditDto } from "../base.dto";

export class CreatePersonDto extends AuditDto {
  @IsOptional()
  @IsString()
  code?: string | null;

  @IsOptional()
  @IsString()
  name1?: string | null;

  @IsOptional()
  @IsString()
  name2?: string | null;

  @IsOptional()
  @IsString()
  name3?: string | null;

  @IsOptional()
  @IsString()
  surname1?: string | null;

  @IsOptional()
  @IsString()
  surname2?: string | null;

  @IsOptional()
  @IsString()
  surname3?: string | null;

  @IsOptional()
  @IsDateString()
  birthdate?: string | null;

  @IsOptional()
  @IsString()
  gender?: string | null;

  @IsEnum(["person", "company"])
  type!: "person" | "company";

  @IsOptional()
  @IsString()
  cityOrigin?: string | null;

  @IsOptional()
  @IsUUID()
  vendorId?: string | null;
}

export class UpdatePersonDto extends CreatePersonDto {}

export class PersonResponseDto extends CreatePersonDto {
  completeName?: string | null;
}
