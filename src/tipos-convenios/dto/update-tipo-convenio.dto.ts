import { PartialType } from '@nestjs/swagger';
import { CreateTipoConvenioDto } from './create-tipo-convenio.dto';

export class UpdateTipoConvenioDto extends PartialType(CreateTipoConvenioDto) {}
