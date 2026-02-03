import { Injectable } from '@nestjs/common';
import { CreateTipoDocumentoDto } from './dto/create-tipo-documento.dto';
import { UpdateTipoDocumentoDto } from './dto/update-tipo-documento.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TiposDocumentosService {
  constructor(private prisma: PrismaService) {}

  create(createTipoDocumentoDto: CreateTipoDocumentoDto) {
    return this.prisma.tipoDoc.create({
      data: createTipoDocumentoDto,
    });
  }

  findAll() {
    return this.prisma.tipoDoc.findMany();
  }

  findOne(id: number) {
    return this.prisma.tipoDoc.findUnique({
      where: { id },
    });
  }

  update(id: number, updateTipoDocumentoDto: UpdateTipoDocumentoDto) {
    return this.prisma.tipoDoc.update({
      where: { id },
      data: updateTipoDocumentoDto,
    });
  }

  remove(id: number) {
    return this.prisma.tipoDoc.delete({
      where: { id },
    });
  }
}
