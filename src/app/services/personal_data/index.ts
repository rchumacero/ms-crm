import { CrudService } from '../crud.service';
import {
  CommunicationChannelRepository,
  ContactRepository,
  EconomicActivityRepository,
  IdentificationRepository,
  ExtraDataRepository,
  PersonFieldRepository,
  PersonSkillRepository,
  MemberRepository,
  OrganizationRepository,
  PaymentMethodRepository,
  PersonDigitalContentRepository,
  PersonRepository,
  WorkExperienceRepository,
} from '../../../domain/repositories/personal_data';
import { CommunicationChannel } from '../../../domain/entities/personal_data/communication-channel.entity';
import { Identification } from '../../../domain/entities/personal_data/identification.entity';
import { PersonDigitalContent } from '../../../domain/entities/personal_data/person-digital-content.entity';
import { Contact } from '../../../domain/entities/personal_data/contact.entity';
import { WorkExperience } from '../../../domain/entities/personal_data/work-experience.entity';
import { EconomicActivity } from '../../../domain/entities/personal_data/economic-activity.entity';
import { PaymentMethod } from '../../../domain/entities/personal_data/payment-method.entity';
import { Organization } from '../../../domain/entities/personal_data/organization.entity';
import { Member } from '../../../domain/entities/personal_data/member.entity';
import { ExtraData } from '../../../domain/entities/personal_data/extra-data.entity';
import { PersonField } from '../../../domain/entities/personal_data/person-field.entity';
import { PersonSkill } from '../../../domain/entities/personal_data/person-skill.entity';
import { Person } from '../../../domain/entities/personal_data/person.entity';

class PersonService extends CrudService<Person> {
  constructor(private readonly personRepository: PersonRepository) {
    super(personRepository);
  }

  async findAll() {
    const persons = await this.personRepository.findAll();
    return persons.map((person) => {
      const parts = [
        person.surname1,
        person.surname2,
        person.name1,
        person.name2,
      ].filter((part) => part != null && part.trim() !== '');

      return {
        ...person,
        completeName: parts.join(' ').trim() || null,
      };
    });
  }
}

class CommunicationChannelService extends CrudService<CommunicationChannel> {
  constructor(private readonly communicationChannelRepository: CommunicationChannelRepository) {
    super(communicationChannelRepository);
  }

  findByPersonId(personId: number) {
    return this.communicationChannelRepository.findByPersonId(personId);
  }
}

class IdentificationService extends CrudService<Identification> {
  constructor(private readonly identificationRepository: IdentificationRepository) {
    super(identificationRepository);
  }

  findByPersonId(personId: number) {
    return this.identificationRepository.findByPersonId(personId);
  }
}

class PersonDigitalContentService extends CrudService<PersonDigitalContent> {
  constructor(private readonly personDigitalContentRepository: PersonDigitalContentRepository) {
    super(personDigitalContentRepository);
  }

  findByPersonId(personId: number) {
    return this.personDigitalContentRepository.findByPersonId(personId);
  }
}

class ContactService extends CrudService<Contact> {
  constructor(private readonly contactRepository: ContactRepository) {
    super(contactRepository);
  }

  findByPersonId(personId: number) {
    return this.contactRepository.findByPersonId(personId);
  }
}

class WorkExperienceService extends CrudService<WorkExperience> {
  constructor(private readonly workExperienceRepository: WorkExperienceRepository) {
    super(workExperienceRepository);
  }

  findByPersonId(personId: number) {
    return this.workExperienceRepository.findByPersonId(personId);
  }
}

class EconomicActivityService extends CrudService<EconomicActivity> {
  constructor(private readonly economicActivityRepository: EconomicActivityRepository) {
    super(economicActivityRepository);
  }

  findByPersonId(personId: number) {
    return this.economicActivityRepository.findByPersonId(personId);
  }
}

class PaymentMethodService extends CrudService<PaymentMethod> {
  constructor(private readonly paymentMethodRepository: PaymentMethodRepository) {
    super(paymentMethodRepository);
  }

  findByPersonId(personId: number) {
    return this.paymentMethodRepository.findByPersonId(personId);
  }
}

class OrganizationService extends CrudService<Organization> {
  constructor(private readonly organizationRepository: OrganizationRepository) {
    super(organizationRepository);
  }

  findByPersonId(personId: number) {
    return this.organizationRepository.findByPersonId(personId);
  }

  findByOrganizationId(organizationId: number) {
    return this.organizationRepository.findByOrganizationId(organizationId);
  }
}

class MemberService extends CrudService<Member> {
  constructor(private readonly memberRepository: MemberRepository) {
    super(memberRepository);
  }

  findByPersonId(personId: number) {
    return this.memberRepository.findByPersonId(personId);
  }
}

class ExtraDataService extends CrudService<ExtraData> {
  constructor(private readonly extraDataRepository: ExtraDataRepository) {
    super(extraDataRepository);
  }

  findByPersonFieldId(personFieldId: number) {
    return this.extraDataRepository.findByPersonFieldId(personFieldId);
  }
}

class PersonFieldService extends CrudService<PersonField> {
  constructor(private readonly personFieldRepository: PersonFieldRepository) {
    super(personFieldRepository);
  }

  findByPersonId(personId: number) {
    return this.personFieldRepository.findByPersonId(personId);
  }
}

class PersonSkillService extends CrudService<PersonSkill> {
  constructor(private readonly personSkillRepository: PersonSkillRepository) {
    super(personSkillRepository);
  }

  findByPersonId(personId: number) {
    return this.personSkillRepository.findByPersonId(personId);
  }

  findSkillsByPersonId(personId: number) {
    return this.personSkillRepository.findSkillsByPersonId(personId);
  }

}

class CatalogService {
  constructor(
    private readonly personRepository: PersonRepository,
    private readonly productServiceRepository: any,
  ) { }

  async searchByVendorCode(vendorCode: string) {
    // Buscar la persona por su código (vendorCode)
    const person = await this.personRepository.findByCode(vendorCode);

    if (!person) {
      return [];
    }

    // Buscar productos/servicios asociados a esta persona
    const productServices = await this.productServiceRepository.findByPersonId(person.id);

    return productServices;
  }
}

export { CrudService } from '../crud.service';
export { PersonService };
export { CommunicationChannelService };
export { IdentificationService };
export { PersonDigitalContentService };
export { ContactService };
export { WorkExperienceService };
export { EconomicActivityService };
export { PaymentMethodService };
export { OrganizationService };
export { ExtraDataService };
export { PersonFieldService };
export { PersonSkillService };
export { MemberService };
export { CatalogService };








