import { DataSource } from "typeorm";
import { GenericRepository } from "../generic.repository";
import {
  SaleRepository,
  SaleDetailRepository,
  ExtraChargeRepository,
  PaymentRepository,
} from "../../../../../domain/repositories/sales";
import { SaleOrm } from "../../entities/sales/sale.orm-entity";
import { Sale } from "../../../../../domain/entities/sales/sale.entity";
import { SaleDetailOrm } from "../../entities/sales/sale-detail.orm-entity";
import { SaleDetail } from "../../../../../domain/entities/sales/sale-detail.entity";
import { ExtraChargeOrm } from "../../entities/sales/extra-charge.orm-entity";
import { ExtraCharge } from "../../../../../domain/entities/sales/extra-charge.entity";
import { PaymentOrm } from "../../entities/sales/payment.orm-entity";
import { Payment } from "../../../../../domain/entities/sales/payment.entity";

class SaleRepositoryImpl
  extends GenericRepository<SaleOrm>
  implements SaleRepository
{
  override async findAll(): Promise<Sale[]> {
    const r = await super.findAll();
    return r as unknown as Sale[];
  }
}

class SaleDetailRepositoryImpl
  extends GenericRepository<SaleDetailOrm>
  implements SaleDetailRepository
{
  override async findAll(): Promise<SaleDetail[]> {
    const r = await super.findAll();
    return r as unknown as SaleDetail[];
  }
}

class ExtraChargeRepositoryImpl
  extends GenericRepository<ExtraChargeOrm>
  implements ExtraChargeRepository
{
  override async findAll(): Promise<ExtraCharge[]> {
    const r = await super.findAll();
    return r as unknown as ExtraCharge[];
  }
}

class PaymentRepositoryImpl
  extends GenericRepository<PaymentOrm>
  implements PaymentRepository
{
  override async findAll(): Promise<Payment[]> {
    const r = await super.findAll();
    return r as unknown as Payment[];
  }
}

export const buildSalesRepositories = (ds: DataSource) => ({
  saleRepository: new SaleRepositoryImpl(
    ds.getRepository(SaleOrm),
  ) as unknown as SaleRepository,
  saleDetailRepository: new SaleDetailRepositoryImpl(
    ds.getRepository(SaleDetailOrm),
  ) as unknown as SaleDetailRepository,
  extraChargeRepository: new ExtraChargeRepositoryImpl(
    ds.getRepository(ExtraChargeOrm),
  ) as unknown as ExtraChargeRepository,
  paymentRepository: new PaymentRepositoryImpl(
    ds.getRepository(PaymentOrm),
  ) as unknown as PaymentRepository,
});
