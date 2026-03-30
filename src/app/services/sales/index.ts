import { CrudService } from '../crud.service';
import {
  SaleRepository,
  SaleDetailRepository,
  SaleAttentionChargeRepository,
  PaymentRepository
} from '../../../domain/repositories/sales';

export class SaleService extends CrudService<any> {
  constructor(repository: SaleRepository) {
    super(repository);
  }
}

export class SaleDetailService extends CrudService<any> {
  constructor(repository: SaleDetailRepository) {
    super(repository);
  }
}

export class SaleAttentionChargeService extends CrudService<any> {
  constructor(repository: SaleAttentionChargeRepository) {
    super(repository);
  }
}

export class PaymentService extends CrudService<any> {
  constructor(repository: PaymentRepository) {
    super(repository);
  }
}
