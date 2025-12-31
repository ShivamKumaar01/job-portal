import { Injectable } from '@nestjs/common';
import { Organization } from 'src/domain/organizations/organization.entity';
import { DataSource, Repository } from 'typeorm';

@Injectable()
export class OrganizationRepository extends Repository<Organization> {
    constructor(dataSource: DataSource) {
        super(Organization, dataSource.createEntityManager());
    }

    async saveOrganization(organization: Organization) {
        return await this.save(organization);
    }

}
