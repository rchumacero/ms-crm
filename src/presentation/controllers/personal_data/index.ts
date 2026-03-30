import { Controller, Get, Inject, Param, Query, Post, Body } from '@nestjs/common';
import { CrudController } from '../crud.controller';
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
  MemberService,
  CatalogService,
} from '../../../app/services/personal_data';
import { CatalogSearchDto } from '../../dtos/personal_data/catalog-search.dto';

@Controller('persons')
export class PersonController extends CrudController<any> {
  constructor(
    @Inject('PERSON_SERVICE') service: CrudService<any>,
    @Inject('COMMUNICATION_CHANNEL_SERVICE') private readonly communicationChannelService: CommunicationChannelService,
    @Inject('IDENTIFICATION_SERVICE') private readonly identificationService: IdentificationService,
    @Inject('PERSON_DIGITAL_CONTENT_SERVICE') private readonly personDigitalContentService: PersonDigitalContentService,
    @Inject('CONTACT_SERVICE') private readonly contactService: ContactService,
    @Inject('WORK_EXPERIENCE_SERVICE') private readonly workExperienceService: WorkExperienceService,
    @Inject('ECONOMIC_ACTIVITY_SERVICE') private readonly economicActivityService: EconomicActivityService,
    @Inject('PAYMENT_METHOD_SERVICE') private readonly paymentMethodService: PaymentMethodService,
    @Inject('ORGANIZATION_SERVICE') private readonly organizationService: OrganizationService,
  ) {
    super(service);
  }

  @Get(':id/communication-channels')
  findCommunicationChannelsByPersonId(@Param('id') id: string) {
    return this.communicationChannelService.findByPersonId(Number(id));
  }

  @Get(':id/identifications')
  findIdentificationsByPersonId(@Param('id') id: string) {
    return this.identificationService.findByPersonId(Number(id));
  }

  @Get(':id/digital-contents')
  findDigitalContentsByPersonId(@Param('id') id: string) {
    return this.personDigitalContentService.findByPersonId(Number(id));
  }

  @Get(':id/contacts')
  findContactsByPersonId(@Param('id') id: string) {
    return this.contactService.findByPersonId(Number(id));
  }

  @Get(':id/work-experiences')
  findWorkExperiencesByPersonId(@Param('id') id: string) {
    return this.workExperienceService.findByPersonId(Number(id));
  }

  @Get(':id/economic-activities')
  findEconomicActivitiesByPersonId(@Param('id') id: string) {
    return this.economicActivityService.findByPersonId(Number(id));
  }

  @Get(':id/payment-methods')
  findPaymentMethodsByPersonId(@Param('id') id: string) {
    return this.paymentMethodService.findByPersonId(Number(id));
  }

  @Get(':id/organizations')
  findOrganizationsByPersonId(@Param('id') id: string) {
    return this.organizationService.findByPersonId(Number(id));
  }

}

@Controller('communication-channels')
export class CommunicationChannelController extends CrudController<any> {
  constructor(@Inject('COMMUNICATION_CHANNEL_SERVICE') service: CommunicationChannelService) {
    super(service);
  }
}

@Controller('identifications')
export class IdentificationController extends CrudController<any> {
  constructor(@Inject('IDENTIFICATION_SERVICE') service: IdentificationService) {
    super(service);
  }
}

@Controller('person-digital-contents')
export class PersonDigitalContentController extends CrudController<any> {
  constructor(@Inject('PERSON_DIGITAL_CONTENT_SERVICE') service: PersonDigitalContentService) {
    super(service);
  }
}

@Controller('contacts')
export class ContactController extends CrudController<any> {
  constructor(@Inject('CONTACT_SERVICE') service: ContactService) {
    super(service);
  }
}

@Controller('work-experiences')
export class WorkExperienceController extends CrudController<any> {
  constructor(@Inject('WORK_EXPERIENCE_SERVICE') service: WorkExperienceService) {
    super(service);
  }
}

@Controller('economic-activities')
export class EconomicActivityController extends CrudController<any> {
  constructor(@Inject('ECONOMIC_ACTIVITY_SERVICE') service: EconomicActivityService) {
    super(service);
  }
}

@Controller('payment-methods')
export class PaymentMethodController extends CrudController<any> {
  constructor(@Inject('PAYMENT_METHOD_SERVICE') service: PaymentMethodService) {
    super(service);
  }
}

@Controller('organizations')
export class OrganizationController extends CrudController<any> {
  constructor(
    @Inject('ORGANIZATION_SERVICE') service: OrganizationService,
  ) {
    super(service);
  }

  @Get(':id/children')
  findChildrenByOrganizationId(@Param('id') id: string) {
    return (this.service as OrganizationService).findByOrganizationId(Number(id));
  }
}

@Controller('members')
export class MemberController extends CrudController<any> {
  constructor(
    @Inject('MEMBER_SERVICE') service: MemberService,
  ) {
    super(service);
  }
}


@Controller('extra-data')
export class ExtraDataController extends CrudController<any> {
  constructor(@Inject('EXTRA_DATA_SERVICE') service: ExtraDataService) {
    super(service);
  }
}

@Controller('person-fields')
export class PersonFieldController extends CrudController<any> {
  constructor(@Inject('PERSON_FIELD_SERVICE') service: PersonFieldService) {
    super(service);
  }
}

@Controller('person-skills')
export class PersonSkillController extends CrudController<any> {
  constructor(@Inject('PERSON_SKILL_SERVICE') service: PersonSkillService) {
    super(service);
  }

  @Get(':id/person')
  findSkillsByPersonId(@Param('id') id: string) {
    return (this.service as PersonSkillService).findByPersonId(Number(id));
  }
}


@Controller('catalogs')
export class CatalogController {
  constructor(
    @Inject('CATALOG_SERVICE') private readonly catalogService: CatalogService,
  ) { }

  @Post('search')
  search(@Body() searchDto: CatalogSearchDto) {
    return this.catalogService.searchByVendorCode(searchDto.vendorCode);
  }
}



