import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { TiposConveniosService } from './tipos-convenios.service';
import { CreateTipoConvenioDto } from './dto/create-tipo-convenio.dto';
import { UpdateTipoConvenioDto } from './dto/update-tipo-convenio.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Tipos Convenios')
@Controller('tipos-convenios')
export class TiposConveniosController {
  constructor(private readonly tiposConveniosService: TiposConveniosService) {}

  @Post()
  create(@Body() createTipoConvenioDto: CreateTipoConvenioDto) {
    return this.tiposConveniosService.create(createTipoConvenioDto);
  }

  @Get()
  findAll() {
    return this.tiposConveniosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.tiposConveniosService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateTipoConvenioDto: UpdateTipoConvenioDto) {
    return this.tiposConveniosService.update(id, updateTipoConvenioDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.tiposConveniosService.remove(id);
  }
}
