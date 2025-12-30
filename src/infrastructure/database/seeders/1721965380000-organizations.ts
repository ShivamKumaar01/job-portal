import { Seeder } from 'typeorm-extension';
import { DataSource } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { StorageFileHandler } from 'src/infrastructure/storage/file-storage.service';
import { DriveConfigurationService } from 'src/infrastructure/storage/drive-config';
import { Organization } from 'src/domain/organizations/organization.entity';

export default class OrganizationSeeder implements Seeder {
  private storageFileHandler: StorageFileHandler;
  private configService: ConfigService;
  private programsSeedFilePath: string;
  private fileName: string = 'organization.json';
  constructor() {
    this.storageFileHandler = new StorageFileHandler(
      new ConfigService(),
      new DriveConfigurationService(),
    );
    this.configService = new ConfigService();
    this.programsSeedFilePath =
      this.configService.get<string>('SEED_FILES_PATH') + this.fileName;
  }
  async run(dataSource: DataSource): Promise<void> {
    const repository = dataSource.getRepository(Organization);
    const file = await this.storageFileHandler.getFile(
      this.programsSeedFilePath,
    );
    console.log(file);
    const organizations = JSON.parse(file.content);
    await repository.insert(organizations);
  }
}
