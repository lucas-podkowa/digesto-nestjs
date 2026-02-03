import { Module } from '@nestjs/common';
import { TiposDocumentosService } from './tipos-documentos.service';
import { TiposDocumentosController } from './tipos-documentos.controller';

@Module({
  controllers: [TiposDocumentosController],
  providers: [TiposDocumentosService],
})
export class TiposDocumentosModule {}
