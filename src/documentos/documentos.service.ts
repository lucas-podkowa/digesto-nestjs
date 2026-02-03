import { Injectable } from '@nestjs/common';
import { CreateDocumentoDto } from './dto/create-documento.dto';
import { UpdateDocumentoDto } from './dto/update-documento.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DocumentosService {
  constructor(private prisma: PrismaService) {}

  create(createDocumentoDto: CreateDocumentoDto) {
    return this.prisma.documento.create({
      data: createDocumentoDto,
    });
  }

  findAll() {
    return this.prisma.documento.findMany({
      include: { tipoDoc: true },
    });
  }

  findOne(id: number) {
    return this.prisma.documento.findUnique({
      where: { id },
      include: { tipoDoc: true },
    });
  }

  update(id: number, updateDocumentoDto: UpdateDocumentoDto) {
    return this.prisma.documento.update({
      where: { id },
      data: updateDocumentoDto,
    });
  }

  remove(id: number) {
    return this.prisma.documento.delete({
      where: { id },
    });
  }
}
