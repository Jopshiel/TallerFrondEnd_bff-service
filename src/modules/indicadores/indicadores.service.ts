import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import {
  IndicadoresApiResponseDto,
  IndicadorSerieApiDto,
} from './dto/indicadores-api.dto';
import {
  IndicadorDetalleClientDto,
  IndicadoresClientResponseDto,
} from './dto/indicadores-client.dto';
import {
  mapUnidad,
  toIndicadorDetalleClient,
  toIndicadoresClientResponse,
} from './mapper/indicadores.mapper';
import { INDICADORES_FALLBACK } from './indicadores.fallback';

@Injectable()
export class IndicadoresService {
  private readonly logger = new Logger(IndicadoresService.name);

  constructor(private readonly http: HttpService) {}

  /** GET /api/indicadores -> todos los indicadores del día */
  async obtenerIndicadores(): Promise<IndicadoresClientResponseDto> {
    try {
      const { data } = await firstValueFrom(this.http.get<IndicadoresApiResponseDto>('/'));
      return toIndicadoresClientResponse(data);
    } catch (error) {
      // Resiliencia: error 5xx, timeout o red caída -> respuesta degradada, el servidor no colapsa
      this.logger.warn(`mindicador.cl no disponible: ${this.describirError(error)}`);
      return {
        ...toIndicadoresClientResponse(INDICADORES_FALLBACK),
        fuente: 'Datos de respaldo del BFF',
        esFallback: true,
        mensaje: 'La API externa no respondió. Se muestran datos de respaldo referenciales.',
      };
    }
  }

  /** GET /api/indicadores/:codigo -> serie histórica reciente de un indicador */
  async obtenerDetalle(codigo: string): Promise<IndicadorDetalleClientDto> {
    try {
      const { data } = await firstValueFrom(
        this.http.get<IndicadorSerieApiDto>(`/${encodeURIComponent(codigo)}`),
      );
      return toIndicadorDetalleClient(data);
    } catch (error) {
      this.logger.warn(`Detalle "${codigo}" no disponible: ${this.describirError(error)}`);
      const base = INDICADORES_FALLBACK[codigo];
      const respaldo = typeof base === 'object' ? base : null;
      return {
        codigo,
        nombre: respaldo?.nombre ?? codigo,
        unidad: mapUnidad(respaldo?.unidad_medida ?? 'Pesos'),
        esFallback: true,
        mensaje: 'No fue posible obtener el historial desde la API externa.',
        variacion: null,
        serie: [], // vacío estructurado
      };
    }
  }

  private describirError(error: unknown): string {
    if (error && typeof error === 'object' && 'message' in error) {
      return String((error as { message: string }).message);
    }
    return 'error desconocido';
  }
}
