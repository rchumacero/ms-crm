import { Controller, Inject } from '@nestjs/common';
import { CrudController } from '../crud.controller';
import {
  SaleService,
  SaleDetailService,
  SaleAttentionChargeService,
  PaymentService
} from '../../../app/services/sales';

@Controller('sales')
export class SaleController extends CrudController<any> {
  constructor(@Inject('SALE_SERVICE') service: SaleService) {
    super(service);
  }
}

@Controller('sale-details')
export class SaleDetailController extends CrudController<any> {
  constructor(@Inject('SALEDETAIL_SERVICE') service: SaleDetailService) {
    super(service);
  }
}

@Controller('sale-attention-charges')
export class SaleAttentionChargeController extends CrudController<any> {
  constructor(@Inject('SALEATTENTIONCHARGE_SERVICE') service: SaleAttentionChargeService) {
    super(service);
  }
}

@Controller('payments')
export class PaymentController extends CrudController<any> {
  constructor(@Inject('PAYMENT_SERVICE') service: PaymentService) {
    super(service);
  }
}

