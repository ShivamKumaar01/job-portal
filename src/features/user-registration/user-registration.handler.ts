import { Injectable } from '@nestjs/common';
import { UserRepository } from 'src/infrastructure/database/repositories/user/user.repository';
import { UserRegistrationCommand } from './user-registration.command';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserRegistrationHanlder {
    constructor(private readonly repository: UserRepository) { }

    public async handle(command: UserRegistrationCommand) {
        const saltOrRounds = 10;
        const { name, email, password, role, resumeUrl, resumePublicId } = command.params;

        const hashpassword = await bcrypt.hash(password, saltOrRounds);

        const user = this.repository.create({
            name,
            email,
            password,
            role,
            resumeUrl: resumeUrl ?? null,
            resumePublicId: resumePublicId ?? null,
        });

        return await this.repository.saveUser(user);
    }
}
