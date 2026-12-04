import {
  IndicadorApiDto,
  IndicadoresApiResponseDto,
  IndicadorSerieApiDto,
} from '../dto/indicadores-api.dto';
import {
  CategoriaIndicador,
  IndicadorDetalleClientDto,
  IndicadoresClientResponseDto,
  IndicatorDto,
  UnidadIndicador,
} from '../dto/indicadores-client.dto';

/**
 * Mapper puro: transforma DTOs externos en DTOs de cliente.
 * No hace peticiones ni tiene efectos secundarios, por lo que es fácil de testear.
 */

const CATEGORIAS: Record<string, CategoriaIndicador> = {
  dolar: 'Divisas',
  dolar_intercambio: 'Divisas',
  euro: 'Divisas',
  uf: 'Índices tributarios',
  ivp: 'Índices tributarios',
  utm: 'Índices tributarios',
  libra_cobre: 'Commodities',
  bitcoin: 'Commodities',
};

export function mapUnidad(unidadMedida: string): UnidadIndicador {
  const u = unidadMedida.toLowerCase();
  if (u.includes('porcentaje')) return '%';
  if (u.includes('dólar') || u.includes('dolar')) return 'USD';
  return 'CLP';
}

export function mapCategoria(codigo: string): CategoriaIndicador {
  return CATEGORIAS[codigo] ?? 'Tasas e índices';
}

export function formatearValor(valor: number, unidad: UnidadIndicador): string {
  const numero = new Intl.NumberFormat('es-CL', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(valor);
  if (unidad === '%') return `${numero} %`;
  if (unidad === 'USD') return `US$ ${numero}`;
  return `$ ${numero}`;
}

export function formatearFecha(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '-';
  // Se usa la zona horaria de Chile para que el día no se desplace
  return new Intl.DateTimeFormat('es-CL', {
    timeZone: 'America/Santiago',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(d);
}

function esIndicador(valor: unknown): valor is IndicadorApiDto {
  return (
    typeof valor === 'object' &&
    valor !== null &&
    'codigo' in valor &&
    typeof (valor as IndicadorApiDto).valor === 'number'
  );
}

export function toIndicatorDto(api: IndicadorApiDto): IndicatorDto {
  const unidad = mapUnidad(api.unidad_medida);
  return {
    codigo: api.codigo,
    nombre: api.nombre,
    valor: api.valor,
    valorFormateado: formatearValor(api.valor, unidad),
    unidad,
    categoria: mapCategoria(api.codigo),
    fecha: api.fecha,
    fechaFormateada: formatearFecha(api.fecha),
  };
}

/** Estructura anidada { uf: {...}, dolar: {...} } -> arreglo plano IndicatorDto[] */
export function toIndicadoresClientResponse(
  api: IndicadoresApiResponseDto,
): IndicadoresClientResponseDto {
  const indicadores = Object.values(api).filter(esIndicador).map(toIndicatorDto);
  return {
    fuente: `mindicador.cl v${api.version}`,
    actualizadoEn: api.fecha,
    esFallback: false,
    mensaje: null,
    total: indicadores.length,
    indicadores,
  };
}

export function toIndicadorDetalleClient(api: IndicadorSerieApiDto): IndicadorDetalleClientDto {
  const unidad = mapUnidad(api.unidad_medida);
  // La API entrega la serie del más reciente al más antiguo; tomamos los últimos 10
  const serie = (api.serie ?? []).slice(0, 10).map((p) => ({
    fecha: p.fecha,
    fechaFormateada: formatearFecha(p.fecha),
    valor: p.valor,
    valorFormateado: formatearValor(p.valor, unidad),
  }));

  let variacion: number | null = null;
  if (serie.length > 1 && serie[serie.length - 1].valor !== 0) {
    const actual = serie[0].valor;
    const anterior = serie[serie.length - 1].valor;
    variacion = Number((((actual - anterior) / anterior) * 100).toFixed(2));
  }

  return {
    codigo: api.codigo,
    nombre: api.nombre,
    unidad,
    esFallback: false,
    mensaje: null,
    variacion,
    serie,
  };
}
