import { IsEmail, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateContactDto {
  @IsString()
  @MinLength(2, { message: 'El nombre debe tener al menos 2 caracteres.' })
  @MaxLength(120)
  name: string;

  @IsOptional()
  @IsEmail({}, { message: 'Ingresa un correo electrónico válido.' })
  email?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  phone?: string;

  @IsString()
  @MinLength(2, { message: 'El asunto es obligatorio.' })
  @MaxLength(160)
  subject: string;

  @IsString()
  @MinLength(10, { message: 'El mensaje debe tener al menos 10 caracteres.' })
  @MaxLength(3000)
  message: string;

  @IsOptional()
  @IsString()
  @MaxLength(60)
  source?: string;
}