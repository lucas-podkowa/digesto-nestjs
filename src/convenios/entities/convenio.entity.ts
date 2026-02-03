import { Convenio } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';

export class ConvenioEntity implements Convenio {
  @ApiProperty()
  id: number;

  @ApiProperty({ required: false, nullable: true })
  numero: string | null;

  @ApiProperty()
  tipoConvenioId: number;

  @ApiProperty()
  archivo: string;

  @ApiProperty({ required: false, nullable: true })
  resumen: string | null;

  @ApiProperty({ required: false, nullable: true })
  texto: string | null;

  @ApiProperty()
  fecha: Date;

  @ApiProperty()
  empresaId: number;
}
