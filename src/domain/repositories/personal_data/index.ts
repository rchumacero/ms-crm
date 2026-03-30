import { Person } from '../../entities/personal_data/person.entity';
import { CommunicationChannel } from '../../entities/personal_data/communication-channel.entity';
import { Identification } from '../../entities/personal_data/identification.entity';
import { PersonDigitalContent } from '../../entities/personal_data/person-digital-content.entity';
import { Contact } from '../../entities/personal_data/contact.entity';
import { WorkExperience } from '../../entities/personal_data/work-experience.entity';
import { EconomicActivity } from '../../entities/personal_data/economic-activity.entity';
import { PaymentMethod } from '../../entities/personal_data/payment-method.entity';
import { Organization } from '../../entities/personal_data/organization.entity';
import { Member } from '../../entities/personal_data/member.entity';
import { ExtraData } from '../../entities/personal_data/extra-data.entity';
import { PersonField } from '../../entities/personal_data/person-field.entity';
import { PersonSkill } from '../../entities/personal_data/person-skill.entity';

export interface CrudRepository<T> {
  findAll(): Promise<T[]>;
  findById(id: number): Promise<T | null>;
  create(entity: T): Promise<T>;
  update(id: number, entity: Partial<T>): Promise<T>;
  delete(id: number): Promise<void>;
}

export interface PersonRepository extends CrudRepository<Person> {
  findByCode(code: string): Promise<Person | null>;
}

// Custom repository interfaces with additional methods
export interface CommunicationChannelRepository extends CrudRepository<CommunicationChannel> {
  findByPersonId(personId: number): Promise<CommunicationChannel[]>;
}

export interface IdentificationRepository extends CrudRepository<Identification> {
  findByPersonId(personId: number): Promise<Identification[]>;
}

export interface PersonDigitalContentRepository extends CrudRepository<PersonDigitalContent> {
  findByPersonId(personId: number): Promise<PersonDigitalContent[]>;
}

export interface ContactRepository extends CrudRepository<Contact> {
  findByPersonId(personId: number): Promise<Contact[]>;
}

export interface WorkExperienceRepository extends CrudRepository<WorkExperience> {
  findByPersonId(personId: number): Promise<WorkExperience[]>;
}

export interface EconomicActivityRepository extends CrudRepository<EconomicActivity> {
  findByPersonId(personId: number): Promise<EconomicActivity[]>;
}

export interface PaymentMethodRepository extends CrudRepository<PaymentMethod> {
  findByPersonId(personId: number): Promise<PaymentMethod[]>;
}

export interface OrganizationRepository extends CrudRepository<Organization> {
  findByPersonId(personId: number): Promise<Organization[]>;
  findByOrganizationId(organizationId: number): Promise<Organization[]>;
}

export interface MemberRepository extends CrudRepository<Member> {
  findByPersonId(personId: number): Promise<Member[]>;
}

export interface ExtraDataRepository extends CrudRepository<ExtraData> {
  findByPersonFieldId(personFieldId: number): Promise<ExtraData[]>;
}

export interface PersonFieldRepository extends CrudRepository<PersonField> {
  findByPersonId(personId: number): Promise<PersonField[]>;
}

export interface PersonSkillRepository extends CrudRepository<PersonSkill> {
  findByPersonId(personId: number): Promise<PersonSkill[]>;
  findSkillsByPersonId(personId: number): Promise<PersonSkill[]>;
}

