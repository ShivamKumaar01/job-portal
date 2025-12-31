import { Module } from '@nestjs/common';
import { UserRegistrationHanlder } from './user-registration.handler';
import { UserRepository } from 'src/infrastructure/database/repositories/user/user.repository';
import { UserRegistrationController } from './user-registration.controller';

@Module({
  controllers: [UserRegistrationController],
  providers: [UserRegistrationHanlder,UserRepository],
})
export class UserRegistrationModule {}
