import { IndicadoresApiResponseDto } from './dto/indicadores-api.dto';

/**
 * Datos de respaldo (respuesta degradada) que se usan cuando mindicador.cl
 * no responde. Tienen la misma forma que la API externa, así pasan por el mismo mapper.
 */
export const INDICADORES_FALLBACK: IndicadoresApiResponseDto = {
  version: 'fallback',
  autor: 'bff-service',
  fecha: '2026-01-01T03:00:00.000Z',
  uf: { codigo: 'uf', nombre: 'Unidad de fomento (UF)', unidad_medida: 'Pesos', fecha: '2026-01-01T03:00:00.000Z', valor: 39500 },
  dolar: { codigo: 'dolar', nombre: 'Dólar observado', unidad_medida: 'Pesos', fecha: '2026-01-01T03:00:00.000Z', valor: 950 },
  euro: { codigo: 'euro', nombre: 'Euro', unidad_medida: 'Pesos', fecha: '2026-01-01T03:00:00.000Z', valor: 1030 },
  utm: { codigo: 'utm', nombre: 'Unidad Tributaria Mensual (UTM)', unidad_medida: 'Pesos', fecha: '2026-01-01T03:00:00.000Z', valor: 68000 },
  ipc: { codigo: 'ipc', nombre: 'Indice de Precios al Consumidor (IPC)', unidad_medida: 'Porcentaje', fecha: '2026-01-01T03:00:00.000Z', valor: 0.3 },
  libra_cobre: { codigo: 'libra_cobre', nombre: 'Libra de Cobre', unidad_medida: 'Dólar', fecha: '2026-01-01T03:00:00.000Z', valor: 4.5 },
};
