import { CrudService } from '../crud.service';
import {
  CampaignRepository,
  CommercialProductRepository,
  ContractRepository,
  CustomerTicketRepository,
  PosTicketRepository,
  CollaboratorRepository,
  PromoRepository,
  CampaignProductRepository,
  ProductCustomVariableRepository,
  CommercialProductPriceRepository,
  AttentionChargeRepository,
  ScheduleRepository,
  PictureRepository,
  ShoppingCartRepository,
  ShoppingCartDetailRepository,
  ScheduleCollaboratorRepository,
} from '../../../domain/repositories/commercial';

export class CampaignService extends CrudService<any> {
  constructor(repository: CampaignRepository) {
    super(repository);
  }
}
export class CommercialProductService extends CrudService<any> {
  constructor(repository: CommercialProductRepository) {
    super(repository);
  }
}
export class ContractService extends CrudService<any> {
  constructor(repository: ContractRepository) {
    super(repository);
  }
}
export class CustomerTicketService extends CrudService<any> {
  constructor(repository: CustomerTicketRepository) {
    super(repository);
  }
}
export class PosTicketService extends CrudService<any> {
  constructor(repository: PosTicketRepository) {
    super(repository);
  }
}
export class CollaboratorService extends CrudService<any> {
  constructor(repository: CollaboratorRepository) {
    super(repository);
  }
}
export class PromoService extends CrudService<any> {
  constructor(repository: PromoRepository) {
    super(repository);
  }
}
export class CampaignProductService extends CrudService<any> {
  constructor(repository: CampaignProductRepository) {
    super(repository);
  }
}
export class ProductCustomVariableService extends CrudService<any> {
  constructor(repository: ProductCustomVariableRepository) {
    super(repository);
  }
}
export class CommercialProductPriceService extends CrudService<any> {
  constructor(repository: CommercialProductPriceRepository) {
    super(repository);
  }
}
export class AttentionChargeService extends CrudService<any> {
  constructor(repository: AttentionChargeRepository) {
    super(repository);
  }
}
export class ScheduleService extends CrudService<any> {
  constructor(repository: ScheduleRepository) {
    super(repository);
  }
}
export class PictureService extends CrudService<any> {
  constructor(repository: PictureRepository) {
    super(repository);
  }
}
export class ShoppingCartService extends CrudService<any> {
  constructor(repository: ShoppingCartRepository) {
    super(repository);
  }
}
export class ShoppingCartDetailService extends CrudService<any> {
  constructor(repository: ShoppingCartDetailRepository) {
    super(repository);
  }
}
export class ScheduleCollaboratorService extends CrudService<any> {
  constructor(repository: ScheduleCollaboratorRepository) {
    super(repository);
  }
}
