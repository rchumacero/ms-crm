import { Person } from "../../entities/personal_data/person.entity";
import { CommunicationChannel } from "../../entities/personal_data/communication-channel.entity";
import { Identification } from "../../entities/personal_data/identification.entity";
import { PersonDigitalContent } from "../../entities/personal_data/person-digital-content.entity";
import { Contact } from "../../entities/personal_data/contact.entity";
import { WorkExperience } from "../../entities/personal_data/work-experience.entity";
import { EconomicActivity } from "../../entities/personal_data/economic-activity.entity";
import { PaymentMethod } from "../../entities/personal_data/payment-method.entity";
import { Organization } from "../../entities/personal_data/organization.entity";
import { ExtraData } from "../../entities/personal_data/extra-data.entity";
import { PersonField } from "../../entities/personal_data/person-field.entity";
import { PersonSkill } from "../../entities/personal_data/person-skill.entity";
import { VendorProfile } from "../../entities/personal_data/vendor-profile.entity";
import { Invitation } from "../../entities/personal_data/invitation.entity";
import { Address } from "../../entities/personal_data/address.entity";

export interface CrudRepository<T> {
  findAll(options?: {
    page?: number;
    size?: number;
    filter?: string;
  }): Promise<T[] | { data: T[]; total: number }>;
  findById(id: string): Promise<T | null>;
  create(entity: T, userId?: string): Promise<T>;
  update(id: string, entity: Partial<T>, userId?: string): Promise<T>;
  delete(id: string, userId?: string): Promise<void>;
}

export interface PersonRepository extends CrudRepository<Person> {
  findByCode(code: string): Promise<Person | null>;
  findPaginated(
    page?: number,
    size?: number,
    filter?: string,
  ): Promise<{ data: Person[]; total: number }>;
  findByCreator(
    creator: string,
    page?: number,
    size?: number,
  ): Promise<{ data: Person[]; total: number }>;
  findByVendorId(vendorId: string): Promise<Person[]>;
}

// Custom repository interfaces with additional methods
export interface CommunicationChannelRepository
  extends CrudRepository<CommunicationChannel> {
  findByPersonId(personId: string): Promise<CommunicationChannel[]>;
}

export interface IdentificationRepository
  extends CrudRepository<Identification> {
  findByPersonId(personId: string): Promise<Identification[]>;
}

export interface PersonDigitalContentRepository
  extends CrudRepository<PersonDigitalContent> {
  findByPersonId(personId: string): Promise<PersonDigitalContent[]>;
}

export interface ContactRepository extends CrudRepository<Contact> {
  findByPersonId(personId: string, type?: string): Promise<Contact[]>;
  findByPersonCompId(personCompId: string, type?: string): Promise<Contact[]>;
}

export interface WorkExperienceRepository
  extends CrudRepository<WorkExperience> {
  findByPersonId(personId: string): Promise<WorkExperience[]>;
}

export interface EconomicActivityRepository
  extends CrudRepository<EconomicActivity> {
  findByPersonId(personId: string): Promise<EconomicActivity[]>;
}

export interface PaymentMethodRepository extends CrudRepository<PaymentMethod> {
  findByPersonId(personId: string): Promise<PaymentMethod[]>;
}

export interface OrganizationRepository extends CrudRepository<Organization> {
  findByPersonId(personId: string): Promise<Organization[]>;
  findByOrganizationId(organizationId: string): Promise<Organization[]>;
}

export interface ExtraDataRepository extends CrudRepository<ExtraData> {
  findByPersonFieldId(personFieldId: string): Promise<ExtraData[]>;
}

export interface PersonFieldRepository extends CrudRepository<PersonField> {
  findByPersonId(personId: string): Promise<PersonField[]>;
}

export interface PersonSkillRepository extends CrudRepository<PersonSkill> {
  findByPersonId(personId: string): Promise<PersonSkill[]>;
}

export interface VendorProfileRepository extends CrudRepository<VendorProfile> {
  findByPersonId(personId: string): Promise<VendorProfile[]>;
  findByVendorId(vendorId: string): Promise<VendorProfile[]>;
}

export interface InvitationRepository extends CrudRepository<Invitation> {
  findByPersonId(personId: string): Promise<Invitation[]>;
  findByVendorId(vendorId: string): Promise<Invitation[]>;
}

export interface AddressRepository extends CrudRepository<Address> {
  findByPersonId(personId: string): Promise<Address[]>;
}
