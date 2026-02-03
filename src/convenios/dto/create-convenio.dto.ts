import { ApiProperty } from '@nestjs/swagger';
import { IsDate, IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateConvenioDto {
  @ApiProperty({ required: false, nullable: true })
  @IsString()
  @IsOptional()
  numero?: string;

  @ApiProperty()
  @IsInt()
  @IsNotEmpty()
  tipoConvenioId: number;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  archivo: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  resumen?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  texto?: string;

  @ApiProperty()
  @IsDate()
  @Type(() => Date)
  fecha: Date;

  @ApiProperty()
  @IsInt()
  @IsNotEmpty()
  empresaId: number;
}
