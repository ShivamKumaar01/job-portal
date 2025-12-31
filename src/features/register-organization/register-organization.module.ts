import { Module } from '@nestjs/common';
import { RegisterOrganizationController } from './register-organization.controller';
import { OrganizationRepository } from 'src/infrastructure/database/repositories/organization/organization.repository';
import { RegisterOrganizationHanlder } from './register-organization.handler';

@Module({
  controllers: [RegisterOrganizationController],
  providers: [RegisterOrganizationHanlder, OrganizationRepository],
})
export class RegisterOrganizationModule {}
