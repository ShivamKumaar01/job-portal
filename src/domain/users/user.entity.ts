import {
    Column,
    CreateDateColumn,
    DeleteDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    OneToMany,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm';
import { UserRole } from './user.role';
import { Organization } from '../organizations/organization.entity';
import { Application } from '../applications/application.entity';

@Entity('users')
export class User {
    @PrimaryGeneratedColumn({ type: 'int' })
    id: number;

    @Column({ type: 'char', length: 36, nullable: false, unique: true})
    uuid: string;

    @Column({ type: 'varchar', length: 50, nullable: false })
    name: string;

    @Column({ type: 'varchar', unique: true, nullable: false })
    email: string;

    @Column({ type: 'varchar', nullable: false })
    password: string;

    @Column({ type: 'enum', enum: UserRole, nullable: false })
    role: UserRole;

    @Column({ type: 'varchar', nullable: true })
    resumeUrl?: string | null;

    @Column({ type: 'varchar', nullable: true })
    resumePublicId?: string| null;

    @ManyToOne(() => Organization, { nullable: true, onDelete: 'CASCADE' })
    @JoinColumn({ name: 'organization_id' })
    organization: Organization;

    @OneToMany(() => Application, (application) => application.user, { onDelete: 'CASCADE' })
    applications: Application[];


    @CreateDateColumn({ type: 'timestamp', name: 'created_at', nullable: false })
    createdAt: Date;

    @UpdateDateColumn({ type: 'timestamp', name: 'updated_at', nullable: false })
    updatedAt: Date;

    @DeleteDateColumn({ type: 'timestamp', name: 'deleted_at', nullable: true })
    deletedAt: Date;
}
