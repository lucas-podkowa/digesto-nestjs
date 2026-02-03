import { Documento } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';

export class DocumentoEntity implements Documento {
  @ApiProperty()
  id: number;

  @ApiProperty({ required: false, nullable: true })
  numero: string | null;

  @ApiProperty()
  tipoDocId: number;

  @ApiProperty()
  archivo: string;

  @ApiProperty({ required: false, nullable: true })
  resumen: string | null;

  @ApiProperty({ required: false, nullable: true })
  texto: string | null;

  @ApiProperty()
  fecha: Date;
}
