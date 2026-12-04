import { Controller, Get, Param } from '@nestjs/common';
import { IndicadoresService } from './indicadores.service';
import {
  IndicadorDetalleClientDto,
  IndicadoresClientResponseDto,
} from './dto/indicadores-client.dto';

@Controller('indicadores')
export class IndicadoresController {
  constructor(private readonly indicadoresService: IndicadoresService) {}

  // GET /api/indicadores
  @Get()
  obtenerTodos(): Promise<IndicadoresClientResponseDto> {
    return this.indicadoresService.obtenerIndicadores();
  }

  // GET /api/indicadores/:codigo
  @Get(':codigo')
  obtenerDetalle(@Param('codigo') codigo: string): Promise<IndicadorDetalleClientDto> {
    return this.indicadoresService.obtenerDetalle(codigo);
  }
}
