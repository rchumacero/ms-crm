import { DataSource } from 'typeorm';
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
} from '../../../../../domain/repositories/personal_data';
import { GenericRepository } from '../generic.repository';
import { PersonOrm } from '../../entities/personal_data/person.orm-entity';
import { CommunicationChannelOrm } from '../../entities/personal_data/communication-channel.orm-entity';
import { IdentificationOrm } from '../../entities/personal_data/identification.orm-entity';
import { PersonDigitalContentOrm } from '../../entities/personal_data/person-digital-content.orm-entity';
import { ContactOrm } from '../../entities/personal_data/contact.orm-entity';
import { WorkExperienceOrm } from '../../entities/personal_data/work-experience.orm-entity';
import { EconomicActivityOrm } from '../../entities/personal_data/economic-activity.orm-entity';
import { PaymentMethodOrm } from '../../entities/personal_data/payment-method.orm-entity';
import { OrganizationOrm } from '../../entities/personal_data/organization.orm-entity';
import { ExtraDataOrm } from '../../entities/personal_data/extra-data.orm-entity';
import { PersonFieldOrm } from '../../entities/personal_data/person-field.orm-entity';
import { PersonSkillOrm } from '../../entities/personal_data/person-skill.orm-entity';
import { MemberOrm } from '../../entities/personal_data/member.orm-entity';

class CommunicationChannelRepositoryImpl extends GenericRepository<CommunicationChannelOrm> implements CommunicationChannelRepository {
  async findByPersonId(personId: number): Promise<CommunicationChannelOrm[]> {
    return this.repo.find({ where: { personId } as any });
  }
}

class IdentificationRepositoryImpl extends GenericRepository<IdentificationOrm> implements IdentificationRepository {
  async findByPersonId(personId: number): Promise<IdentificationOrm[]> {
    return this.repo.find({ where: { personId } as any });
  }
}

class PersonDigitalContentRepositoryImpl extends GenericRepository<PersonDigitalContentOrm> implements PersonDigitalContentRepository {
  async findByPersonId(personId: number): Promise<PersonDigitalContentOrm[]> {
    return this.repo.find({ where: { personId } as any });
  }
}

class ContactRepositoryImpl extends GenericRepository<ContactOrm> implements ContactRepository {
  async findByPersonId(personId: number): Promise<ContactOrm[]> {
    return this.repo.find({ where: { personId } as any });
  }
}

class WorkExperienceRepositoryImpl extends GenericRepository<WorkExperienceOrm> implements WorkExperienceRepository {
  async findByPersonId(personId: number): Promise<WorkExperienceOrm[]> {
    return this.repo.find({ where: { personId } as any });
  }
}

class EconomicActivityRepositoryImpl extends GenericRepository<EconomicActivityOrm> implements EconomicActivityRepository {
  async findByPersonId(personId: number): Promise<EconomicActivityOrm[]> {
    return this.repo.find({ where: { personId } as any });
  }
}

class PaymentMethodRepositoryImpl extends GenericRepository<PaymentMethodOrm> implements PaymentMethodRepository {
  async findByPersonId(personId: number): Promise<PaymentMethodOrm[]> {
    return this.repo.find({ where: { personId } as any });
  }
}

class OrganizationRepositoryImpl extends GenericRepository<OrganizationOrm> implements OrganizationRepository {
  async findByPersonId(personId: number): Promise<OrganizationOrm[]> {
    return this.repo.find({ where: { personId } as any });
  }

  async findByOrganizationId(organizationId: number): Promise<OrganizationOrm[]> {
    // Buscar organizaciones hijas (donde organizationId apunta al padre)
    return this.repo.find({
      where: { organizationId } as any,
      relations: ['person', 'parent']
    });
  }
}


class MemberRepositoryImpl extends GenericRepository<MemberOrm> implements MemberRepository {
  async findByPersonId(personId: number): Promise<MemberOrm[]> {
    return this.repo.find({ where: { personId } as any });
  }
}

class ExtraDataRepositoryImpl extends GenericRepository<ExtraDataOrm> implements ExtraDataRepository {
  async findByPersonFieldId(personFieldId: number): Promise<ExtraDataOrm[]> {
    return this.repo.find({ where: { personFieldId } as any });
  }
}

class PersonFieldRepositoryImpl extends GenericRepository<PersonFieldOrm> implements PersonFieldRepository {
  async findByPersonId(personId: number): Promise<PersonFieldOrm[]> {
    return this.repo.find({ where: { personId } as any });
  }
}

class PersonSkillRepositoryImpl extends GenericRepository<PersonSkillOrm> implements PersonSkillRepository {
  async findByPersonId(personId: number): Promise<PersonSkillOrm[]> {
    return this.repo.find({ where: { personId } as any });
  }
  async findSkillsByPersonId(personId: number): Promise<PersonSkillOrm[]> {
    return this.repo.find({ where: { personId } as any });
  }
}


class PersonRepositoryImpl extends GenericRepository<PersonOrm> implements PersonRepository {
  async findByCode(code: string): Promise<PersonOrm | null> {
    const found = await this.repo.findOne({ where: { code } as any });
    return found ?? null;
  }
}

export const buildRepositories = (ds: DataSource) => ({
  personRepository: new PersonRepositoryImpl(ds.getRepository(PersonOrm)) as unknown as PersonRepository,
  communicationChannelRepository: new CommunicationChannelRepositoryImpl(ds.getRepository(CommunicationChannelOrm)) as unknown as CommunicationChannelRepository,
  identificationRepository: new IdentificationRepositoryImpl(ds.getRepository(IdentificationOrm)) as unknown as IdentificationRepository,
  personDigitalContentRepository: new PersonDigitalContentRepositoryImpl(ds.getRepository(PersonDigitalContentOrm)) as unknown as PersonDigitalContentRepository,
  contactRepository: new ContactRepositoryImpl(ds.getRepository(ContactOrm)) as unknown as ContactRepository,
  workExperienceRepository: new WorkExperienceRepositoryImpl(ds.getRepository(WorkExperienceOrm)) as unknown as WorkExperienceRepository,
  economicActivityRepository: new EconomicActivityRepositoryImpl(ds.getRepository(EconomicActivityOrm)) as unknown as EconomicActivityRepository,
  paymentMethodRepository: new PaymentMethodRepositoryImpl(ds.getRepository(PaymentMethodOrm)) as unknown as PaymentMethodRepository,
  organizationRepository: new OrganizationRepositoryImpl(ds.getRepository(OrganizationOrm)) as unknown as OrganizationRepository,
  extraDataRepository: new ExtraDataRepositoryImpl(ds.getRepository(ExtraDataOrm)) as unknown as ExtraDataRepository,
  personFieldRepository: new PersonFieldRepositoryImpl(ds.getRepository(PersonFieldOrm)) as unknown as PersonFieldRepository,
  personSkillRepository: new PersonSkillRepositoryImpl(ds.getRepository(PersonSkillOrm)) as unknown as PersonSkillRepository,
  memberRepository: new MemberRepositoryImpl(ds.getRepository(MemberOrm)) as unknown as MemberRepository,
});








