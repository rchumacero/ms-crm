import {
  Controller,
  Get,
  Headers,
  HttpException,
  HttpStatus,
  Inject,
} from "@nestjs/common";
import { DashboardService } from "../../../app/services/dashboard";

@Controller("dashboard")
export class DashboardController {
  constructor(
    @Inject("DASHBOARD_SERVICE")
    private readonly dashboardService: DashboardService,
  ) {}

  @Get("summary-by-type")
  async getSummaryByType(@Headers("x-vendor-id") vendorId?: string) {
    this.validateVendorId(vendorId);
    return this.dashboardService.getSummaryByType(vendorId!);
  }

  @Get("age-distribution-natural")
  async getAgeDistributionNatural(@Headers("x-vendor-id") vendorId?: string) {
    this.validateVendorId(vendorId);
    return this.dashboardService.getAgeDistributionNatural(vendorId!);
  }

  @Get("seniority-distribution-legal")
  async getSeniorityDistributionLegal(
    @Headers("x-vendor-id") vendorId?: string,
  ) {
    this.validateVendorId(vendorId);
    return this.dashboardService.getSeniorityDistributionLegal(vendorId!);
  }

  private validateVendorId(vendorId?: string) {
    if (!vendorId) {
      throw new HttpException(
        "Missing X-Vendor-Id header",
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}
