import { TipoDoc } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';

export class TipoDocumento implements TipoDoc {
  @ApiProperty()
  id: number;

  @ApiProperty()
  nombre: string;

  @ApiProperty({ required: false, nullable: true })
  descripcion: string | null;

  @ApiProperty()
  activo: boolean;
}
