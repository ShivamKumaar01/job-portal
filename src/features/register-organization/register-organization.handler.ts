import { Injectable } from '@nestjs/common';
import { OrganizationRepository } from 'src/infrastructure/database/repositories/organization/organization.repository';
import { RegisterOrganizationCommand } from './register-organization.command';

@Injectable()
export class RegisterOrganizationHanlder {
    constructor(private readonly repository: OrganizationRepository) { }

    public async handle(command: RegisterOrganizationCommand) {
        const { name, companyEmail, description, website } = command.params
        const organization = await this.repository.create({
            name, companyEmail, description, website
        })
        return await this.repository.saveOrganization(organization)
    }
}