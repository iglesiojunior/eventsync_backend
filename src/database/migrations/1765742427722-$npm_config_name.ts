import { MigrationInterface, QueryRunner } from "typeorm";

export class  $npmConfigName1765742427722 implements MigrationInterface {
    name = ' $npmConfigName1765742427722'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "usuarios" ADD "reset_token" character varying`);
        await queryRunner.query(`ALTER TABLE "usuarios" ALTER COLUMN "role" SET DEFAULT 'participante'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "usuarios" ALTER COLUMN "role" SET DEFAULT 'user'`);
        await queryRunner.query(`ALTER TABLE "usuarios" DROP COLUMN "reset_token"`);
    }

}
