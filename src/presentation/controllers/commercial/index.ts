import { Controller, Inject } from '@nestjs/common';
import { CrudController } from '../crud.controller';
import {
  CampaignService,
  CommercialProductService,
  ContractService,
  CustomerTicketService,
  PosTicketService,
  CollaboratorService,
  PromoService,
  CampaignProductService,
  ProductCustomVariableService,
  CommercialProductPriceService,
  AttentionChargeService,
  ScheduleService,
  PictureService,
  ShoppingCartService,
  ShoppingCartDetailService,
  ScheduleCollaboratorService,
} from '../../../app/services/commercial';

@Controller('campaigns')
export class CampaignController extends CrudController<any> {
  constructor(@Inject('CAMPAIGN_SERVICE') service: CampaignService) {
    super(service);
  }
}

@Controller('commercial-products')
export class CommercialProductController extends CrudController<any> {
  constructor(@Inject('COMMERCIALPRODUCT_SERVICE') service: CommercialProductService) {
    super(service);
  }
}

@Controller('contracts')
export class ContractController extends CrudController<any> {
  constructor(@Inject('CONTRACT_SERVICE') service: ContractService) {
    super(service);
  }
}

@Controller('customer-tickets')
export class CustomerTicketController extends CrudController<any> {
  constructor(@Inject('CUSTOMERTICKET_SERVICE') service: CustomerTicketService) {
    super(service);
  }
}

@Controller('pos-tickets')
export class PosTicketController extends CrudController<any> {
  constructor(@Inject('POSTICKET_SERVICE') service: PosTicketService) {
    super(service);
  }
}

@Controller('collaborators')
export class CollaboratorController extends CrudController<any> {
  constructor(@Inject('COLLABORATOR_SERVICE') service: CollaboratorService) {
    super(service);
  }
}

@Controller('promos')
export class PromoController extends CrudController<any> {
  constructor(@Inject('PROMO_SERVICE') service: PromoService) {
    super(service);
  }
}

@Controller('campaign-products')
export class CampaignProductController extends CrudController<any> {
  constructor(@Inject('CAMPAIGNPRODUCT_SERVICE') service: CampaignProductService) {
    super(service);
  }
}

@Controller('product-custom-variables')
export class ProductCustomVariableController extends CrudController<any> {
  constructor(@Inject('PRODUCTCUSTOMVARIABLE_SERVICE') service: ProductCustomVariableService) {
    super(service);
  }
}

@Controller('commercial-product-prices')
export class CommercialProductPriceController extends CrudController<any> {
  constructor(@Inject('COMMERCIALPRODUCTPRICE_SERVICE') service: CommercialProductPriceService) {
    super(service);
  }
}

@Controller('attention-charges')
export class AttentionChargeController extends CrudController<any> {
  constructor(@Inject('ATTENTIONCHARGE_SERVICE') service: AttentionChargeService) {
    super(service);
  }
}

@Controller('schedules')
export class ScheduleController extends CrudController<any> {
  constructor(@Inject('SCHEDULE_SERVICE') service: ScheduleService) {
    super(service);
  }
}

@Controller('pictures')
export class PictureController extends CrudController<any> {
  constructor(@Inject('PICTURE_SERVICE') service: PictureService) {
    super(service);
  }
}

@Controller('shopping-carts')
export class ShoppingCartController extends CrudController<any> {
  constructor(@Inject('SHOPPINGCART_SERVICE') service: ShoppingCartService) {
    super(service);
  }
}

@Controller('shopping-cart-details')
export class ShoppingCartDetailController extends CrudController<any> {
  constructor(@Inject('SHOPPINGCARTDETAIL_SERVICE') service: ShoppingCartDetailService) {
    super(service);
  }
}

@Controller('schedule-collaborators')
export class ScheduleCollaboratorController extends CrudController<any> {
  constructor(@Inject('SCHEDULECOLLABORATOR_SERVICE') service: ScheduleCollaboratorService) {
    super(service);
  }
}

