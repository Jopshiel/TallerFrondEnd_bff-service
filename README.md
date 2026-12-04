# BFF Service – Indicadores Económicos (NestJS)

**Autor:** _TU NOMBRE COMPLETO_ · Rol USM: _202X1234-5_ · Correo: _tu.correo@usm.cl_

Backend for Frontend que consume `https://mindicador.cl/api`, transforma la respuesta mediante DTOs + Mapper y
entrega al frontend un modelo limpio. Si la API externa falla (5xx, timeout o red caída) responde con datos de
respaldo estructurados sin que el servidor colapse.

## Ejecución
```bash
npm install
npm run start:dev      # desarrollo (http://localhost:3000/api)
# o
npm run build && npm run start:prod
```
Puerto configurable con la variable de entorno `PORT` (por defecto `3000`). CORS habilitado para el frontend.

## Endpoints
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/indicadores` | Arreglo plano `IndicatorDto[]` con valores formateados (`$ 38.500,20`, `4,50 %`), categoría y fecha. |
| GET | `/api/indicadores/:codigo` | Últimos 10 valores del indicador y su variación porcentual. |

Ejemplo de respuesta de `/api/indicadores`:
```json
{
  "fuente": "mindicador.cl v1.7.0",
  "actualizadoEn": "2026-12-04T16:00:00.000Z",
  "esFallback": false,
  "mensaje": null,
  "total": 12,
  "indicadores": [
    {
      "codigo": "uf",
      "nombre": "Unidad de fomento (UF)",
      "valor": 41467.45,
      "valorFormateado": "$ 41.467,45",
      "unidad": "CLP",
      "categoria": "Índices tributarios",
      "fecha": "2026-12-04T03:00:00.000Z",
      "fechaFormateada": "04-12-2026"
    }
  ]
}
```

## Estructura
```
src/
├── modules/indicadores/
│   ├── dto/
│   │   ├── indicadores-api.dto.ts      # DTO externo (respuesta cruda de mindicador.cl)
│   │   └── indicadores-client.dto.ts   # DTO expuesto al frontend
│   ├── mapper/
│   │   └── indicadores.mapper.ts       # Funciones puras de transformación
│   ├── indicadores.fallback.ts         # Datos de respaldo
│   ├── indicadores.controller.ts       # Controlador REST (/api/indicadores)
│   ├── indicadores.service.ts          # @nestjs/axios + resiliencia y fallback
│   └── indicadores.module.ts           # HttpModule con baseURL y timeout (8 s)
├── app.module.ts
└── main.ts                             # Prefijo global /api + CORS
```

## Transformaciones del Mapper
- Estructura anidada (`{ uf: {...}, dolar: {...} }`) → arreglo plano `IndicatorDto[]`.
- Formato de moneda local `es-CL` según la unidad (`$`, `US$`, `%`).
- Clasificación por categoría: Divisas, Índices tributarios, Commodities, Tasas e índices.
- Fechas formateadas en zona horaria `America/Santiago`.

## Resiliencia
El servicio envuelve cada llamada en `try/catch`. Ante error o timeout registra un `warn` y devuelve una respuesta
con `esFallback: true`, un `mensaje` explicativo y datos predeterminados (o una serie vacía en el detalle),
manteniendo exactamente el mismo contrato del DTO cliente.
