import { Module } from '@nestjs/common';
import { IndicadoresModule } from './modules/indicadores/indicadores.module';

@Module({
  imports: [IndicadoresModule],
})
export class AppModule {}
