import { Controller, Inject, Post, Body, Headers } from "@nestjs/common";
import { CrudController } from "../crud.controller";
import {
  SaleService,
  SaleDetailService,
  ExtraChargeService,
  PaymentService,
} from "../../../app/services/sales";
import { CreateSaleDto } from "../../dtos/sales";

@Controller("sales")
export class SaleController extends CrudController<any> {
  constructor(@Inject("SALE_SERVICE") service: SaleService) {
    super(service);
  }

  @Post()
  override async create(
    @Body() dto: CreateSaleDto,
    @Headers("x-user-id") userId?: string,
  ) {
    return this.service.create(dto, userId);
  }
}

@Controller("sale-details")
export class SaleDetailController extends CrudController<any> {
  constructor(@Inject("SALEDETAIL_SERVICE") service: SaleDetailService) {
    super(service);
  }
}

@Controller("extra-charges")
export class ExtraChargeController extends CrudController<any> {
  constructor(@Inject("EXTRACHARGE_SERVICE") service: ExtraChargeService) {
    super(service);
  }
}

@Controller("payments")
export class PaymentController extends CrudController<any> {
  constructor(@Inject("PAYMENT_SERVICE") service: PaymentService) {
    super(service);
  }
}
