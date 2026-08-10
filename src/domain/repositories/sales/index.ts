import { CrudRepository } from "../personal_data/index";
import { Sale } from "../../../domain/entities/sales/sale.entity";
import { SaleDetail } from "../../../domain/entities/sales/sale-detail.entity";
import { ExtraCharge } from "../../../domain/entities/sales/extra-charge.entity";
import { Payment } from "../../../domain/entities/sales/payment.entity";

export interface SaleRepository extends CrudRepository<Sale> {}
export interface SaleDetailRepository extends CrudRepository<SaleDetail> {}
export interface ExtraChargeRepository extends CrudRepository<ExtraCharge> {}
export interface PaymentRepository extends CrudRepository<Payment> {}
