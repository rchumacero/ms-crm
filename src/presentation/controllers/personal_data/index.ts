import {
  Controller,
  Get,
  Inject,
  Param,
  Query,
  Post,
  Body,
  ParseUUIDPipe,
  Headers,
} from "@nestjs/common";
import { isUUID } from "class-validator";
import { Public } from "../../../infrastructure/decorators/public.decorator";
import { CrudController } from "../crud.controller";
import {
  CrudService,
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
  PersonService,
  VendorProfileService,
  InvitationService,
  AddressService,
} from "../../../app/services/personal_data";
import { PaginationDto } from "../../dtos/personal_data/pagination.dto";
import { CatalogSearchDto } from "../../dtos/personal_data/catalog-search.dto";

@Controller("persons")
export class PersonController extends CrudController<any> {
  constructor(
    @Inject("PERSON_SERVICE") service: CrudService<any>,
    @Inject("COMMUNICATION_CHANNEL_SERVICE")
    private readonly communicationChannelService: CommunicationChannelService,
    @Inject("IDENTIFICATION_SERVICE")
    private readonly identificationService: IdentificationService,
    @Inject("PERSON_DIGITAL_CONTENT_SERVICE")
    private readonly personDigitalContentService: PersonDigitalContentService,
    @Inject("CONTACT_SERVICE") private readonly contactService: ContactService,
    @Inject("WORK_EXPERIENCE_SERVICE")
    private readonly workExperienceService: WorkExperienceService,
    @Inject("ECONOMIC_ACTIVITY_SERVICE")
    private readonly economicActivityService: EconomicActivityService,
    @Inject("PAYMENT_METHOD_SERVICE")
    private readonly paymentMethodService: PaymentMethodService,
    @Inject("ORGANIZATION_SERVICE")
    private readonly organizationService: OrganizationService,
    @Inject("PERSON_SKILL_SERVICE")
    private readonly personSkillService: PersonSkillService,
    @Inject("INVITATION_SERVICE")
    private readonly invitationService: InvitationService,
    @Inject("ADDRESS_SERVICE") private readonly addressService: AddressService,
  ) {
    super(service);
  }

  @Post()
  create(
    @Body() dto: any,
    @Query("invitationId") queryInvitationId?: string,
    @Headers("x-user-id") userId?: string,
    @Headers("x-vendor-id") vendorId?: string,
    @Headers("x-invitation-id") invitationId?: string,
  ) {
    const finalInvitationId =
      invitationId ||
      queryInvitationId ||
      dto.invitationId ||
      dto.invitation_id;
    console.log("ESTE ES controller - body:", JSON.stringify(dto));
    console.log("ESTE ES controller - headers:", {
      userId,
      vendorId,
      invitationId,
    });
    console.log("ESTE ES controller - query:", { queryInvitationId });
    console.log("ESTE ES controller - finalInvitationId:", finalInvitationId);

    if (finalInvitationId) {
      return (this.service as PersonService).createByInvitation(
        finalInvitationId,
        dto,
        userId,
      );
    }
    return (this.service as PersonService).create(dto, userId, vendorId);
  }

  @Public()
  @Post("invitation/:invitationId")
  createByInvitation(
    @Param("invitationId") invitationId: string,
    @Body() dto: any,
    @Headers("x-user-id") userId?: string,
  ) {
    console.log("ESTE ES controller invitationId:", invitationId);
    console.log("ESTE ES controller body:", JSON.stringify(dto));
    return (this.service as PersonService).createByInvitation(
      invitationId,
      dto,
      userId,
    );
  }

  @Get(":id/communication-channels")
  async findCommunicationChannelsByPersonId(@Param("id") id: string) {
    const personId = await this.resolvePersonId(id);
    return personId
      ? this.communicationChannelService.findByPersonId(personId)
      : [];
  }

  @Get("by-code/:code")
  findByCode(@Param("code") code: string) {
    return (this.service as PersonService).findByCode(code);
  }

  @Get("by-vendor-id/:vendorId")
  findByVendorId(@Param("vendorId") vendorId: string) {
    return (this.service as PersonService).findByVendorId(vendorId);
  }

  @Get("by-creator/:creator")
  findByCreator(
    @Param("creator") creator: string,
    @Query() pagination: PaginationDto,
  ) {
    return (this.service as PersonService).findByCreator(
      creator,
      pagination.page,
      pagination.size,
    );
  }

  @Get(":id/identifications")
  async findIdentificationsByPersonId(@Param("id") id: string) {
    const personId = await this.resolvePersonId(id);
    return personId ? this.identificationService.findByPersonId(personId) : [];
  }

  @Get(":id/digital-contents")
  async findDigitalContentsByPersonId(@Param("id") id: string) {
    const personId = await this.resolvePersonId(id);
    return personId
      ? this.personDigitalContentService.findByPersonId(personId)
      : [];
  }

  @Get(":id/contacts")
  async findContactsByPersonId(
    @Param("id") id: string,
    @Query("type") type?: string,
  ) {
    const personId = await this.resolvePersonId(id);
    return personId ? this.contactService.findByPersonId(personId, type) : [];
  }

  @Get(":id/contacts-as-comp")
  async findContactsByPersonCompId(
    @Param("id") id: string,
    @Query("type") type?: string,
  ) {
    const personId = await this.resolvePersonId(id);
    return personId
      ? this.contactService.findByPersonCompId(personId, type)
      : [];
  }

  @Get(":id/work-experiences")
  async findWorkExperiencesByPersonId(@Param("id") id: string) {
    const personId = await this.resolvePersonId(id);
    return personId ? this.workExperienceService.findByPersonId(personId) : [];
  }

  @Get(":id/economic-activities")
  async findEconomicActivitiesByPersonId(@Param("id") id: string) {
    const personId = await this.resolvePersonId(id);
    return personId
      ? this.economicActivityService.findByPersonId(personId)
      : [];
  }

  @Get(":id/payment-methods")
  async findPaymentMethodsByPersonId(@Param("id") id: string) {
    const personId = await this.resolvePersonId(id);
    return personId ? this.paymentMethodService.findByPersonId(personId) : [];
  }

  @Get(":id/organizations")
  async findOrganizationsByPersonId(@Param("id") id: string) {
    const personId = await this.resolvePersonId(id);
    return personId ? this.organizationService.findByPersonId(personId) : [];
  }

  @Get(":id/skills")
  async findSkillsByPersonId(@Param("id") id: string) {
    const personId = await this.resolvePersonId(id);
    return personId ? this.personSkillService.findByPersonId(personId) : [];
  }

  @Get(":id/invitations")
  async findInvitationsByPersonId(@Param("id") id: string) {
    const personId = await this.resolvePersonId(id);
    return personId ? this.invitationService.findByPersonId(personId) : [];
  }

  @Get(":id/addresses")
  async findAddressesByPersonId(@Param("id") id: string) {
    const personId = await this.resolvePersonId(id);
    return personId ? this.addressService.findByPersonId(personId) : [];
  }

  private async resolvePersonId(idOrCode: string): Promise<string | null> {
    if (isUUID(idOrCode)) {
      return idOrCode;
    }
    const person = await (this.service as PersonService).findByCode(idOrCode);
    return person ? person.id : null;
  }
}

@Controller("communication-channels")
export class CommunicationChannelController extends CrudController<any> {
  constructor(
    @Inject("COMMUNICATION_CHANNEL_SERVICE")
    service: CommunicationChannelService,
  ) {
    super(service);
  }
}

@Controller("identifications")
export class IdentificationController extends CrudController<any> {
  constructor(
    @Inject("IDENTIFICATION_SERVICE") service: IdentificationService,
  ) {
    super(service);
  }
}

@Controller("person-digital-contents")
export class PersonDigitalContentController extends CrudController<any> {
  constructor(
    @Inject("PERSON_DIGITAL_CONTENT_SERVICE")
    service: PersonDigitalContentService,
  ) {
    super(service);
  }
}

@Controller("contacts")
export class ContactController extends CrudController<any> {
  constructor(@Inject("CONTACT_SERVICE") service: ContactService) {
    super(service);
  }
}

@Controller("work-experiences")
export class WorkExperienceController extends CrudController<any> {
  constructor(
    @Inject("WORK_EXPERIENCE_SERVICE") service: WorkExperienceService,
  ) {
    super(service);
  }
}

@Controller("economic-activities")
export class EconomicActivityController extends CrudController<any> {
  constructor(
    @Inject("ECONOMIC_ACTIVITY_SERVICE") service: EconomicActivityService,
  ) {
    super(service);
  }
}

@Controller("payment-methods")
export class PaymentMethodController extends CrudController<any> {
  constructor(@Inject("PAYMENT_METHOD_SERVICE") service: PaymentMethodService) {
    super(service);
  }
}

@Controller("organizations")
export class OrganizationController extends CrudController<any> {
  constructor(@Inject("ORGANIZATION_SERVICE") service: OrganizationService) {
    super(service);
  }

  @Post()
  async create(@Body() dto: any, @Headers("x-user-id") userId?: string) {
    if (dto.organizationId === "") {
      dto.organizationId = null;
    }
    return super.create(dto, userId);
  }

  @Get(":id/children")
  findChildrenByOrganizationId(@Param("id") id: string) {
    return (this.service as OrganizationService).findByOrganizationId(id);
  }
}

@Controller("extra-data")
export class ExtraDataController extends CrudController<any> {
  constructor(@Inject("EXTRA_DATA_SERVICE") service: ExtraDataService) {
    super(service);
  }
}

@Controller("person-fields")
export class PersonFieldController extends CrudController<any> {
  constructor(@Inject("PERSON_FIELD_SERVICE") service: PersonFieldService) {
    super(service);
  }
}

@Controller("person-skills")
export class PersonSkillController extends CrudController<any> {
  constructor(@Inject("PERSON_SKILL_SERVICE") service: PersonSkillService) {
    super(service);
  }
}

@Controller("catalogs")
export class CatalogController {
  constructor(
    @Inject("CATALOG_SERVICE") private readonly catalogService: CatalogService,
  ) {}

  @Post("search")
  search(@Body() searchDto: CatalogSearchDto) {
    return this.catalogService.searchByVendorId(searchDto.vendorId);
  }
}

@Controller("vendor-profiles")
export class VendorProfileController extends CrudController<any> {
  constructor(@Inject("VENDOR_PROFILE_SERVICE") service: VendorProfileService) {
    super(service);
  }

  @Get("person/:personId")
  findByPersonId(@Param("personId") personId: string) {
    return (this.service as VendorProfileService).findByPersonId(personId);
  }

  @Get("vendor/:vendorId")
  findByVendorId(@Param("vendorId") vendorId: string) {
    return (this.service as VendorProfileService).findByVendorId(vendorId);
  }
}

@Controller("invitations")
export class InvitationController extends CrudController<any> {
  constructor(@Inject("INVITATION_SERVICE") service: InvitationService) {
    super(service);
  }

  @Get("person/:personId")
  findByPersonId(@Param("personId") personId: string) {
    return (this.service as InvitationService).findByPersonId(personId);
  }

  @Get("vendor/:vendorId")
  findByVendorId(@Param("vendorId") vendorId: string) {
    return (this.service as InvitationService).findByVendorId(vendorId);
  }
}

@Controller("addresses")
export class AddressController extends CrudController<any> {
  constructor(@Inject("ADDRESS_SERVICE") service: AddressService) {
    super(service);
  }
}
