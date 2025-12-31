import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppHandler } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { dataSource, dataSourceOptions } from './infrastructure/database/ormconfig';
import { RegisterOrganizationModule } from './features/register-organization/register-organization.module';
import { UserRegistrationModule } from './features/user-registration/user-registration.module';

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
    RegisterOrganizationModule,
    UserRegistrationModule,
  ],
  controllers: [AppController],
  providers: [AppHandler],
})
export class AppModule {}
