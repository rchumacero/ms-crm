import { DashboardRepository } from "../../../domain/repositories/dashboard";

export class DashboardService {
  constructor(private readonly dashboardRepository: DashboardRepository) {}

  async getSummaryByType(vendorId: string) {
    const raw = await this.dashboardRepository.getSummaryByType(vendorId);
    const map: Record<string, any> = {
      nat: { type: "nat", label: "Persona Natural", color: "#3b82f6" },
      leg: { type: "leg", label: "Persona Jurídica", color: "#10b981" },
    };

    return Object.keys(map).map((key) => {
      const found = raw.find((r: any) => {
        const dbType = (r.type || r.TYPE || "").toString().toLowerCase();
        return dbType === key.toLowerCase();
      });

      return {
        ...map[key],
        count: found ? Number(found.count || found.COUNT || 0) : 0,
      };
    });
  }

  async getAgeDistributionNatural(vendorId: string) {
    const raw =
      await this.dashboardRepository.getAgeDistributionNatural(vendorId);
    const ranges = [
      { range: "0-18", label: "Menores" },
      { range: "19-30", label: "19 a 30" },
      { range: "31-45", label: "31 a 45" },
      { range: "46-60", label: "46 a 60" },
      { range: "60+", label: "Mayores" },
    ];

    return ranges.map((r) => {
      const found = raw.find((item) => item.range === r.range);
      return {
        ...r,
        count: found ? parseInt(found.count) : 0,
      };
    });
  }

  async getSeniorityDistributionLegal(vendorId: string) {
    const raw =
      await this.dashboardRepository.getSeniorityDistributionLegal(vendorId);
    const ranges = [
      { range: "0-2", label: "0-2 años" },
      { range: "3-5", label: "3-5 años" },
      { range: "6-10", label: "6-10 años" },
      { range: "11-20", label: "11-20 años" },
      { range: "20+", label: "+20 años" },
    ];

    return ranges.map((r) => {
      const found = raw.find((item) => item.range === r.range);
      return {
        ...r,
        count: found ? parseInt(found.count) : 0,
      };
    });
  }
}
