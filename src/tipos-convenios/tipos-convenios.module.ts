import { Module } from '@nestjs/common';
import { TiposConveniosService } from './tipos-convenios.service';
import { TiposConveniosController } from './tipos-convenios.controller';

@Module({
  controllers: [TiposConveniosController],
  providers: [TiposConveniosService],
})
export class TiposConveniosModule {}
