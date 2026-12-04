/**
 * DTOs EXTERNOS: tipan la respuesta "cruda" tal como la entrega mindicador.cl.
 * El frontend nunca ve estas estructuras.
 */

/** Un indicador dentro de GET https://mindicador.cl/api */
export interface IndicadorApiDto {
  codigo: string;
  nombre: string;
  unidad_medida: string; // "Pesos" | "Porcentaje" | "Dólar"
  fecha: string; // ISO 8601
  valor: number;
}

/** Respuesta completa de GET https://mindicador.cl/api (indicadores anidados como propiedades) */
export interface IndicadoresApiResponseDto {
  version: string;
  autor: string;
  fecha: string;
  [codigo: string]: IndicadorApiDto | string;
}

/** Punto de la serie histórica */
export interface SerieItemApiDto {
  fecha: string;
  valor: number;
}

/** Respuesta de GET https://mindicador.cl/api/{codigo} */
export interface IndicadorSerieApiDto {
  version: string;
  autor: string;
  codigo: string;
  nombre: string;
  unidad_medida: string;
  serie: SerieItemApiDto[];
}
