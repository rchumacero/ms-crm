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
  VendorProfileRepository,
  InvitationRepository,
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
import { VendorProfile } from '../../../domain/entities/personal_data/vendor-profile.entity';
import { Invitation } from '../../../domain/entities/personal_data/invitation.entity';

function normalizeProfiles(profiles: unknown): string[] {
  if (Array.isArray(profiles)) {
    return profiles.map(String).map((p) => p.trim()).filter(Boolean);
  }
  if (typeof profiles === 'string' && profiles.trim() !== '') {
    return profiles.split(',').map((p) => p.trim()).filter(Boolean);
  }
  return [];
}

function toDateOnly(value: unknown): string | null {
  if (value == null || value === '') return null;
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  const raw = String(value);
  const match = raw.match(/^(\d{4}-\d{2}-\d{2})/);
  return match ? match[1] : null;
}

function normalizeInvitationProfiles(payload: Invitation): Invitation {
  return {
    ...payload,
    profiles: normalizeProfiles(payload.profiles),
  };
}

const mapPersonResponse = (person: any) => {
  if (!person) return null;
  const parts = [
    person.surname1,
    person.surname2,
    person.name1,
    person.name2,
  ].filter((part) => part != null && part.trim() !== '');

  const digitalContentCode = person.digitalContents && person.digitalContents.length > 0
    ? person.digitalContents[0].digitalContentCode
    : null;

  const { digitalContents, ...rest } = person;
  return {
    ...rest,
    completeName: parts.join(' ').trim() || null,
    digitalContentCode,
  };
};

class PersonService extends CrudService<Person> {
  constructor(
    private readonly personRepository: PersonRepository,
    private readonly invitationRepository: InvitationRepository,
  ) {
    super(personRepository);
  }

  async findAll(options?: { page?: number; size?: number; filter?: string }) {
    const persons = await this.personRepository.findAll(options);
    
    if (Array.isArray(persons)) {
      return persons.map(mapPersonResponse);
    } else {
      return {
        ...persons,
        data: persons.data.map(mapPersonResponse)
      };
    }
  }

  findByCode(code: string) {
    return this.personRepository.findByCode(code);
  }

  async findByVendorId(vendorId: string) {
    const persons = await this.personRepository.findByVendorId(vendorId);
    return persons.map((person: any) => mapPersonResponse(person));
  }

  async findPaginated(page?: number, size?: number, filter?: string) {
    const response = await this.personRepository.findPaginated(page, size, filter);
    return {
      ...response,
      data: response.data.map((person: any) => mapPersonResponse(person))
    };
  }

  async findByCreator(creator: string, page?: number, size?: number) {
    const response = await this.personRepository.findByCreator(creator, page, size);
    return {
      ...response,
      data: response.data.map((person: any) => mapPersonResponse(person))
    };
  }

  async create(payload: Person, userId?: string, vendorId?: string): Promise<Person> {
    const finalVendorId = vendorId || payload.vendorId || (payload as any).vendor_id;
    console.log('ESTE ES create - payload:', JSON.stringify(payload));
    console.log('ESTE ES create - vendorId arg:', vendorId);
    console.log('ESTE ES create - finalVendorId:', finalVendorId);

    if (!finalVendorId && (payload as any).invitationId) {
      return this.createByInvitation((payload as any).invitationId, payload, userId);
    }

    if (finalVendorId && finalVendorId.toString().trim() !== '') {
      return this.personRepository.create({ ...payload, vendorId: finalVendorId }, userId);
    }

    const created = await this.personRepository.create(
      { ...payload, vendorId: null },
      userId,
    );

    const updated = await this.personRepository.update(
      created.id,
      { vendorId: created.id } as Partial<Person>,
      userId,
    );

    return updated;
  }


  async createByInvitation(invitationId: string, payload: Person, userId?: string): Promise<Person> {
    const invitation = await this.invitationRepository.findById(invitationId);
    console.log('ESTE ES invitationId:', invitationId);
    console.log('ESTE ES invitation data:', JSON.stringify(invitation));
    if (!invitation) {
      throw new Error(`Invitation with ID ${invitationId} not found`);
    }

    const invPersonId = invitation.personId || (invitation as any).person_id;

    if (!invPersonId) {
      throw new Error('Invitation data is invalid: missing personId');
    }

    const person = await this.create(payload, userId, invPersonId);

    // Prefer the authenticated user's code (preferred_username), not invitation email.
    const userCode = (payload as any).code || (payload as any).userCode || invitation.to;
    const profiles = normalizeProfiles(invitation.profiles);
    const validFrom = toDateOnly(invitation.fromDate);
    const validTo = toDateOnly(invitation.toDate);

    if (!userCode) {
      console.error('Skipping access profile creation: missing userCode');
      return person;
    }

    if (profiles.length === 0) {
      console.warn('Skipping access profile creation: invitation has no profiles');
      return person;
    }

    if (!validFrom) {
      console.error('Skipping access profile creation: missing validFrom');
      return person;
    }

    // Call external service to create user profiles via Gateway
    const gatewayUrl = process.env.GATEWAY_URL || 'http://localhost:8787';
    const profileUrl = `${gatewayUrl}/access/api/v1/user-profiles/create-by-array`;

    try {
      console.log('Calling access service via Gateway:', profileUrl, { userCode, profiles });
      const response = await fetch(profileUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userCode,
          profiles,
          validFrom,
          validTo,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`Error calling access service: ${response.status} ${errorText}`);
      } else {
        console.log('User profiles created successfully via Gateway');
      }
    } catch (error) {
      console.error('Failed to call access service via Gateway:', error);
    }

    return person;
  }
}

class CommunicationChannelService extends CrudService<CommunicationChannel> {
  constructor(private readonly communicationChannelRepository: CommunicationChannelRepository) {
    super(communicationChannelRepository);
  }

  findByPersonId(personId: string) {
    return this.communicationChannelRepository.findByPersonId(personId);
  }
}

class IdentificationService extends CrudService<Identification> {
  constructor(private readonly identificationRepository: IdentificationRepository) {
    super(identificationRepository);
  }

  findByPersonId(personId: string) {
    return this.identificationRepository.findByPersonId(personId);
  }
}

class PersonDigitalContentService extends CrudService<PersonDigitalContent> {
  constructor(private readonly personDigitalContentRepository: PersonDigitalContentRepository) {
    super(personDigitalContentRepository);
  }

  findByPersonId(personId: string) {
    return this.personDigitalContentRepository.findByPersonId(personId);
  }
}

class ContactService extends CrudService<Contact> {
  constructor(private readonly contactRepository: ContactRepository) {
    super(contactRepository);
  }

  async findByPersonId(personId: string, type?: string) {
    const contacts = await this.contactRepository.findByPersonId(personId, type);
    return contacts.map((contact: any) => ({
      ...contact,
      personComp: mapPersonResponse(contact.personComp),
    }));
  }

  async findByPersonCompId(personCompId: string, type?: string) {
    const contacts = await this.contactRepository.findByPersonCompId(personCompId, type);
    return contacts.map((contact: any) => ({
      ...contact,
      person: mapPersonResponse(contact.person),
    }));
  }
}

class WorkExperienceService extends CrudService<WorkExperience> {
  constructor(private readonly workExperienceRepository: WorkExperienceRepository) {
    super(workExperienceRepository);
  }

  findByPersonId(personId: string) {
    return this.workExperienceRepository.findByPersonId(personId);
  }
}

class EconomicActivityService extends CrudService<EconomicActivity> {
  constructor(private readonly economicActivityRepository: EconomicActivityRepository) {
    super(economicActivityRepository);
  }

  findByPersonId(personId: string) {
    return this.economicActivityRepository.findByPersonId(personId);
  }
}

class PaymentMethodService extends CrudService<PaymentMethod> {
  constructor(private readonly paymentMethodRepository: PaymentMethodRepository) {
    super(paymentMethodRepository);
  }

  findByPersonId(personId: string) {
    return this.paymentMethodRepository.findByPersonId(personId);
  }
}

class OrganizationService extends CrudService<Organization> {
  constructor(private readonly organizationRepository: OrganizationRepository) {
    super(organizationRepository);
  }

  findByPersonId(personId: string) {
    return this.organizationRepository.findByPersonId(personId);
  }

  findByOrganizationId(organizationId: string) {
    return this.organizationRepository.findByOrganizationId(organizationId);
  }
}

class MemberService extends CrudService<Member> {
  constructor(private readonly memberRepository: MemberRepository) {
    super(memberRepository);
  }

  findByPersonId(personId: string) {
    return this.memberRepository.findByPersonId(personId);
  }
}

class ExtraDataService extends CrudService<ExtraData> {
  constructor(private readonly extraDataRepository: ExtraDataRepository) {
    super(extraDataRepository);
  }

  findByPersonFieldId(personFieldId: string) {
    return this.extraDataRepository.findByPersonFieldId(personFieldId);
  }
}

class PersonFieldService extends CrudService<PersonField> {
  constructor(private readonly personFieldRepository: PersonFieldRepository) {
    super(personFieldRepository);
  }

  findByPersonId(personId: string) {
    return this.personFieldRepository.findByPersonId(personId);
  }
}

class PersonSkillService extends CrudService<PersonSkill> {
  constructor(private readonly personSkillRepository: PersonSkillRepository) {
    super(personSkillRepository);
  }

  findByPersonId(personId: string) {
    return this.personSkillRepository.findByPersonId(personId);
  }
}

class VendorProfileService extends CrudService<VendorProfile> {
  constructor(private readonly vendorProfileRepository: VendorProfileRepository) {
    super(vendorProfileRepository);
  }

  findByPersonId(personId: string) {
    return this.vendorProfileRepository.findByPersonId(personId);
  }

  findByVendorId(vendorId: string) {
    return this.vendorProfileRepository.findByVendorId(vendorId);
  }
}

class InvitationService extends CrudService<Invitation> {
  constructor(private readonly invitationRepository: InvitationRepository) {
    super(invitationRepository);
  }

  findByPersonId(personId: string) {
    return this.invitationRepository.findByPersonId(personId);
  }

  findByVendorId(vendorId: string) {
    return this.invitationRepository.findByVendorId(vendorId);
  }

  async create(payload: Invitation, userId?: string): Promise<Invitation> {
    const created = await super.create(normalizeInvitationProfiles(payload), userId);
    // Use the record's own ID as invitationId query param
    const uuid = created.id;
    const currentUrl = (created.url || '').replace(/[?&](invitationId=[^&]*|[0-9a-f-]{36})/gi, '');
    const hasQuery = currentUrl.includes('?');
    const updatedUrl = `${currentUrl}${hasQuery ? '&' : '?'}invitationId=${uuid}`;

    return this.update(created.id, { url: updatedUrl } as Partial<Invitation>, userId);
  }

  async update(id: string, payload: Partial<Invitation>, userId?: string): Promise<Invitation> {
    const normalized = payload.profiles !== undefined
      ? { ...payload, profiles: normalizeProfiles(payload.profiles) }
      : payload;
    return super.update(id, normalized, userId);
  }
}

class CatalogService {
  constructor(
    private readonly productServiceRepository: any,
  ) { }

  async searchByVendorId(vendorId: string) {
    // Buscar productos/servicios asociados al vendor (vendorId)
    const productServices = await this.productServiceRepository.findByPersonId(vendorId);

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
export { VendorProfileService };
export { InvitationService };








