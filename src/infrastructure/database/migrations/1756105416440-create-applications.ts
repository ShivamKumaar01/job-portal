import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
} from 'typeorm';

export class CreateApplications1756105416440
  implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {

    await queryRunner.query(
      `CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`
    );

    await queryRunner.query(`
      CREATE TYPE "application_status_enum"
      AS ENUM ('APPLIED', 'SHORTLISTED', 'REJECTED')
    `);

    await queryRunner.createTable(
      new Table({
        name: 'applications',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'uuid',
            type: 'uuid',
            isNullable: false,
            isUnique: true,
            default: 'uuid_generate_v4()',
          },
          {
            name: 'user_id',
            type: 'int',
            isNullable: false,
          },
          {
            name: 'job_id',
            type: 'int',
            isNullable: false,
          },
          {
            name: 'resumeUrl',
            type: 'varchar',
            isNullable: false,
          },
          {
            name: 'status',
            type: 'application_status_enum',
            default: `'APPLIED'`,
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'now()',
          },
          {
            name: 'updated_at',
            type: 'timestamp',
            isNullable: true,
          },
          {
            name: 'deleted_at',
            type: 'timestamp',
            isNullable: true,
          },
        ],
      }),
      true,
    );

    await queryRunner.createForeignKey(
      'applications',
      new TableForeignKey({
        columnNames: ['user_id'],
        referencedTableName: 'users',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );

    await queryRunner.createForeignKey(
      'applications',
      new TableForeignKey({
        columnNames: ['job_id'],
        referencedTableName: 'jobs',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {

    const table = await queryRunner.getTable('applications');

    if (table) {
      for (const fk of table.foreignKeys) {
        await queryRunner.dropForeignKey('applications', fk);
      }
    }

    await queryRunner.dropTable('applications');

    await queryRunner.query(
      `DROP TYPE IF EXISTS "application_status_enum"`
    );
  }
}
