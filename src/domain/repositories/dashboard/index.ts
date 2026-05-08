export interface DashboardRepository {
  getSummaryByType(vendorId: string): Promise<any[]>;
  getAgeDistributionNatural(vendorId: string): Promise<any[]>;
  getSeniorityDistributionLegal(vendorId: string): Promise<any[]>;
}
