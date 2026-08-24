import { DataSource, Not, IsNull } from "typeorm";
import { GenericRepository } from "../generic.repository";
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
  AttentionRepository,
  TaskRepository,
  ExpenseRepository,
  FormDataRepository,
  ForwardRepository,
  TaskDigitalContentRepository,
} from "../../../../../domain/repositories/commercial";
import { CampaignOrm } from "../../entities/commercial/campaign.orm-entity";
import { Campaign } from "../../../../../domain/entities/commercial/campaign.entity";
import { CommercialProductOrm } from "../../entities/commercial/commercial-product.orm-entity";
import { CommercialProduct } from "../../../../../domain/entities/commercial/commercial-product.entity";
import { ContractOrm } from "../../entities/commercial/contract.orm-entity";
import { Contract } from "../../../../../domain/entities/commercial/contract.entity";
import { CustomerTicketOrm } from "../../entities/commercial/customer-ticket.orm-entity";
import { CustomerTicket } from "../../../../../domain/entities/commercial/customer-ticket.entity";
import { PosTicketOrm } from "../../entities/commercial/pos-ticket.orm-entity";
import { PosTicket } from "../../../../../domain/entities/commercial/pos-ticket.entity";
import { CollaboratorOrm } from "../../entities/commercial/collaborator.orm-entity";
import { Collaborator } from "../../../../../domain/entities/commercial/collaborator.entity";
import { PromoOrm } from "../../entities/commercial/promo.orm-entity";
import { Promo } from "../../../../../domain/entities/commercial/promo.entity";
import { CampaignProductOrm } from "../../entities/commercial/campaign-product.orm-entity";
import { CampaignProduct } from "../../../../../domain/entities/commercial/campaign-product.entity";
import { ProductCustomVariableOrm } from "../../entities/commercial/product-custom-variable.orm-entity";
import { ProductCustomVariable } from "../../../../../domain/entities/commercial/product-custom-variable.entity";
import { CommercialProductPriceOrm } from "../../entities/commercial/commercial-product-price.orm-entity";
import { CommercialProductPrice } from "../../../../../domain/entities/commercial/commercial-product-price.entity";
import { AttentionChargeOrm } from "../../entities/commercial/attention-charge.orm-entity";
import { AttentionCharge } from "../../../../../domain/entities/commercial/attention-charge.entity";
import { ScheduleOrm } from "../../entities/commercial/schedule.orm-entity";
import { Schedule } from "../../../../../domain/entities/commercial/schedule.entity";
import { PictureOrm } from "../../entities/commercial/picture.orm-entity";
import { Picture } from "../../../../../domain/entities/commercial/picture.entity";
import { ShoppingCartOrm } from "../../entities/commercial/shopping-cart.orm-entity";
import { ShoppingCart } from "../../../../../domain/entities/commercial/shopping-cart.entity";
import { ShoppingCartDetailOrm } from "../../entities/commercial/shopping-cart-detail.orm-entity";
import { ShoppingCartDetail } from "../../../../../domain/entities/commercial/shopping-cart-detail.entity";
import { AttentionOrm } from "../../entities/commercial/attention.orm-entity";
import { TaskOrm } from "../../entities/commercial/task.orm-entity";
import { ExpenseOrm } from "../../entities/commercial/expense.orm-entity";
import { FormDataOrm } from "../../entities/commercial/form-data.orm-entity";
import { ForwardOrm } from "../../entities/commercial/forward.orm-entity";
import { TaskDigitalContentOrm } from "../../entities/commercial/task-digital-content.orm-entity";

class CampaignRepositoryImpl
  extends GenericRepository<CampaignOrm>
  implements CampaignRepository
{
  override async findAll(): Promise<Campaign[]> {
    const r = await super.findAll();
    return r as unknown as Campaign[];
  }

  async findByVendorId(vendorId: string): Promise<Campaign[]> {
    const r = await this.repo.find({ where: { vendorId } as any });
    return r as unknown as Campaign[];
  }

  async findGeneral(vendorId: string): Promise<Campaign[]> {
    const r = await this.repo.find({
      where: { vendorId, personId: IsNull() } as any,
    });
    return r as unknown as Campaign[];
  }

  async findCustom(vendorId: string): Promise<Campaign[]> {
    const r = await this.repo.find({
      where: { vendorId, personId: Not(IsNull()) } as any,
      relations: ["person"],
    });

    return r.map((campaign) => ({
      ...campaign,
      personName: campaign.person
        ? `${campaign.person.name1 || ""} ${campaign.person.surname1 || ""}`.trim()
        : null,
    })) as unknown as Campaign[];
  }

  async findAvailableCategories(
    vendorId: string,
    date?: Date,
  ): Promise<string[]> {
    const currentDate = date || new Date();
    const results = await this.repo
      .createQueryBuilder("campaign")
      .select("DISTINCT campaign.categoryCode", "categoryCode")
      .where("campaign.vendorId = :vendorId", { vendorId })
      .andWhere("campaign.status = :status", { status: "launch" })
      .andWhere("campaign.fromDate <= :currentDate", { currentDate })
      .andWhere(
        "(campaign.toDate IS NULL OR campaign.toDate >= :currentDate)",
        { currentDate },
      )
      .andWhere("campaign.categoryCode IS NOT NULL")
      .getRawMany();

    return results.map((r) => r.categoryCode);
  }

  async findAllAvailableCategories(date?: Date): Promise<string[]> {
    const currentDate = date || new Date();
    const results = await this.repo
      .createQueryBuilder("campaign")
      .select("DISTINCT campaign.categoryCode", "categoryCode")
      .where("campaign.status = :status", { status: "launch" })
      .andWhere("campaign.fromDate <= :currentDate", { currentDate })
      .andWhere(
        "(campaign.toDate IS NULL OR campaign.toDate >= :currentDate)",
        { currentDate },
      )
      .andWhere("campaign.categoryCode IS NOT NULL")
      .getRawMany();

    return results.map((r) => r.categoryCode);
  }
}

class CommercialProductRepositoryImpl
  extends GenericRepository<CommercialProductOrm>
  implements CommercialProductRepository
{
  override async findAll(options?: {
    page?: number;
    size?: number;
    filter?: string;
  }): Promise<
    CommercialProduct[] | { data: CommercialProduct[]; total: number }
  > {
    const result = await super.findAll(options);
    if (Array.isArray(result)) {
      return this.addNumberProducts(result as unknown as CommercialProduct[]);
    }
    const data = await this.addNumberProducts(
      result.data as unknown as CommercialProduct[],
    );
    return { data, total: result.total };
  }

  async findByCampaignId(campaignId: string): Promise<CommercialProduct[]> {
    const r = await this.repo.find({ where: { campaignId } as any });
    return this.addNumberProducts(r as unknown as CommercialProduct[]);
  }

  async findByCategoryCode(
    categoryCode: string,
    vendorId: string,
    date?: Date,
  ): Promise<CommercialProduct[]> {
    const currentDate = date || new Date();
    const r = await this.repo
      .createQueryBuilder("cp")
      .innerJoin(CampaignOrm, "campaign", "campaign.id = cp.campaignId")
      .where("campaign.categoryCode = :categoryCode", { categoryCode })
      .andWhere("campaign.vendorId = :vendorId", { vendorId })
      .andWhere("campaign.status = :status", { status: "launch" })
      .andWhere("campaign.fromDate <= :currentDate", { currentDate })
      .andWhere(
        "(campaign.toDate IS NULL OR campaign.toDate >= :currentDate)",
        { currentDate },
      )
      .getMany();

    return this.addNumberProducts(r as unknown as CommercialProduct[]);
  }

  override async findById(id: string): Promise<CommercialProduct | null> {
    const found = await super.findById(id);
    if (!found) return null;
    const productsWithCount = await this.addNumberProducts([
      found as unknown as CommercialProduct,
    ]);
    return productsWithCount[0];
  }

  async findLaunchedProducts(categoryCode?: string): Promise<any[]> {
    const query = this.repo
      .createQueryBuilder("cp")
      .select("cp.id", "id")
      .addSelect("cp.code", "code")
      .addSelect("cp.name", "name")
      .addSelect("cp.description", "description")
      .addSelect("cp.totalCost", "total_cost")
      .addSelect("ca.name", "campaign_name")
      .addSelect("ca.currencyCode", "currency_code")
      .addSelect("ca.fromDate", "from_date")
      .addSelect("ca.toDate", "to_date")
      .addSelect("pi.order", "order")
      .addSelect("pi.digitalContentCode", "digital_content_code")
      .innerJoin(CampaignOrm, "ca", "ca.id = cp.campaignId")
      .leftJoin(PictureOrm, "pi", "pi.commercialProductId = cp.id")
      .where("ca.status = :status", { status: "launch" });

    if (categoryCode) {
      query.andWhere("ca.categoryCode = :categoryCode", { categoryCode });
    }

    return query.getRawMany();
  }

  private async addNumberProducts(
    products: CommercialProduct[],
  ): Promise<CommercialProduct[]> {
    if (products.length === 0) return products;

    const ids = products.map((p) => p.id);
    const counts = await this.repo.manager
      .getRepository(CampaignProductOrm)
      .createQueryBuilder("cp")
      .select("cp.commercialProductId", "commercialProductId")
      .addSelect("COUNT(*)", "count")
      .where("cp.commercialProductId IN (:...ids)", { ids })
      .groupBy("cp.commercialProductId")
      .getRawMany();

    const countMap = new Map(
      counts.map((c) => [c.commercialProductId, parseInt(c.count)]),
    );

    return products.map((p) => ({
      ...p,
      numberProducts: countMap.get(p.id) || 0,
    }));
  }
}

class ContractRepositoryImpl
  extends GenericRepository<ContractOrm>
  implements ContractRepository
{
  override async findAll(): Promise<Contract[]> {
    const r = await super.findAll();
    return r as unknown as Contract[];
  }
}

class CustomerTicketRepositoryImpl
  extends GenericRepository<CustomerTicketOrm>
  implements CustomerTicketRepository
{
  override async findAll(): Promise<CustomerTicket[]> {
    const r = await super.findAll();
    return r as unknown as CustomerTicket[];
  }
}

class PosTicketRepositoryImpl
  extends GenericRepository<PosTicketOrm>
  implements PosTicketRepository
{
  override async findAll(): Promise<PosTicket[]> {
    const r = await super.findAll();
    return r as unknown as PosTicket[];
  }
}

class CollaboratorRepositoryImpl
  extends GenericRepository<CollaboratorOrm>
  implements CollaboratorRepository
{
  override async findAll(): Promise<Collaborator[]> {
    const r = await super.findAll();
    return r as unknown as Collaborator[];
  }

  async findByCommercialProductId(
    commercialProductId: string,
  ): Promise<Collaborator[]> {
    const r = await this.repo.find({ where: { commercialProductId } as any });
    return r as unknown as Collaborator[];
  }
}

class PromoRepositoryImpl
  extends GenericRepository<PromoOrm>
  implements PromoRepository
{
  override async findAll(): Promise<Promo[]> {
    const r = await super.findAll();
    return r as unknown as Promo[];
  }
}

class CampaignProductRepositoryImpl
  extends GenericRepository<CampaignProductOrm>
  implements CampaignProductRepository
{
  override async findAll(): Promise<CampaignProduct[]> {
    const r = await super.findAll();
    return r as unknown as CampaignProduct[];
  }

  async findByCommercialProductId(
    commercialProductId: string,
  ): Promise<CampaignProduct[]> {
    const r = await this.repo.find({ where: { commercialProductId } as any });
    return r as unknown as CampaignProduct[];
  }
}

class ProductCustomVariableRepositoryImpl
  extends GenericRepository<ProductCustomVariableOrm>
  implements ProductCustomVariableRepository
{
  override async findAll(): Promise<ProductCustomVariable[]> {
    const r = await super.findAll();
    return r as unknown as ProductCustomVariable[];
  }
}

class CommercialProductPriceRepositoryImpl
  extends GenericRepository<CommercialProductPriceOrm>
  implements CommercialProductPriceRepository
{
  override async findAll(): Promise<CommercialProductPrice[]> {
    const r = await super.findAll();
    return r as unknown as CommercialProductPrice[];
  }
}

class AttentionChargeRepositoryImpl
  extends GenericRepository<AttentionChargeOrm>
  implements AttentionChargeRepository
{
  override async findAll(): Promise<AttentionCharge[]> {
    const r = await super.findAll();
    return r as unknown as AttentionCharge[];
  }
}

class ScheduleRepositoryImpl
  extends GenericRepository<ScheduleOrm>
  implements ScheduleRepository
{
  override async findAll(): Promise<Schedule[]> {
    const r = await super.findAll();
    return r as unknown as Schedule[];
  }

  async findByCollaboratorId(collaboratorId: string): Promise<Schedule[]> {
    const r = await this.repo.find({ where: { collaboratorId } as any });
    return r as unknown as Schedule[];
  }

  async findByCommercialProductId(
    commercialProductId: string,
  ): Promise<Schedule[]> {
    const r = await this.repo.find({ where: { commercialProductId } as any });
    return r as unknown as Schedule[];
  }
}

class PictureRepositoryImpl
  extends GenericRepository<PictureOrm>
  implements PictureRepository
{
  override async findAll(): Promise<Picture[]> {
    const r = await super.findAll();
    return r as unknown as Picture[];
  }
}

class ShoppingCartRepositoryImpl
  extends GenericRepository<ShoppingCartOrm>
  implements ShoppingCartRepository
{
  override async findAll(): Promise<ShoppingCart[]> {
    const r = await super.findAll();
    return r as unknown as ShoppingCart[];
  }
}

class ShoppingCartDetailRepositoryImpl
  extends GenericRepository<ShoppingCartDetailOrm>
  implements ShoppingCartDetailRepository
{
  override async findAll(): Promise<ShoppingCartDetail[]> {
    const r = await super.findAll();
    return r as unknown as ShoppingCartDetail[];
  }
}

class AttentionRepositoryImpl
  extends GenericRepository<AttentionOrm>
  implements AttentionRepository
{
  async findByScheduleId(scheduleId: string): Promise<AttentionOrm[]> {
    return this.repo.find({ where: { scheduleId } as any });
  }
}

class TaskRepositoryImpl
  extends GenericRepository<TaskOrm>
  implements TaskRepository
{
  async findByAttentionId(attentionId: string): Promise<TaskOrm[]> {
    return this.repo.find({ where: { attentionId } as any });
  }

  async findByParentTaskId(parentTaskId: string): Promise<TaskOrm[]> {
    return this.repo.find({ where: { taskId: parentTaskId } as any });
  }
}

class ExpenseRepositoryImpl
  extends GenericRepository<ExpenseOrm>
  implements ExpenseRepository
{
  async findByCaseId(caseId: string): Promise<ExpenseOrm[]> {
    return this.repo.find({ where: { caseId } as any });
  }
}

class FormDataRepositoryImpl
  extends GenericRepository<FormDataOrm>
  implements FormDataRepository
{
  async findByTaskId(taskId: string): Promise<FormDataOrm[]> {
    return this.repo.find({ where: { taskId } as any });
  }
}

class ForwardRepositoryImpl
  extends GenericRepository<ForwardOrm>
  implements ForwardRepository
{
  async findByTaskId(taskId: string): Promise<ForwardOrm[]> {
    return this.repo.find({ where: { taskId } as any });
  }
}

class TaskDigitalContentRepositoryImpl
  extends GenericRepository<TaskDigitalContentOrm>
  implements TaskDigitalContentRepository
{
  async findByTaskId(taskId: string): Promise<TaskDigitalContentOrm[]> {
    return this.repo.find({ where: { taskId } as any });
  }
}

export const buildCommercialRepositories = (ds: DataSource) => ({
  campaignRepository: new CampaignRepositoryImpl(
    ds.getRepository(CampaignOrm),
  ) as unknown as CampaignRepository,
  commercialProductRepository: new CommercialProductRepositoryImpl(
    ds.getRepository(CommercialProductOrm),
  ) as unknown as CommercialProductRepository,
  contractRepository: new ContractRepositoryImpl(
    ds.getRepository(ContractOrm),
  ) as unknown as ContractRepository,
  customerTicketRepository: new CustomerTicketRepositoryImpl(
    ds.getRepository(CustomerTicketOrm),
  ) as unknown as CustomerTicketRepository,
  posTicketRepository: new PosTicketRepositoryImpl(
    ds.getRepository(PosTicketOrm),
  ) as unknown as PosTicketRepository,
  collaboratorRepository: new CollaboratorRepositoryImpl(
    ds.getRepository(CollaboratorOrm),
  ) as unknown as CollaboratorRepository,
  promoRepository: new PromoRepositoryImpl(
    ds.getRepository(PromoOrm),
  ) as unknown as PromoRepository,
  campaignProductRepository: new CampaignProductRepositoryImpl(
    ds.getRepository(CampaignProductOrm),
  ) as unknown as CampaignProductRepository,
  productCustomVariableRepository: new ProductCustomVariableRepositoryImpl(
    ds.getRepository(ProductCustomVariableOrm),
  ) as unknown as ProductCustomVariableRepository,
  commercialProductPriceRepository: new CommercialProductPriceRepositoryImpl(
    ds.getRepository(CommercialProductPriceOrm),
  ) as unknown as CommercialProductPriceRepository,
  attentionChargeRepository: new AttentionChargeRepositoryImpl(
    ds.getRepository(AttentionChargeOrm),
  ) as unknown as AttentionChargeRepository,
  scheduleRepository: new ScheduleRepositoryImpl(
    ds.getRepository(ScheduleOrm),
  ) as unknown as ScheduleRepository,
  pictureRepository: new PictureRepositoryImpl(
    ds.getRepository(PictureOrm),
  ) as unknown as PictureRepository,
  shoppingCartRepository: new ShoppingCartRepositoryImpl(
    ds.getRepository(ShoppingCartOrm),
  ) as unknown as ShoppingCartRepository,
  shoppingCartDetailRepository: new ShoppingCartDetailRepositoryImpl(
    ds.getRepository(ShoppingCartDetailOrm),
  ) as unknown as ShoppingCartDetailRepository,
  attentionRepository: new AttentionRepositoryImpl(
    ds.getRepository(AttentionOrm),
  ) as unknown as AttentionRepository,
  taskRepository: new TaskRepositoryImpl(
    ds.getRepository(TaskOrm),
  ) as unknown as TaskRepository,
  expenseRepository: new ExpenseRepositoryImpl(
    ds.getRepository(ExpenseOrm),
  ) as unknown as ExpenseRepository,
  formDataRepository: new FormDataRepositoryImpl(
    ds.getRepository(FormDataOrm),
  ) as unknown as FormDataRepository,
  forwardRepository: new ForwardRepositoryImpl(
    ds.getRepository(ForwardOrm),
  ) as unknown as ForwardRepository,
  taskDigitalContentRepository: new TaskDigitalContentRepositoryImpl(
    ds.getRepository(TaskDigitalContentOrm),
  ) as unknown as TaskDigitalContentRepository,
});
