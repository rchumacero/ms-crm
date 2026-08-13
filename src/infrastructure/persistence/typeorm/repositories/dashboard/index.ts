import { DataSource, Repository } from "typeorm";
import { PersonOrm } from "../../entities/personal_data/person.orm-entity";
import { DashboardRepository } from "../../../../../domain/repositories/dashboard";

export class DashboardRepositoryImpl implements DashboardRepository {
  private readonly personRepo: Repository<PersonOrm>;

  constructor(private readonly dataSource: DataSource) {
    this.personRepo = this.dataSource.getRepository(PersonOrm);
  }

  async getSummaryByType(vendorId: string): Promise<any[]> {
    const query = `
      SELECT type, COUNT(*)::int as count 
      FROM crm.tperson 
      WHERE vendor_id = $1 
      GROUP BY type
    `;
    return this.dataSource.query(query, [vendorId]);
  }

  async getAgeDistributionNatural(vendorId: string): Promise<any[]> {
    const query = `
      SELECT 
        CASE 
          WHEN age <= 18 THEN '0-18'
          WHEN age <= 30 THEN '19-30'
          WHEN age <= 45 THEN '31-45'
          WHEN age <= 60 THEN '46-60'
          ELSE '60+'
        END as range,
        COUNT(*) as count
      FROM (
        SELECT EXTRACT(YEAR FROM AGE(birthdate)) as age 
        FROM crm.tperson 
        WHERE vendor_id = $1 AND type = 'nat' AND birthdate IS NOT NULL
      ) as sub
      GROUP BY range
    `;
    return this.dataSource.query(query, [vendorId]);
  }

  async getSeniorityDistributionLegal(vendorId: string): Promise<any[]> {
    const query = `
      SELECT 
        CASE 
          WHEN age <= 2 THEN '0-2'
          WHEN age <= 5 THEN '3-5'
          WHEN age <= 10 THEN '6-10'
          WHEN age <= 20 THEN '11-20'
          ELSE '20+'
        END as range,
        COUNT(*) as count
      FROM (
        SELECT EXTRACT(YEAR FROM AGE(birthdate)) as age 
        FROM crm.tperson 
        WHERE vendor_id = $1 AND type = 'leg' AND birthdate IS NOT NULL
      ) as sub
      GROUP BY range
    `;
    return this.dataSource.query(query, [vendorId]);
  }
}
