import { IsNotEmpty, IsString } from 'class-validator';

export class ImportCsvDto {
  @IsString()
  @IsNotEmpty({ message: 'El campo "csvContent" es obligatorio.' })
  csvContent: string;
}