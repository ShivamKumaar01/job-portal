import {
    Column,
    CreateDateColumn,
    DeleteDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm';
import { ApplicationStatus } from './application-status';
import { User } from '../users/user.entity';
import { Job } from '../jobs/job.entity';

@Entity('applications')
export class Application {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'char', length: 36, nullable: false, unique: true })
    uuid: string;

    @ManyToOne(() => User, { nullable: false, onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_id' })
    user: User;

    @ManyToOne(() => Job, (job) => job.applications, {
        nullable: false,
        onDelete: 'CASCADE',
    })
    @JoinColumn({ name: 'job_id' })
    job: Job;

    @Column({ type: 'varchar', nullable: false })
    resumeUrl: string;

    @Column({
        type: 'enum',
        enum: ApplicationStatus,
        default: ApplicationStatus.APPLIED,
    })
    status: ApplicationStatus;

    @CreateDateColumn({ type: 'timestamp', name: 'created_at', nullable: false })
    createdAt: Date;

    @UpdateDateColumn({ type: 'timestamp', name: 'updated_at', nullable: false })
    updatedAt: Date;

    @DeleteDateColumn({ type: 'timestamp', name: 'deleted_at', nullable: true })
    deletedAt: Date;
}
