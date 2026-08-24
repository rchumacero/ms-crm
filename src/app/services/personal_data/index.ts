import { randomUUID } from "crypto";
import { CrudService } from "../crud.service";
import {
  CommunicationChannelRepository,
  ContactRepository,
  EconomicActivityRepository,
  IdentificationRepository,
  ExtraDataRepository,
  PersonFieldRepository,
  PersonSkillRepository,
  OrganizationRepository,
  PaymentMethodRepository,
  PersonDigitalContentRepository,
  PersonRepository,
  WorkExperienceRepository,
  VendorProfileRepository,
  InvitationRepository,
  AddressRepository,
} from "../../../domain/repositories/personal_data";
import { CommunicationChannel } from "../../../domain/entities/personal_data/communication-channel.entity";
import { Identification } from "../../../domain/entities/personal_data/identification.entity";
import { PersonDigitalContent } from "../../../domain/entities/personal_data/person-digital-content.entity";
import { Contact } from "../../../domain/entities/personal_data/contact.entity";
import { WorkExperience } from "../../../domain/entities/personal_data/work-experience.entity";
import { EconomicActivity } from "../../../domain/entities/personal_data/economic-activity.entity";
import { PaymentMethod } from "../../../domain/entities/personal_data/payment-method.entity";
import { Organization } from "../../../domain/entities/personal_data/organization.entity";
import { ExtraData } from "../../../domain/entities/personal_data/extra-data.entity";
import { PersonField } from "../../../domain/entities/personal_data/person-field.entity";
import { PersonSkill } from "../../../domain/entities/personal_data/person-skill.entity";
import { Person } from "../../../domain/entities/personal_data/person.entity";
import { VendorProfile } from "../../../domain/entities/personal_data/vendor-profile.entity";
import { Invitation } from "../../../domain/entities/personal_data/invitation.entity";
import { Address } from "../../../domain/entities/personal_data/address.entity";

const mapPersonResponse = (person: any) => {
  if (!person) return null;
  const parts = [
    person.surname1,
    person.surname2,
    person.name1,
    person.name2,
  ].filter((part) => part != null && part.trim() !== "");

  const digitalContentCode =
    person.digitalContents && person.digitalContents.length > 0
      ? person.digitalContents[0].digitalContentCode
      : null;

  const { digitalContents, ...rest } = person;
  return {
    ...rest,
    completeName: parts.join(" ").trim() || null,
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
        data: persons.data.map(mapPersonResponse),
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
    const response = await this.personRepository.findPaginated(
      page,
      size,
      filter,
    );
    return {
      ...response,
      data: response.data.map((person: any) => mapPersonResponse(person)),
    };
  }

  async findByCreator(creator: string, page?: number, size?: number) {
    const response = await this.personRepository.findByCreator(
      creator,
      page,
      size,
    );
    return {
      ...response,
      data: response.data.map((person: any) => mapPersonResponse(person)),
    };
  }

  async create(
    payload: Person,
    userId?: string,
    vendorId?: string,
  ): Promise<Person> {
    try {
      if (!payload.id) {
        payload.id = randomUUID();
      }
      if (!payload.type) {
        payload.type = "person";
      }
      const finalVendorId =
        vendorId || payload.vendorId || (payload as any).vendor_id;

      if (!finalVendorId && (payload as any).invitationId) {
        return this.createByInvitation(
          (payload as any).invitationId,
          payload,
          userId,
        );
      }

      if (finalVendorId && finalVendorId.toString().trim() !== "") {
        return this.personRepository.create(
          { ...payload, vendorId: finalVendorId },
          userId,
        );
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
    } catch (error) {
      console.error("[CRM SERVICE ERROR] Failed to create person:", error);
      throw error;
    }
  }

  async createByInvitation(
    invitationId: string,
    payload: Person,
    userId?: string,
  ): Promise<Person> {
    const invitation = await this.invitationRepository.findById(invitationId);

    if (!invitation) {
      throw new Error(`Invitation with ID ${invitationId} not found`);
    }

    const invPersonId = invitation.personId || (invitation as any).person_id;

    if (!invPersonId) {
      throw new Error("Invitation data is invalid: missing personId");
    }

    payload.code = invitation.to || payload.code;
    const creator = (invitation as any).createdBy || userId;

    const person = await this.create(payload, creator, invPersonId);

    // Call external service to create user profiles via Gateway or directly
    const gatewayUrl = process.env.GATEWAY_URL || "http://localhost:8787";
    let profileUrl = `${gatewayUrl}/access/api/v1/user-profiles/create-by-array`;
    if (gatewayUrl === "http://localhost:8787") {
      profileUrl = "http://localhost:8001/api/v1/user-profiles/create-by-array";
    } else if (gatewayUrl.includes(":8001")) {
      profileUrl = `${gatewayUrl}/api/v1/user-profiles/create-by-array`;
    }

    // Ensure profiles is sent as a string array (List<String> in Java DTO)
    const profilesList = Array.isArray(invitation.profiles)
      ? invitation.profiles
      : typeof invitation.profiles === "string"
        ? (invitation.profiles as string).split(",")
        : invitation.profiles
          ? [invitation.profiles]
          : [];

    try {
      console.log("Calling access service:", profileUrl);
      const response = await fetch(profileUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userCode: invitation.to,
          profiles: profilesList,
          validFrom:
            invitation.fromDate instanceof Date
              ? invitation.fromDate.toISOString().split("T")[0]
              : invitation.fromDate,
          validTo:
            invitation.toDate instanceof Date
              ? invitation.toDate.toISOString().split("T")[0]
              : invitation.toDate,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error(
          `Error calling access service: ${response.status} ${errorText}`,
        );
      } else {
        console.log("User profiles created successfully");
      }
    } catch (error) {
      console.error("Failed to call access service:", error);
    }

    return person;
  }
}

class CommunicationChannelService extends CrudService<CommunicationChannel> {
  constructor(
    private readonly communicationChannelRepository: CommunicationChannelRepository,
  ) {
    super(communicationChannelRepository);
  }

  findByPersonId(personId: string) {
    return this.communicationChannelRepository.findByPersonId(personId);
  }
}

class IdentificationService extends CrudService<Identification> {
  constructor(
    private readonly identificationRepository: IdentificationRepository,
  ) {
    super(identificationRepository);
  }

  findByPersonId(personId: string) {
    return this.identificationRepository.findByPersonId(personId);
  }
}

class PersonDigitalContentService extends CrudService<PersonDigitalContent> {
  constructor(
    private readonly personDigitalContentRepository: PersonDigitalContentRepository,
  ) {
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
    const contacts = await this.contactRepository.findByPersonId(
      personId,
      type,
    );
    return contacts.map((contact: any) => ({
      ...contact,
      personComp: mapPersonResponse(contact.personComp),
    }));
  }

  async findByPersonCompId(personCompId: string, type?: string) {
    const contacts = await this.contactRepository.findByPersonCompId(
      personCompId,
      type,
    );
    return contacts.map((contact: any) => ({
      ...contact,
      person: mapPersonResponse(contact.person),
    }));
  }
}

class WorkExperienceService extends CrudService<WorkExperience> {
  constructor(
    private readonly workExperienceRepository: WorkExperienceRepository,
  ) {
    super(workExperienceRepository);
  }

  findByPersonId(personId: string) {
    return this.workExperienceRepository.findByPersonId(personId);
  }
}

class EconomicActivityService extends CrudService<EconomicActivity> {
  constructor(
    private readonly economicActivityRepository: EconomicActivityRepository,
  ) {
    super(economicActivityRepository);
  }

  findByPersonId(personId: string) {
    return this.economicActivityRepository.findByPersonId(personId);
  }
}

class PaymentMethodService extends CrudService<PaymentMethod> {
  constructor(
    private readonly paymentMethodRepository: PaymentMethodRepository,
  ) {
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
  constructor(
    private readonly vendorProfileRepository: VendorProfileRepository,
  ) {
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
    if (!payload.id) {
      payload.id = randomUUID();
    }
    const created = await super.create(payload, userId);
    // Use the record's own ID as the UUID for the URL
    const uuid = created.id;
    const currentUrl = created.url || "";
    const updatedUrl = `${currentUrl}${currentUrl.includes("?") ? "&" : "?"}${uuid}`;

    return this.update(
      created.id,
      { url: updatedUrl } as Partial<Invitation>,
      userId,
    );
  }
}

class CatalogService {
  constructor(private readonly productServiceRepository: any) {}

  async searchByVendorId(vendorId: string) {
    // Buscar productos/servicios asociados al vendor (vendorId)
    const productServices =
      await this.productServiceRepository.findByPersonId(vendorId);

    return productServices;
  }
}

class AddressService extends CrudService<Address> {
  constructor(private readonly addressRepository: AddressRepository) {
    super(addressRepository);
  }

  findByPersonId(personId: string) {
    return this.addressRepository.findByPersonId(personId);
  }
}

export { CrudService } from "../crud.service";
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
export { CatalogService };
export { VendorProfileService };
export { InvitationService };
export { AddressService };
