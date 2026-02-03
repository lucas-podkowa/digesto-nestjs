import { Injectable } from '@nestjs/common';
import { CreateEmpresaDto } from './dto/create-empresa.dto';
import { UpdateEmpresaDto } from './dto/update-empresa.dto';
import { PrismaService } from '../prisma/prisma.service';
import { Empresa } from '@prisma/client';

@Injectable()
export class EmpresasService {
  constructor(private prisma: PrismaService) {}

  create(createEmpresaDto: CreateEmpresaDto) {
    return this.prisma.empresa.create({
      data: createEmpresaDto,
    });
  }

  async findAll(): Promise<Empresa[]> {
    return this.prisma.empresa.findMany();
  }

  async findOne(id: number): Promise<Empresa | null> {
    return this.prisma.empresa.findUnique({
      where: { id },
    });
  }

  update(id: number, updateEmpresaDto: UpdateEmpresaDto) {
    return this.prisma.empresa.update({
      where: { id },
      data: updateEmpresaDto,
    });
  }

  remove(id: number) {
    return this.prisma.empresa.delete({
      where: { id },
    });
  }
}
