import { CrudService } from "../crud.service";
import {
  SaleRepository,
  SaleDetailRepository,
  ExtraChargeRepository,
  PaymentRepository,
} from "../../../domain/repositories/sales";

import { DataSource } from "typeorm";
import { HttpException, HttpStatus } from "@nestjs/common";
import { SaleOrm } from "../../../infrastructure/persistence/typeorm/entities/sales/sale.orm-entity";
import { SaleDetailOrm } from "../../../infrastructure/persistence/typeorm/entities/sales/sale-detail.orm-entity";
import { ExtraChargeOrm } from "../../../infrastructure/persistence/typeorm/entities/sales/extra-charge.orm-entity";
import { PaymentOrm } from "../../../infrastructure/persistence/typeorm/entities/sales/payment.orm-entity";

export class SaleService extends CrudService<any> {
  constructor(
    repository: SaleRepository,
    private readonly saleDetailRepository: SaleDetailRepository,
    private readonly extraChargeRepository: ExtraChargeRepository,
    private readonly paymentRepository: PaymentRepository,
    private readonly dataSource: DataSource,
  ) {
    super(repository);
  }

  override async create(payload: any, userId?: string): Promise<any> {
    if (
      !payload.saleDetails ||
      !Array.isArray(payload.saleDetails) ||
      payload.saleDetails.length === 0
    ) {
      throw new HttpException(
        "saleDetails is mandatory and cannot be empty",
        HttpStatus.BAD_REQUEST,
      );
    }
    if (
      !payload.payments ||
      !Array.isArray(payload.payments) ||
      payload.payments.length === 0
    ) {
      throw new HttpException(
        "payments is mandatory and cannot be empty",
        HttpStatus.BAD_REQUEST,
      );
    }

    const actor = userId || "system";

    try {
      return await this.dataSource.transaction(async (manager) => {
        const saleData = {
          vendorId: payload.vendorId,
          customerId: payload.customerId,
          saleDate: payload.saleDate,
          customerName: payload.customerName,
          customerDocumentNumber: payload.customerDocumentNumber,
          status: payload.status,
          paymentMethodCode: payload.paymentMethodCode,
          currencyCode: payload.currencyCode,
          createdBy: actor,
          createdAt: new Date(),
        };

        const saleInstance = manager.create(SaleOrm, saleData);
        const savedSale = await manager.save(SaleOrm, saleInstance);

        const saleDetailsInstances = payload.saleDetails.map((detail: any) => {
          return manager.create(SaleDetailOrm, {
            saleId: savedSale.id,
            shoppingCartDetailId: detail.shoppingCartDetailId,
            expenseIncomeCode: detail.expenseIncomeCode,
            notes: detail.notes,
            quantity: detail.quantity,
            unitMeasureCode: detail.unitMeasureCode,
            costAmount: detail.costAmount,
            revenueAmount: detail.revenueAmount,
            discountAmount: detail.discountAmount,
            priceAmount: detail.priceAmount,
            status: detail.status,
            createdBy: actor,
            createdAt: new Date(),
          });
        });
        const savedDetails = await manager.save(
          SaleDetailOrm,
          saleDetailsInstances,
        );

        let savedExtraCharges: any[] = [];
        if (
          payload.extraCharges &&
          Array.isArray(payload.extraCharges) &&
          payload.extraCharges.length > 0
        ) {
          const extraChargesInstances = payload.extraCharges.map(
            (charge: any) => {
              return manager.create(ExtraChargeOrm, {
                saleId: savedSale.id,
                description: charge.description,
                chargeAmount: charge.chargeAmount,
                expenseIncomeCode: charge.expenseIncomeCode,
                createdBy: actor,
                createdAt: new Date(),
              });
            },
          );
          savedExtraCharges = await manager.save(
            ExtraChargeOrm,
            extraChargesInstances,
          );
        }

        const paymentsInstances = payload.payments.map((payment: any) => {
          return manager.create(PaymentOrm, {
            saleId: savedSale.id,
            paymentDate: payment.paymentDate,
            order: payment.order,
            priceAmount: payment.priceAmount,
            interestAmount: payment.interestAmount,
            status: payment.status,
            createdBy: actor,
            createdAt: new Date(),
          });
        });
        const savedPayments = await manager.save(PaymentOrm, paymentsInstances);

        return {
          ...savedSale,
          saleDetails: savedDetails,
          extraCharges: savedExtraCharges,
          payments: savedPayments,
        };
      });
    } catch (error: any) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        error?.message || "Failed to create sale and its details/payments",
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}

export class SaleDetailService extends CrudService<any> {
  constructor(repository: SaleDetailRepository) {
    super(repository);
  }
}

export class ExtraChargeService extends CrudService<any> {
  constructor(repository: ExtraChargeRepository) {
    super(repository);
  }
}

export class PaymentService extends CrudService<any> {
  constructor(repository: PaymentRepository) {
    super(repository);
  }
}
