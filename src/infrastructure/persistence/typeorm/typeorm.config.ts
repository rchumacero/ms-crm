// Cargar variables de entorno ANTES de crear el DataSource
import { config } from "dotenv";
import { resolve } from "path";
import { existsSync } from "fs";

const env = process.env.NODE_ENV || "development";
const shouldOverrideEnv = env === "development";
const envFile = resolve(process.cwd(), `.env.${env}`);
const defaultEnvFile = resolve(process.cwd(), ".env");

if (existsSync(envFile)) {
  config({ path: envFile, override: shouldOverrideEnv });
} else if (existsSync(defaultEnvFile)) {
  config({ path: defaultEnvFile, override: shouldOverrideEnv });
}

import { DataSource } from "typeorm";
import { PersonOrm } from "./entities/personal_data/person.orm-entity";
import { CommunicationChannelOrm } from "./entities/personal_data/communication-channel.orm-entity";
import { IdentificationOrm } from "./entities/personal_data/identification.orm-entity";
import { PersonDigitalContentOrm } from "./entities/personal_data/person-digital-content.orm-entity";
import { ContactOrm } from "./entities/personal_data/contact.orm-entity";
import { WorkExperienceOrm } from "./entities/personal_data/work-experience.orm-entity";
import { EconomicActivityOrm } from "./entities/personal_data/economic-activity.orm-entity";
import { PaymentMethodOrm } from "./entities/personal_data/payment-method.orm-entity";
import { OrganizationOrm } from "./entities/personal_data/organization.orm-entity";
import { ExtraDataOrm } from "./entities/personal_data/extra-data.orm-entity";
import { PersonFieldOrm } from "./entities/personal_data/person-field.orm-entity";
import { PersonSkillOrm } from "./entities/personal_data/person-skill.orm-entity";

// Postgres datasource
export const appDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "164.68.96.88",
  port: Number(process.env.DB_PORT || 2101),
  username: process.env.DB_USERNAME || "postgres",
  password: process.env.DB_PASSWORD || "postgres",
  database: process.env.DB_NAME || "postgres",
  schema: "crm",
  migrationsTableName: "migrations_crm",
  entities: [__dirname + "/entities/*/*.orm-entity{.ts,.js}"],
  migrations: [__dirname + "/migrations/**/*{.ts,.js}"],
  synchronize: false,
  logging:
    process.env.NODE_ENV === "development"
      ? ["error", "warn", "schema", "migration"]
      : false,
});
