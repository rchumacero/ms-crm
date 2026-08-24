import {
  Body,
  Controller,
  Get,
  Headers,
  HttpException,
  HttpStatus,
  Inject,
  Param,
  Post,
  Put,
  Patch,
  Delete,
  Query,
} from "@nestjs/common";
import {
  CreateScheduleDto,
  UpdateScheduleDto,
} from "../../dtos/commercial/schedule.dto";
import { CrudController } from "../crud.controller";
import { Public } from "../../../infrastructure/decorators/public.decorator";
import { StateTransitionService } from "../../../app/services/shared/state-transition.service";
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
  AttentionService,
  TaskService,
  ExpenseService,
  FormDataService,
  ForwardService,
  TaskDigitalContentService,
} from "../../../app/services/commercial";

@Controller("campaigns")
export class CampaignController extends CrudController<any> {
  constructor(
    @Inject("CAMPAIGN_SERVICE") service: CampaignService,
    @Inject("COMMERCIALPRODUCT_SERVICE")
    private readonly commercialProductService: CommercialProductService,
  ) {
    super(service);
  }

  @Get("general")
  async findGeneral(@Headers() headers: any) {
    const vendorId = headers["x-vendor-id"];
    console.log("DEBUG [general]: vendorId =", vendorId, typeof vendorId);
    this.validateVendorId(vendorId);
    return (this.service as CampaignService).findGeneral(vendorId!);
  }

  @Get("custom")
  async findCustom(@Headers() headers: any) {
    const vendorId = headers["x-vendor-id"];
    console.log("DEBUG [custom]: vendorId =", vendorId, typeof vendorId);
    this.validateVendorId(vendorId);
    return (this.service as CampaignService).findCustom(vendorId!);
  }

  @Public()
  @Get("categories/all")
  async findAllActiveCategories(@Query("date") dateStr?: string) {
    const date = dateStr ? new Date(dateStr) : undefined;
    console.log("DEBUG  ******[categories/all]: date =", date);
    return (this.service as CampaignService).findAllAvailableCategories(date);
  }

  @Public()
  @Get("products/launched")
  async findLaunchedProducts(@Query("category") categoryCode?: string) {
    return this.commercialProductService.findLaunchedProducts(categoryCode);
  }

  @Get("categories/active")
  async findActiveCategories(
    @Headers() headers: any,
    @Query("date") dateStr?: string,
  ) {
    const vendorId = headers["x-vendor-id"];
    this.validateVendorId(vendorId);
    const date = dateStr ? new Date(dateStr) : undefined;
    console.log("DEBUG  ******[categories/active]: vendorId =", vendorId, date);
    return (this.service as CampaignService).findAvailableCategories(
      vendorId!,
      date,
    );
  }

  @Get("available")
  async findAvailableCategories(
    @Headers() headers: any,
    @Query("date") dateStr?: string,
  ) {
    const vendorId = headers["x-vendor-id"];
    this.validateVendorId(vendorId);
    const date = dateStr ? new Date(dateStr) : undefined;
    console.log("DEBUG  ******[available]: vendorId =", vendorId, date);
    return (this.service as CampaignService).findAvailableCategories(
      vendorId!,
      date,
    );
  }

  @Get()
  override async findAll(@Headers() headers: any) {
    const vendorId = headers["x-vendor-id"];
    console.log("DEBUG [findAll]: vendorId =", vendorId, typeof vendorId);
    this.validateVendorId(vendorId);
    return (this.service as CampaignService).findByVendorId(vendorId!);
  }

  @Get(":id")
  override async findOne(@Param("id") id: string) {
    if (id === "general" || id === "custom") {
      // This should ideally not be hit if the above routes match first,
      // but if it does, we throw an error or handle it.
      throw new HttpException("Invalid ID", HttpStatus.BAD_REQUEST);
    }
    return super.findOne(id);
  }

  @Get(":campaignId/commercial-products")
  async findCommercialProductsByCampaignId(
    @Param("campaignId") campaignId: string,
  ) {
    return this.commercialProductService.findByCampaignId(campaignId);
  }

  @Post()
  override async create(
    @Body() dto: any,
    @Headers() headers: any,
    @Headers("x-user-id") userId?: string,
  ) {
    const vendorId = headers["x-vendor-id"];
    this.validateVendorId(vendorId);
    const sanitizedDto = this.sanitizePayload(dto);
    return this.service.create({ ...sanitizedDto, vendorId }, userId);
  }

  @Put(":id")
  override async updatePut(
    @Param("id") id: string,
    @Body() dto: any,
    @Headers() headers: any,
    @Headers("x-user-id") userId?: string,
  ) {
    const vendorId = headers["x-vendor-id"];
    this.validateVendorId(vendorId);
    const sanitizedDto = this.sanitizePayload(dto);
    return this.service.update(id, { ...sanitizedDto, vendorId }, userId);
  }

  @Patch(":id")
  override async update(
    @Param("id") id: string,
    @Body() dto: any,
    @Headers() headers: any,
    @Headers("x-user-id") userId?: string,
  ) {
    const vendorId = headers["x-vendor-id"];
    this.validateVendorId(vendorId);
    const sanitizedDto = this.sanitizePayload(dto);
    return this.service.update(id, { ...sanitizedDto, vendorId }, userId);
  }

  private validateVendorId(vendorId?: any) {
    if (!vendorId || typeof vendorId !== "string" || vendorId.trim() === "") {
      throw new HttpException(
        "Missing or invalid X-Vendor-Id header",
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  private sanitizePayload(dto: any) {
    if (
      dto.personId === "" ||
      dto.personId === "null" ||
      dto.personId === "undefined"
    ) {
      dto.personId = null;
    }
    return dto;
  }
}

@Controller("commercial-products")
export class CommercialProductController extends CrudController<any> {
  constructor(
    @Inject("COMMERCIALPRODUCT_SERVICE") service: CommercialProductService,
    @Inject("CAMPAIGNPRODUCT_SERVICE")
    private readonly campaignProductService: CampaignProductService,
    @Inject("COLLABORATOR_SERVICE")
    private readonly collaboratorService: CollaboratorService,
    @Inject("SCHEDULE_SERVICE")
    private readonly scheduleService: ScheduleService,
  ) {
    super(service);
  }

  @Get("category/:categoryCode")
  async findByCategoryCode(
    @Param("categoryCode") categoryCode: string,
    @Headers() headers: any,
    @Query("date") dateStr?: string,
  ) {
    const vendorId = headers["x-vendor-id"];
    if (!vendorId || typeof vendorId !== "string" || vendorId.trim() === "") {
      throw new HttpException(
        "Missing or invalid X-Vendor-Id header",
        HttpStatus.BAD_REQUEST,
      );
    }
    const date = dateStr ? new Date(dateStr) : undefined;
    return (this.service as CommercialProductService).findByCategoryCode(
      categoryCode,
      vendorId,
      date,
    );
  }

  @Get(":id")
  override findOne(@Param("id") id: string) {
    return super.findOne(id);
  }

  @Get(":id/campaign-products")
  async findCampaignProductsByProductId(@Param("id") id: string) {
    return this.campaignProductService.findByCommercialProductId(id);
  }

  @Get(":id/collaborators")
  async findCollaboratorsByProductId(@Param("id") id: string) {
    return this.collaboratorService.findByCommercialProductId(id);
  }

  @Get(":id/schedules")
  async findSchedulesByProductId(@Param("id") id: string) {
    return this.scheduleService.findByCommercialProductId(id);
  }

  @Post()
  override async create(
    @Body() dto: any,
    @Headers("x-user-id") userId?: string,
  ) {
    const campaignProductsRaw = dto.campaignProducts || dto.campaignProduct;
    const productData = { ...dto };
    delete productData.campaignProducts;
    delete productData.campaignProduct;

    const commercialProduct = await this.service.create(productData, userId);

    if (campaignProductsRaw) {
      const items = Array.isArray(campaignProductsRaw)
        ? campaignProductsRaw
        : [campaignProductsRaw];
      for (const cp of items) {
        await this.campaignProductService.create(
          {
            ...cp,
            commercialProductId: commercialProduct.id,
          },
          userId,
        );
      }
    }

    return commercialProduct;
  }
}

@Controller("contracts")
export class ContractController extends CrudController<any> {
  constructor(@Inject("CONTRACT_SERVICE") service: ContractService) {
    super(service);
  }
}

@Controller("customer-tickets")
export class CustomerTicketController extends CrudController<any> {
  constructor(
    @Inject("CUSTOMERTICKET_SERVICE") service: CustomerTicketService,
  ) {
    super(service);
  }
}

@Controller("pos-tickets")
export class PosTicketController extends CrudController<any> {
  constructor(@Inject("POSTICKET_SERVICE") service: PosTicketService) {
    super(service);
  }
}

@Controller("collaborators")
export class CollaboratorController extends CrudController<any> {
  constructor(
    @Inject("COLLABORATOR_SERVICE") service: CollaboratorService,
    @Inject("SCHEDULE_SERVICE")
    private readonly scheduleService: ScheduleService,
  ) {
    super(service);
  }

  @Get(":id/schedules")
  async findSchedulesByCollaboratorId(@Param("id") id: string) {
    return this.scheduleService.findByCollaboratorId(id);
  }
}

@Controller("promos")
export class PromoController extends CrudController<any> {
  constructor(@Inject("PROMO_SERVICE") service: PromoService) {
    super(service);
  }
}

@Controller("campaign-products")
export class CampaignProductController extends CrudController<any> {
  constructor(
    @Inject("CAMPAIGNPRODUCT_SERVICE") service: CampaignProductService,
  ) {
    super(service);
  }
}

@Controller("product-custom-variables")
export class ProductCustomVariableController extends CrudController<any> {
  constructor(
    @Inject("PRODUCTCUSTOMVARIABLE_SERVICE")
    service: ProductCustomVariableService,
  ) {
    super(service);
  }
}

@Controller("commercial-product-prices")
export class CommercialProductPriceController extends CrudController<any> {
  constructor(
    @Inject("COMMERCIALPRODUCTPRICE_SERVICE")
    service: CommercialProductPriceService,
  ) {
    super(service);
  }
}

@Controller("attention-charges")
export class AttentionChargeController extends CrudController<any> {
  constructor(
    @Inject("ATTENTIONCHARGE_SERVICE") service: AttentionChargeService,
  ) {
    super(service);
  }
}

@Controller("schedules")
export class ScheduleController extends CrudController<any> {
  constructor(
    @Inject("SCHEDULE_SERVICE") service: ScheduleService,
    private readonly stateTransitionService: StateTransitionService,
  ) {
    super(service);
  }

  @Post("next")
  async transitionNext(
    @Body() body: { id: string; targetState?: string },
    @Headers("x-user-id") userId?: string,
  ) {
    try {
      const result = await this.stateTransitionService.transition(
        {
          entity: "schedule",
          id: body.id,
          action: "forward",
          targetState: body.targetState,
        },
        userId,
      );
      return { success: true, data: result };
    } catch (error: any) {
      throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
    }
  }

  @Post("cancel")
  async transitionCancel(
    @Body() body: { id: string },
    @Headers("x-user-id") userId?: string,
  ) {
    try {
      const result = await this.stateTransitionService.transition(
        {
          entity: "schedule",
          id: body.id,
          action: "annul",
        },
        userId,
      );
      return { success: true, data: result };
    } catch (error: any) {
      throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
    }
  }

  @Post()
  override async create(
    @Body() dto: CreateScheduleDto,
    @Headers("x-user-id") userId?: string,
  ) {
    if (dto.collaboratorId === "") {
      dto.collaboratorId = null;
    }
    if (dto.commercialProductId === "") {
      dto.commercialProductId = null;
    }
    return super.create(dto, userId);
  }

  @Patch(":id")
  override async update(
    @Param("id") id: string,
    @Body() dto: UpdateScheduleDto,
    @Headers("x-user-id") userId?: string,
  ) {
    if (dto.collaboratorId === "") {
      dto.collaboratorId = null;
    }
    if (dto.commercialProductId === "") {
      dto.commercialProductId = null;
    }
    return super.update(id, dto, userId);
  }

  @Put(":id")
  override async updatePut(
    @Param("id") id: string,
    @Body() dto: UpdateScheduleDto,
    @Headers("x-user-id") userId?: string,
  ) {
    if (dto.collaboratorId === "") {
      dto.collaboratorId = null;
    }
    if (dto.commercialProductId === "") {
      dto.commercialProductId = null;
    }
    return super.updatePut(id, dto, userId);
  }
}

@Controller("pictures")
export class PictureController extends CrudController<any> {
  constructor(@Inject("PICTURE_SERVICE") service: PictureService) {
    super(service);
  }
}

@Controller("shopping-carts")
export class ShoppingCartController extends CrudController<any> {
  constructor(@Inject("SHOPPINGCART_SERVICE") service: ShoppingCartService) {
    super(service);
  }
}

@Controller("shopping-cart-details")
export class ShoppingCartDetailController extends CrudController<any> {
  constructor(
    @Inject("SHOPPINGCARTDETAIL_SERVICE") service: ShoppingCartDetailService,
  ) {
    super(service);
  }
}

@Controller("attentions")
export class AttentionController extends CrudController<any> {
  constructor(@Inject("ATTENTION_SERVICE") service: AttentionService) {
    super(service);
  }

  @Get("schedule/:scheduleId")
  findByScheduleId(@Param("scheduleId") scheduleId: string) {
    return (this.service as AttentionService).findByScheduleId(scheduleId);
  }
}

@Controller("tasks")
export class TaskController extends CrudController<any> {
  constructor(@Inject("TASK_SERVICE") service: TaskService) {
    super(service);
  }

  @Get("attention/:attentionId")
  findByAttentionId(@Param("attentionId") attentionId: string) {
    return (this.service as TaskService).findByAttentionId(attentionId);
  }

  @Get("parent/:parentTaskId")
  findByParentTaskId(@Param("parentTaskId") parentTaskId: string) {
    return (this.service as TaskService).findByParentTaskId(parentTaskId);
  }
}

@Controller("expenses")
export class ExpenseController extends CrudController<any> {
  constructor(@Inject("EXPENSE_SERVICE") service: ExpenseService) {
    super(service);
  }

  @Get("case/:caseId")
  findByCaseId(@Param("caseId") caseId: string) {
    return (this.service as ExpenseService).findByCaseId(caseId);
  }
}

@Controller("form-data")
export class FormDataController extends CrudController<any> {
  constructor(@Inject("FORM_DATA_SERVICE") service: FormDataService) {
    super(service);
  }

  @Get("task/:taskId")
  findByTaskId(@Param("taskId") taskId: string) {
    return (this.service as FormDataService).findByTaskId(taskId);
  }
}

@Controller("forwards")
export class ForwardController extends CrudController<any> {
  constructor(@Inject("FORWARD_SERVICE") service: ForwardService) {
    super(service);
  }

  @Get("task/:taskId")
  findByTaskId(@Param("taskId") taskId: string) {
    return (this.service as ForwardService).findByTaskId(taskId);
  }
}

@Controller("task-digital-contents")
export class TaskDigitalContentController extends CrudController<any> {
  constructor(
    @Inject("TASK_DIGITAL_CONTENT_SERVICE") service: TaskDigitalContentService,
  ) {
    super(service);
  }

  @Get("task/:taskId")
  findByTaskId(@Param("taskId") taskId: string) {
    return (this.service as TaskDigitalContentService).findByTaskId(taskId);
  }
}
