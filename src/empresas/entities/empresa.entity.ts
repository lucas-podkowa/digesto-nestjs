import { Empresa } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';

export class EmpresaEntity implements Empresa {
  @ApiProperty()
  id: number;

  @ApiProperty()
  razonSocial: string;

  @ApiProperty()
  cuit: string;
}
