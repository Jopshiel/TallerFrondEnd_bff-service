/**
 * DTOs CLIENTE: modelo limpio y simplificado que consume el frontend.
 */

export type CategoriaIndicador = 'Divisas' | 'Índices tributarios' | 'Commodities' | 'Tasas e índices';

export type UnidadIndicador = 'CLP' | 'USD' | '%';

export interface IndicatorDto {
  codigo: string;
  nombre: string;
  valor: number; // valor numérico para ordenar
  valorFormateado: string; // ej: "$ 38.500,20" o "4,50 %"
  unidad: UnidadIndicador;
  categoria: CategoriaIndicador;
  fecha: string; // ISO original
  fechaFormateada: string; // ej: "04-12-2026"
}

export interface IndicadoresClientResponseDto {
  fuente: string;
  actualizadoEn: string;
  /** true cuando la API externa falló y se entregan datos de respaldo */
  esFallback: boolean;
  mensaje: string | null;
  total: number;
  indicadores: IndicatorDto[];
}

export interface SeriePuntoDto {
  fecha: string;
  fechaFormateada: string;
  valor: number;
  valorFormateado: string;
}

export interface IndicadorDetalleClientDto {
  codigo: string;
  nombre: string;
  unidad: UnidadIndicador;
  esFallback: boolean;
  mensaje: string | null;
  variacion: number | null; // % de variación entre el último y el primer valor de la serie
  serie: SeriePuntoDto[];
}
