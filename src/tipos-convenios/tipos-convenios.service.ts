import { Injectable } from '@nestjs/common';
import { CreateTipoConvenioDto } from './dto/create-tipo-convenio.dto';
import { UpdateTipoConvenioDto } from './dto/update-tipo-convenio.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TiposConveniosService {
  constructor(private prisma: PrismaService) {}

  create(createTipoConvenioDto: CreateTipoConvenioDto) {
    return this.prisma.tipoConvenio.create({
      data: createTipoConvenioDto,
    });
  }

  findAll() {
    return this.prisma.tipoConvenio.findMany();
  }

  findOne(id: number) {
    return this.prisma.tipoConvenio.findUnique({
      where: { id },
    });
  }

  update(id: number, updateTipoConvenioDto: UpdateTipoConvenioDto) {
    return this.prisma.tipoConvenio.update({
      where: { id },
      data: updateTipoConvenioDto,
    });
  }

  remove(id: number) {
    return this.prisma.tipoConvenio.delete({
      where: { id },
    });
  }
}
