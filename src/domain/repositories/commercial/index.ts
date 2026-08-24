import { CrudRepository } from "../personal_data/index";
import { Campaign } from "../../../domain/entities/commercial/campaign.entity";
import { CommercialProduct } from "../../../domain/entities/commercial/commercial-product.entity";
import { Contract } from "../../../domain/entities/commercial/contract.entity";
import { CustomerTicket } from "../../../domain/entities/commercial/customer-ticket.entity";
import { PosTicket } from "../../../domain/entities/commercial/pos-ticket.entity";
import { Collaborator } from "../../../domain/entities/commercial/collaborator.entity";
import { Promo } from "../../../domain/entities/commercial/promo.entity";
import { CampaignProduct } from "../../../domain/entities/commercial/campaign-product.entity";
import { ProductCustomVariable } from "../../../domain/entities/commercial/product-custom-variable.entity";
import { CommercialProductPrice } from "../../../domain/entities/commercial/commercial-product-price.entity";
import { AttentionCharge } from "../../../domain/entities/commercial/attention-charge.entity";
import { Schedule } from "../../../domain/entities/commercial/schedule.entity";
import { Picture } from "../../../domain/entities/commercial/picture.entity";
import { ShoppingCart } from "../../../domain/entities/commercial/shopping-cart.entity";
import { ShoppingCartDetail } from "../../../domain/entities/commercial/shopping-cart-detail.entity";
import { Attention } from "../../../domain/entities/commercial/attention.entity";
import { Task } from "../../../domain/entities/commercial/task.entity";
import { Expense } from "../../../domain/entities/commercial/expense.entity";
import { FormData } from "../../../domain/entities/commercial/form-data.entity";
import { Forward } from "../../../domain/entities/commercial/forward.entity";
import { TaskDigitalContent } from "../../../domain/entities/commercial/task-digital-content.entity";

export interface CampaignRepository extends CrudRepository<Campaign> {
  findByVendorId(vendorId: string): Promise<Campaign[]>;
  findGeneral(vendorId: string): Promise<Campaign[]>;
  findCustom(vendorId: string): Promise<Campaign[]>;
  findAvailableCategories(vendorId: string, date?: Date): Promise<string[]>;
  findAllAvailableCategories(date?: Date): Promise<string[]>;
}
export interface CommercialProductRepository
  extends CrudRepository<CommercialProduct> {
  findByCampaignId(campaignId: string): Promise<CommercialProduct[]>;
  findByCategoryCode(
    categoryCode: string,
    vendorId: string,
    date?: Date,
  ): Promise<CommercialProduct[]>;
  findLaunchedProducts(categoryCode?: string): Promise<any[]>;
}
export interface ContractRepository extends CrudRepository<Contract> {}
export interface CustomerTicketRepository
  extends CrudRepository<CustomerTicket> {}
export interface PosTicketRepository extends CrudRepository<PosTicket> {}
export interface CollaboratorRepository extends CrudRepository<Collaborator> {
  findByCommercialProductId(
    commercialProductId: string,
  ): Promise<Collaborator[]>;
}
export interface PromoRepository extends CrudRepository<Promo> {}
export interface CampaignProductRepository
  extends CrudRepository<CampaignProduct> {
  findByCommercialProductId(
    commercialProductId: string,
  ): Promise<CampaignProduct[]>;
}
export interface ProductCustomVariableRepository
  extends CrudRepository<ProductCustomVariable> {}
export interface CommercialProductPriceRepository
  extends CrudRepository<CommercialProductPrice> {}
export interface AttentionChargeRepository
  extends CrudRepository<AttentionCharge> {}
export interface ScheduleRepository extends CrudRepository<Schedule> {
  findByCollaboratorId(collaboratorId: string): Promise<Schedule[]>;
  findByCommercialProductId(commercialProductId: string): Promise<Schedule[]>;
}
export interface PictureRepository extends CrudRepository<Picture> {}
export interface ShoppingCartRepository extends CrudRepository<ShoppingCart> {}
export interface ShoppingCartDetailRepository
  extends CrudRepository<ShoppingCartDetail> {}

export interface AttentionRepository extends CrudRepository<Attention> {
  findByScheduleId(scheduleId: string): Promise<Attention[]>;
}

export interface TaskRepository extends CrudRepository<Task> {
  findByAttentionId(attentionId: string): Promise<Task[]>;
  findByParentTaskId(parentTaskId: string): Promise<Task[]>;
}

export interface ExpenseRepository extends CrudRepository<Expense> {
  findByCaseId(caseId: string): Promise<Expense[]>;
}

export interface FormDataRepository extends CrudRepository<FormData> {
  findByTaskId(taskId: string): Promise<FormData[]>;
}

export interface ForwardRepository extends CrudRepository<Forward> {
  findByTaskId(taskId: string): Promise<Forward[]>;
}

export interface TaskDigitalContentRepository
  extends CrudRepository<TaskDigitalContent> {
  findByTaskId(taskId: string): Promise<TaskDigitalContent[]>;
}
