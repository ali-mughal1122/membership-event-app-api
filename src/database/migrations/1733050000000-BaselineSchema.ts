import { MigrationInterface, QueryRunner } from 'typeorm';

/**
 * Baseline placeholder. Existing environments were created with synchronize.
 * Next schema changes must be generated with:
 *   npm run migration:generate -- src/database/migrations/DescriptiveName
 * and applied with:
 *   npm run migration:run
 */
export class BaselineSchema1733050000000 implements MigrationInterface {
  name = 'BaselineSchema1733050000000';

  public async up(_queryRunner: QueryRunner): Promise<void> {
    // No-op baseline for databases already synced via TypeORM synchronize.
  }

  public async down(_queryRunner: QueryRunner): Promise<void> {
    // No-op
  }
}
