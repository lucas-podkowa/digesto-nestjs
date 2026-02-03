import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { TiposDocumentosService } from './tipos-documentos.service';
import { CreateTipoDocumentoDto } from './dto/create-tipo-documento.dto';
import { UpdateTipoDocumentoDto } from './dto/update-tipo-documento.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Tipos Documentos')
@Controller('tipos-documentos')
export class TiposDocumentosController {
  constructor(private readonly tiposDocumentosService: TiposDocumentosService) {}

  @Post()
  create(@Body() createTipoDocumentoDto: CreateTipoDocumentoDto) {
    return this.tiposDocumentosService.create(createTipoDocumentoDto);
  }

  @Get()
  findAll() {
    return this.tiposDocumentosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.tiposDocumentosService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateTipoDocumentoDto: UpdateTipoDocumentoDto) {
    return this.tiposDocumentosService.update(id, updateTipoDocumentoDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.tiposDocumentosService.remove(id);
  }
}
