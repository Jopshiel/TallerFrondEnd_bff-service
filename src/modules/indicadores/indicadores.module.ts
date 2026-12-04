import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { IndicadoresController } from './indicadores.controller';
import { IndicadoresService } from './indicadores.service';

@Module({
  imports: [
    HttpModule.register({
      baseURL: 'https://mindicador.cl/api',
      // Si la API externa tarda más de 8 s se considera caída -> fallback
      timeout: 8000,
    }),
  ],
  controllers: [IndicadoresController],
  providers: [IndicadoresService],
})
export class IndicadoresModule {}
