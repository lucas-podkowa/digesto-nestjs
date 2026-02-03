import { Injectable } from '@nestjs/common';
import { CreateConvenioDto } from './dto/create-convenio.dto';
import { UpdateConvenioDto } from './dto/update-convenio.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ConveniosService {
  constructor(private prisma: PrismaService) {}

  create(createConvenioDto: CreateConvenioDto) {
    return this.prisma.convenio.create({
      data: createConvenioDto,
    });
  }

  findAll() {
    return this.prisma.convenio.findMany({
      include: {
        tipoConvenio: true,
        empresa: true,
      },
    });
  }

  findOne(id: number) {
    return this.prisma.convenio.findUnique({
      where: { id },
      include: {
        tipoConvenio: true,
        empresa: true,
      },
    });
  }

  update(id: number, updateConvenioDto: UpdateConvenioDto) {
    return this.prisma.convenio.update({
      where: { id },
      data: updateConvenioDto,
    });
  }

  remove(id: number) {
    return this.prisma.convenio.delete({
      where: { id },
    });
  }
}
