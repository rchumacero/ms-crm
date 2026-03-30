import { DataSource } from 'typeorm';
import { GenericRepository } from '../generic.repository';
import {
  SaleRepository,
  SaleDetailRepository,
  SaleAttentionChargeRepository,
  PaymentRepository
} from '../../../../../domain/repositories/sales';
import { SaleOrm } from '../../entities/sales/sale.orm-entity';
import { Sale } from '../../../../../domain/entities/sales/sale.entity';
import { SaleDetailOrm } from '../../entities/sales/sale-detail.orm-entity';
import { SaleDetail } from '../../../../../domain/entities/sales/sale-detail.entity';
import { SaleAttentionChargeOrm } from '../../entities/sales/sale-attention-charge.orm-entity';
import { SaleAttentionCharge } from '../../../../../domain/entities/sales/sale-attention-charge.entity';
import { PaymentOrm } from '../../entities/sales/payment.orm-entity';
import { Payment } from '../../../../../domain/entities/sales/payment.entity';

class SaleRepositoryImpl extends GenericRepository<SaleOrm> implements SaleRepository {
  override async findAll(): Promise<Sale[]> {
    const r = await super.findAll();
    return r as unknown as Sale[];
  }
}

class SaleDetailRepositoryImpl extends GenericRepository<SaleDetailOrm> implements SaleDetailRepository {
  override async findAll(): Promise<SaleDetail[]> {
    const r = await super.findAll();
    return r as unknown as SaleDetail[];
  }
}

class SaleAttentionChargeRepositoryImpl extends GenericRepository<SaleAttentionChargeOrm> implements SaleAttentionChargeRepository {
  override async findAll(): Promise<SaleAttentionCharge[]> {
    const r = await super.findAll();
    return r as unknown as SaleAttentionCharge[];
  }
}

class PaymentRepositoryImpl extends GenericRepository<PaymentOrm> implements PaymentRepository {
  override async findAll(): Promise<Payment[]> {
    const r = await super.findAll();
    return r as unknown as Payment[];
  }
}

export const buildSalesRepositories = (ds: DataSource) => ({
  saleRepository: new SaleRepositoryImpl(ds.getRepository(SaleOrm)) as unknown as SaleRepository,
  saleDetailRepository: new SaleDetailRepositoryImpl(ds.getRepository(SaleDetailOrm)) as unknown as SaleDetailRepository,
  saleAttentionChargeRepository: new SaleAttentionChargeRepositoryImpl(ds.getRepository(SaleAttentionChargeOrm)) as unknown as SaleAttentionChargeRepository,
  paymentRepository: new PaymentRepositoryImpl(ds.getRepository(PaymentOrm)) as unknown as PaymentRepository,
});
