import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { DocumentosModule } from './documentos/documentos.module';
import { TiposDocumentosModule } from './tipos-documentos/tipos-documentos.module';
import { ConveniosModule } from './convenios/convenios.module';
import { TiposConveniosModule } from './tipos-convenios/tipos-convenios.module';
import { EmpresasModule } from './empresas/empresas.module';
import { FileLoggerMiddleware } from './common/middleware/file-logger.middleware';

@Module({
  imports: [
    PrismaModule,
    DocumentosModule,
    TiposDocumentosModule,
    ConveniosModule,
    TiposConveniosModule,
    EmpresasModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(FileLoggerMiddleware).forRoutes('*');
  }
}
