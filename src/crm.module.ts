import {
  SaleController,
  SaleDetailController,
  ExtraChargeController,
  PaymentController,
} from "./presentation/controllers/sales";
import { DashboardController } from "./presentation/controllers/dashboard";
import {
  SaleService,
  SaleDetailService,
  ExtraChargeService,
  PaymentService,
} from "./app/services/sales";
import { DashboardService } from "./app/services/dashboard";
import { DashboardRepositoryImpl } from "./infrastructure/persistence/typeorm/repositories/dashboard";
import { buildSalesRepositories } from "./infrastructure/persistence/typeorm/repositories/sales";
import {
  CampaignController,
  CommercialProductController,
  ContractController,
  CustomerTicketController,
  PosTicketController,
  CollaboratorController,
  PromoController,
  CampaignProductController,
  ProductCustomVariableController,
  CommercialProductPriceController,
  AttentionChargeController,
  ScheduleController,
  PictureController,
  ShoppingCartController,
  ShoppingCartDetailController,
  AttentionController,
  TaskController,
  ExpenseController,
  FormDataController,
  ForwardController,
  TaskDigitalContentController,
} from "./presentation/controllers/commercial";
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
} from "./app/services/commercial";
import { buildCommercialRepositories } from "./infrastructure/persistence/typeorm/repositories/commercial";
import { Module, Provider } from "@nestjs/common";
import {
  PersonController,
  CommunicationChannelController,
  IdentificationController,
  PersonDigitalContentController,
  ContactController,
  WorkExperienceController,
  EconomicActivityController,
  PaymentMethodController,
  OrganizationController,
  ExtraDataController,
  PersonFieldController,
  PersonSkillController,
  CatalogController,
  VendorProfileController,
  InvitationController,
  AddressController,
} from "./presentation/controllers/personal_data";
import {
  CrudService,
  PersonService,
  CommunicationChannelService,
  IdentificationService,
  PersonDigitalContentService,
  ContactService,
  WorkExperienceService,
  EconomicActivityService,
  PaymentMethodService,
  OrganizationService,
  ExtraDataService,
  PersonFieldService,
  PersonSkillService,
  CatalogService,
  VendorProfileService,
  InvitationService,
  AddressService,
} from "./app/services/personal_data";
import { StateTransitionService } from "./app/services/shared/state-transition.service";
import { StateTransitionController } from "./presentation/controllers/shared/state-transition.controller";
import { appDataSource } from "./infrastructure/persistence/typeorm/typeorm.config";
import { buildRepositories } from "./infrastructure/persistence/typeorm/repositories/personal_data";

const dataSourceProvider: Provider = {
  provide: "DATA_SOURCE",
  useFactory: async () => {
    if (!appDataSource.isInitialized) {
      const options = appDataSource.options as any;
      try {
        await appDataSource.initialize();

        // Ensure the 'crm' schema exists
        await appDataSource.query("CREATE SCHEMA IF NOT EXISTS crm;");

        // Verify connection by running a test query
        try {
          await appDataSource.query("SELECT 1");
        } catch (verifyError: any) {
          console.error(
            "✗ Database connection verification failed:",
            verifyError?.message || verifyError,
          );
          throw verifyError;
        }

        // Run pending migrations
        console.log("ℹ Running database migrations for schema 'crm'...");
        const executedMigrations = await appDataSource.runMigrations();
        if (executedMigrations.length > 0) {
          console.log(`✓ Applied ${executedMigrations.length} migrations successfully.`);
        } else {
          console.log("✓ No pending migrations to apply.");
        }
      } catch (error: any) {
        console.error(
          "✗ Database initialization error:",
          error?.message || error,
        );
        if (error?.stack) {
          console.error("Stack trace:", error.stack);
        }
        throw error;
      }
    }
    return appDataSource;
  },
};

const repositoriesProvider: Provider = {
  provide: "REPOSITORIES",
  useFactory: (ds: any) => ({
    ...buildRepositories(ds),
    ...buildCommercialRepositories(ds),
    ...buildSalesRepositories(ds),
    dashboardRepository: new DashboardRepositoryImpl(ds),
  }),
  inject: ["DATA_SOURCE"],
};

const makeService = (
  selector: (r: ReturnType<typeof buildRepositories>) => any,
  token: string,
): Provider => ({
  provide: token,
  useFactory: (repos: ReturnType<typeof buildRepositories>) =>
    new CrudService<any>(selector(repos)),
  inject: ["REPOSITORIES"],
});

const personServiceProvider: Provider = {
  provide: "PERSON_SERVICE",
  useFactory: (repos: ReturnType<typeof buildRepositories>) =>
    new PersonService(repos.personRepository, repos.invitationRepository),
  inject: ["REPOSITORIES"],
};

const communicationChannelServiceProvider: Provider = {
  provide: "COMMUNICATION_CHANNEL_SERVICE",
  useFactory: (repos: ReturnType<typeof buildRepositories>) =>
    new CommunicationChannelService(repos.communicationChannelRepository),
  inject: ["REPOSITORIES"],
};

const identificationServiceProvider: Provider = {
  provide: "IDENTIFICATION_SERVICE",
  useFactory: (repos: ReturnType<typeof buildRepositories>) =>
    new IdentificationService(repos.identificationRepository),
  inject: ["REPOSITORIES"],
};

const personDigitalContentServiceProvider: Provider = {
  provide: "PERSON_DIGITAL_CONTENT_SERVICE",
  useFactory: (repos: ReturnType<typeof buildRepositories>) =>
    new PersonDigitalContentService(repos.personDigitalContentRepository),
  inject: ["REPOSITORIES"],
};

const contactServiceProvider: Provider = {
  provide: "CONTACT_SERVICE",
  useFactory: (repos: ReturnType<typeof buildRepositories>) =>
    new ContactService(repos.contactRepository),
  inject: ["REPOSITORIES"],
};

const workExperienceServiceProvider: Provider = {
  provide: "WORK_EXPERIENCE_SERVICE",
  useFactory: (repos: ReturnType<typeof buildRepositories>) =>
    new WorkExperienceService(repos.workExperienceRepository),
  inject: ["REPOSITORIES"],
};

const economicActivityServiceProvider: Provider = {
  provide: "ECONOMIC_ACTIVITY_SERVICE",
  useFactory: (repos: ReturnType<typeof buildRepositories>) =>
    new EconomicActivityService(repos.economicActivityRepository),
  inject: ["REPOSITORIES"],
};

const paymentMethodServiceProvider: Provider = {
  provide: "PAYMENT_METHOD_SERVICE",
  useFactory: (repos: ReturnType<typeof buildRepositories>) =>
    new PaymentMethodService(repos.paymentMethodRepository),
  inject: ["REPOSITORIES"],
};

const organizationServiceProvider: Provider = {
  provide: "ORGANIZATION_SERVICE",
  useFactory: (repos: ReturnType<typeof buildRepositories>) =>
    new OrganizationService(repos.organizationRepository),
  inject: ["REPOSITORIES"],
};

const extraDataServiceProvider: Provider = {
  provide: "EXTRA_DATA_SERVICE",
  useFactory: (repos: ReturnType<typeof buildRepositories>) =>
    new ExtraDataService(repos.extraDataRepository),
  inject: ["REPOSITORIES"],
};

const personFieldServiceProvider: Provider = {
  provide: "PERSON_FIELD_SERVICE",
  useFactory: (repos: ReturnType<typeof buildRepositories>) =>
    new PersonFieldService(repos.personFieldRepository),
  inject: ["REPOSITORIES"],
};

const personSkillServiceProvider: Provider = {
  provide: "PERSON_SKILL_SERVICE",
  useFactory: (repos: ReturnType<typeof buildRepositories>) =>
    new PersonSkillService(repos.personSkillRepository),
  inject: ["REPOSITORIES"],
};

const catalogServiceProvider: Provider = {
  provide: "CATALOG_SERVICE",
  useFactory: (repos: ReturnType<typeof buildRepositories>) =>
    new CatalogService((repos as any).productServiceRepository),
  inject: ["REPOSITORIES"],
};

const campaignServiceProvider: Provider = {
  provide: "CAMPAIGN_SERVICE",
  useFactory: (repos: any) => new CampaignService(repos.campaignRepository),
  inject: ["REPOSITORIES"],
};

const commercialProductServiceProvider: Provider = {
  provide: "COMMERCIALPRODUCT_SERVICE",
  useFactory: (repos: any) =>
    new CommercialProductService(repos.commercialProductRepository),
  inject: ["REPOSITORIES"],
};

const contractServiceProvider: Provider = {
  provide: "CONTRACT_SERVICE",
  useFactory: (repos: any) => new ContractService(repos.contractRepository),
  inject: ["REPOSITORIES"],
};

const customerTicketServiceProvider: Provider = {
  provide: "CUSTOMERTICKET_SERVICE",
  useFactory: (repos: any) =>
    new CustomerTicketService(repos.customerTicketRepository),
  inject: ["REPOSITORIES"],
};

const posTicketServiceProvider: Provider = {
  provide: "POSTICKET_SERVICE",
  useFactory: (repos: any) => new PosTicketService(repos.posTicketRepository),
  inject: ["REPOSITORIES"],
};

const collaboratorServiceProvider: Provider = {
  provide: "COLLABORATOR_SERVICE",
  useFactory: (repos: any) =>
    new CollaboratorService(repos.collaboratorRepository),
  inject: ["REPOSITORIES"],
};

const promoServiceProvider: Provider = {
  provide: "PROMO_SERVICE",
  useFactory: (repos: any) => new PromoService(repos.promoRepository),
  inject: ["REPOSITORIES"],
};

const campaignProductServiceProvider: Provider = {
  provide: "CAMPAIGNPRODUCT_SERVICE",
  useFactory: (repos: any) =>
    new CampaignProductService(repos.campaignProductRepository),
  inject: ["REPOSITORIES"],
};

const productCustomVariableServiceProvider: Provider = {
  provide: "PRODUCTCUSTOMVARIABLE_SERVICE",
  useFactory: (repos: any) =>
    new ProductCustomVariableService(repos.productCustomVariableRepository),
  inject: ["REPOSITORIES"],
};

const commercialProductPriceServiceProvider: Provider = {
  provide: "COMMERCIALPRODUCTPRICE_SERVICE",
  useFactory: (repos: any) =>
    new CommercialProductPriceService(repos.commercialProductPriceRepository),
  inject: ["REPOSITORIES"],
};

const attentionChargeServiceProvider: Provider = {
  provide: "ATTENTIONCHARGE_SERVICE",
  useFactory: (repos: any) =>
    new AttentionChargeService(repos.attentionChargeRepository),
  inject: ["REPOSITORIES"],
};

const scheduleServiceProvider: Provider = {
  provide: "SCHEDULE_SERVICE",
  useFactory: (repos: any) =>
    new ScheduleService(
      repos.scheduleRepository,
      repos.commercialProductRepository,
    ),
  inject: ["REPOSITORIES"],
};

const pictureServiceProvider: Provider = {
  provide: "PICTURE_SERVICE",
  useFactory: (repos: any) => new PictureService(repos.pictureRepository),
  inject: ["REPOSITORIES"],
};

const shoppingCartServiceProvider: Provider = {
  provide: "SHOPPINGCART_SERVICE",
  useFactory: (repos: any) =>
    new ShoppingCartService(repos.shoppingCartRepository),
  inject: ["REPOSITORIES"],
};

const shoppingCartDetailServiceProvider: Provider = {
  provide: "SHOPPINGCARTDETAIL_SERVICE",
  useFactory: (repos: any) =>
    new ShoppingCartDetailService(repos.shoppingCartDetailRepository),
  inject: ["REPOSITORIES"],
};

const saleServiceProvider: Provider = {
  provide: "SALE_SERVICE",
  useFactory: (repos: any, dataSource: any) =>
    new SaleService(
      repos.saleRepository,
      repos.saleDetailRepository,
      repos.extraChargeRepository,
      repos.paymentRepository,
      dataSource,
    ),
  inject: ["REPOSITORIES", "DATA_SOURCE"],
};

const saleDetailServiceProvider: Provider = {
  provide: "SALEDETAIL_SERVICE",
  useFactory: (repos: any) => new SaleDetailService(repos.saleDetailRepository),
  inject: ["REPOSITORIES"],
};

const extraChargeServiceProvider: Provider = {
  provide: "EXTRACHARGE_SERVICE",
  useFactory: (repos: any) =>
    new ExtraChargeService(repos.extraChargeRepository),
  inject: ["REPOSITORIES"],
};

const paymentServiceProvider: Provider = {
  provide: "PAYMENT_SERVICE",
  useFactory: (repos: any) => new PaymentService(repos.paymentRepository),
  inject: ["REPOSITORIES"],
};

const dashboardServiceProvider: Provider = {
  provide: "DASHBOARD_SERVICE",
  useFactory: (repos: any) => new DashboardService(repos.dashboardRepository),
  inject: ["REPOSITORIES"],
};

const profileServiceProvider: Provider = {
  provide: "VENDOR_PROFILE_SERVICE",
  useFactory: (repos: any) =>
    new VendorProfileService(repos.vendorProfileRepository),
  inject: ["REPOSITORIES"],
};

const invitationServiceProvider: Provider = {
  provide: "INVITATION_SERVICE",
  useFactory: (repos: any) => new InvitationService(repos.invitationRepository),
  inject: ["REPOSITORIES"],
};

const addressServiceProvider: Provider = {
  provide: "ADDRESS_SERVICE",
  useFactory: (repos: ReturnType<typeof buildRepositories>) =>
    new AddressService(repos.addressRepository),
  inject: ["REPOSITORIES"],
};

const attentionServiceProvider: Provider = {
  provide: "ATTENTION_SERVICE",
  useFactory: (repos: any) => new AttentionService(repos.attentionRepository),
  inject: ["REPOSITORIES"],
};

const taskServiceProvider: Provider = {
  provide: "TASK_SERVICE",
  useFactory: (repos: any) => new TaskService(repos.taskRepository),
  inject: ["REPOSITORIES"],
};

const expenseServiceProvider: Provider = {
  provide: "EXPENSE_SERVICE",
  useFactory: (repos: any) => new ExpenseService(repos.expenseRepository),
  inject: ["REPOSITORIES"],
};

const formDataServiceProvider: Provider = {
  provide: "FORM_DATA_SERVICE",
  useFactory: (repos: any) => new FormDataService(repos.formDataRepository),
  inject: ["REPOSITORIES"],
};

const forwardServiceProvider: Provider = {
  provide: "FORWARD_SERVICE",
  useFactory: (repos: any) => new ForwardService(repos.forwardRepository),
  inject: ["REPOSITORIES"],
};

const taskDigitalContentServiceProvider: Provider = {
  provide: "TASK_DIGITAL_CONTENT_SERVICE",
  useFactory: (repos: any) =>
    new TaskDigitalContentService(repos.taskDigitalContentRepository),
  inject: ["REPOSITORIES"],
};

@Module({
  controllers: [
    PersonController,
    CommunicationChannelController,
    IdentificationController,
    PersonDigitalContentController,
    ContactController,
    WorkExperienceController,
    EconomicActivityController,
    PaymentMethodController,
    OrganizationController,
    ExtraDataController,
    PersonFieldController,
    PersonSkillController,
    CatalogController,
    CampaignController,
    CommercialProductController,
    ContractController,
    CustomerTicketController,
    PosTicketController,
    CollaboratorController,
    PromoController,
    CampaignProductController,
    ProductCustomVariableController,
    CommercialProductPriceController,
    AttentionChargeController,
    ScheduleController,
    PictureController,
    ShoppingCartController,
    ShoppingCartDetailController,
    SaleController,
    SaleDetailController,
    ExtraChargeController,
    PaymentController,
    DashboardController,
    VendorProfileController,
    InvitationController,
    AddressController,
    AttentionController,
    TaskController,
    ExpenseController,
    FormDataController,
    ForwardController,
    TaskDigitalContentController,
    StateTransitionController,
  ],
  providers: [
    dataSourceProvider,
    repositoriesProvider,
    personServiceProvider,
    communicationChannelServiceProvider,
    identificationServiceProvider,
    personDigitalContentServiceProvider,
    contactServiceProvider,
    workExperienceServiceProvider,
    economicActivityServiceProvider,
    paymentMethodServiceProvider,
    organizationServiceProvider,
    extraDataServiceProvider,
    personFieldServiceProvider,
    personSkillServiceProvider,
    catalogServiceProvider,
    campaignServiceProvider,
    commercialProductServiceProvider,
    contractServiceProvider,
    customerTicketServiceProvider,
    posTicketServiceProvider,
    collaboratorServiceProvider,
    promoServiceProvider,
    campaignProductServiceProvider,
    productCustomVariableServiceProvider,
    commercialProductPriceServiceProvider,
    attentionChargeServiceProvider,
    scheduleServiceProvider,
    pictureServiceProvider,
    shoppingCartServiceProvider,
    shoppingCartDetailServiceProvider,
    saleServiceProvider,
    saleDetailServiceProvider,
    extraChargeServiceProvider,
    paymentServiceProvider,
    dashboardServiceProvider,
    attentionServiceProvider,
    taskServiceProvider,
    expenseServiceProvider,
    formDataServiceProvider,
    forwardServiceProvider,
    taskDigitalContentServiceProvider,
    profileServiceProvider,
    invitationServiceProvider,
    addressServiceProvider,
    StateTransitionService,
  ],
})
export class CrmModule {}
