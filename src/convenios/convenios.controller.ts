import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { ConveniosService } from './convenios.service';
import { CreateConvenioDto } from './dto/create-convenio.dto';
import { UpdateConvenioDto } from './dto/update-convenio.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Convenios')
@Controller('convenios')
export class ConveniosController {
  constructor(private readonly conveniosService: ConveniosService) {}

  @Post()
  create(@Body() createConvenioDto: CreateConvenioDto) {
    return this.conveniosService.create(createConvenioDto);
  }

  @Get()
  findAll() {
    return this.conveniosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.conveniosService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateConvenioDto: UpdateConvenioDto) {
    return this.conveniosService.update(id, updateConvenioDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.conveniosService.remove(id);
  }
}
