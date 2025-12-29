import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppHandler } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { dataSource, dataSourceOptions } from './infrastructure/database/ormconfig';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) =>
        dataSourceOptions(configService),
      inject: [ConfigService],
      async dataSourceFactory() {
        return dataSource;
      },
    }),
  ],
  controllers: [AppController],
  providers: [AppHandler],
})
export class AppModule {}
