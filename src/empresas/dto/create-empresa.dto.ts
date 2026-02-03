import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateEmpresaDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  razonSocial: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  cuit: string;
}
