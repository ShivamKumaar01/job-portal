import { Injectable } from '@nestjs/common';
import { User } from 'src/domain/users/user.entity';
import { DataSource, Repository } from 'typeorm';

@Injectable()
export class UserRepository extends Repository<User> {
    constructor(dataSource: DataSource) {
        super(User, dataSource.createEntityManager());
    }

    async saveUser(user: User):Promise<User> {
        return await this.save(user);
    }

}
