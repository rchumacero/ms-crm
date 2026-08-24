import { DataSource, Like, ILike, Brackets } from "typeorm";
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
} from "../../../../../domain/repositories/personal_data";
import { GenericRepository } from "../generic.repository";
import { PersonOrm } from "../../entities/personal_data/person.orm-entity";
import { CommunicationChannelOrm } from "../../entities/personal_data/communication-channel.orm-entity";
import { IdentificationOrm } from "../../entities/personal_data/identification.orm-entity";
import { PersonDigitalContentOrm } from "../../entities/personal_data/person-digital-content.orm-entity";
import { ContactOrm } from "../../entities/personal_data/contact.orm-entity";
import { WorkExperienceOrm } from "../../entities/personal_data/work-experience.orm-entity";
import { EconomicActivityOrm } from "../../entities/personal_data/economic-activity.orm-entity";
import { PaymentMethodOrm } from "../../entities/personal_data/payment-method.orm-entity";
import { OrganizationOrm } from "../../entities/personal_data/organization.orm-entity";
import { ExtraDataOrm } from "../../entities/personal_data/extra-data.orm-entity";
import { PersonFieldOrm } from "../../entities/personal_data/person-field.orm-entity";
import { PersonSkillOrm } from "../../entities/personal_data/person-skill.orm-entity";
import { VendorProfileOrm } from "../../entities/personal_data/vendor-profile.orm-entity";
import { InvitationOrm } from "../../entities/personal_data/invitation.orm-entity";
import { AddressOrm } from "../../entities/personal_data/address.orm-entity";

class CommunicationChannelRepositoryImpl
  extends GenericRepository<CommunicationChannelOrm>
  implements CommunicationChannelRepository
{
  async findByPersonId(personId: string): Promise<CommunicationChannelOrm[]> {
    return this.repo.find({ where: { personId } as any });
  }
}

class IdentificationRepositoryImpl
  extends GenericRepository<IdentificationOrm>
  implements IdentificationRepository
{
  async findByPersonId(personId: string): Promise<IdentificationOrm[]> {
    return this.repo.find({ where: { personId } as any });
  }
}

class PersonDigitalContentRepositoryImpl
  extends GenericRepository<PersonDigitalContentOrm>
  implements PersonDigitalContentRepository
{
  async findByPersonId(personId: string): Promise<PersonDigitalContentOrm[]> {
    return this.repo.find({ where: { personId } as any });
  }
}

class ContactRepositoryImpl
  extends GenericRepository<ContactOrm>
  implements ContactRepository
{
  async findByPersonId(personId: string, type?: string): Promise<ContactOrm[]> {
    const where: any = { personId };
    if (type) where.type = type;
    return this.repo.find({
      where,
      relations: ["personComp"],
    });
  }

  async findByPersonCompId(
    personCompId: string,
    type?: string,
  ): Promise<ContactOrm[]> {
    const where: any = { personCompId };
    if (type) where.type = type;
    return this.repo.find({
      where,
      relations: ["person"],
    });
  }
}

class WorkExperienceRepositoryImpl
  extends GenericRepository<WorkExperienceOrm>
  implements WorkExperienceRepository
{
  async findByPersonId(personId: string): Promise<WorkExperienceOrm[]> {
    return this.repo.find({ where: { personId } as any });
  }
}

class EconomicActivityRepositoryImpl
  extends GenericRepository<EconomicActivityOrm>
  implements EconomicActivityRepository
{
  async findByPersonId(personId: string): Promise<EconomicActivityOrm[]> {
    return this.repo.find({ where: { personId } as any });
  }
}

class PaymentMethodRepositoryImpl
  extends GenericRepository<PaymentMethodOrm>
  implements PaymentMethodRepository
{
  async findByPersonId(personId: string): Promise<PaymentMethodOrm[]> {
    return this.repo.find({ where: { personId } as any });
  }
}

class OrganizationRepositoryImpl
  extends GenericRepository<OrganizationOrm>
  implements OrganizationRepository
{
  async findByPersonId(personId: string): Promise<OrganizationOrm[]> {
    return this.repo.find({ where: { personId } as any });
  }

  async findByOrganizationId(
    organizationId: string,
  ): Promise<OrganizationOrm[]> {
    // Buscar organizaciones hijas (donde organizationId apunta al padre)
    return this.repo.find({
      where: { organizationId } as any,
      relations: ["person", "parent"],
    });
  }
}

class ExtraDataRepositoryImpl
  extends GenericRepository<ExtraDataOrm>
  implements ExtraDataRepository
{
  async findByPersonFieldId(personFieldId: string): Promise<ExtraDataOrm[]> {
    return this.repo.find({ where: { personFieldId } as any });
  }
}

class PersonFieldRepositoryImpl
  extends GenericRepository<PersonFieldOrm>
  implements PersonFieldRepository
{
  async findByPersonId(personId: string): Promise<PersonFieldOrm[]> {
    return this.repo.find({ where: { personId } as any });
  }
}

class PersonSkillRepositoryImpl
  extends GenericRepository<PersonSkillOrm>
  implements PersonSkillRepository
{
  async findByPersonId(personId: string): Promise<PersonSkillOrm[]> {
    return this.repo.find({ where: { personId } as any });
  }
}

class VendorProfileRepositoryImpl
  extends GenericRepository<VendorProfileOrm>
  implements VendorProfileRepository
{
  async findByPersonId(personId: string): Promise<VendorProfileOrm[]> {
    return this.repo.find({ where: { personId } as any });
  }

  async findByVendorId(vendorId: string): Promise<VendorProfileOrm[]> {
    return this.repo
      .createQueryBuilder("vp")
      .innerJoin("vp.person", "p")
      .where("p.vendorId = :vendorId", { vendorId })
      .getMany();
  }
}

class InvitationRepositoryImpl
  extends GenericRepository<InvitationOrm>
  implements InvitationRepository
{
  async findByPersonId(personId: string): Promise<InvitationOrm[]> {
    return this.repo.find({ where: { personId } as any });
  }

  async findByVendorId(vendorId: string): Promise<InvitationOrm[]> {
    return this.repo
      .createQueryBuilder("i")
      .innerJoin("i.person", "p")
      .where("p.vendorId = :vendorId", { vendorId })
      .getMany();
  }
}

class AddressRepositoryImpl
  extends GenericRepository<AddressOrm>
  implements AddressRepository
{
  async findByPersonId(personId: string): Promise<AddressOrm[]> {
    return this.repo.find({ where: { personId } as any });
  }
}

class PersonRepositoryImpl
  extends GenericRepository<PersonOrm>
  implements PersonRepository
{
  async findByCode(code: string): Promise<PersonOrm | null> {
    const found = await this.repo.findOne({ where: { code } as any });
    return found ?? null;
  }

  async findByVendorId(vendorId: string): Promise<PersonOrm[]> {
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(vendorId);
    if (!isUuid) {
      return [];
    }
    const results = await this.repo.find({
      where: [
        { vendorId },
        { id: vendorId }
      ] as any
    });
    const seen = new Set();
    return results.filter(p => {
      if (seen.has(p.id)) return false;
      seen.add(p.id);
      return true;
    });
  }

  async findPaginated(
    page?: number,
    size?: number,
    filter?: string,
  ): Promise<{ data: PersonOrm[]; total: number }> {
    const finalPage = page && page > 0 ? page : 1;
    const finalSize = size && size > 0 ? size : 20;

    const skip = (finalPage - 1) * finalSize;
    const take = finalSize;

    const query = this.repo
      .createQueryBuilder("p")
      .leftJoinAndSelect(
        "p.digitalContents",
        "pdc",
        "pdc.type = :type AND pdc.priority = :priority AND pdc.deleted_at IS NULL",
        { type: "IMG", priority: 1 },
      )
      .orderBy("p.id", "DESC")
      .skip(skip)
      .take(take);

    if (filter) {
      query.where(
        new Brackets((qb) => {
          qb.where("p.code ILIKE :filter", { filter: `%${filter}%` })
            .orWhere("p.name1 ILIKE :filter", { filter: `%${filter}%` })
            .orWhere("p.name2 ILIKE :filter", { filter: `%${filter}%` })
            .orWhere("p.surname1 ILIKE :filter", { filter: `%${filter}%` })
            .orWhere("p.surname2 ILIKE :filter", { filter: `%${filter}%` });
        }),
      );
    }

    const [data, total] = await query.getManyAndCount();
    return { data, total };
  }

  async findByCreator(
    creator: string,
    page?: number,
    size?: number,
  ): Promise<{ data: PersonOrm[]; total: number }> {
    const finalPage = page && page > 0 ? page : 1;
    const finalSize = size && size > 0 ? size : 20;

    const skip = (finalPage - 1) * finalSize;
    const take = finalSize;

    const query = this.repo
      .createQueryBuilder("p")
      .leftJoinAndSelect(
        "p.digitalContents",
        "pdc",
        "pdc.type = :type AND pdc.priority = :priority AND pdc.deleted_at IS NULL",
        { type: "IMG", priority: 1 },
      )
      .where("p.createdBy = :creator", { creator })
      .orderBy("p.id", "DESC")
      .skip(skip)
      .take(take);

    const [data, total] = await query.getManyAndCount();
    return { data, total };
  }
}

export const buildRepositories = (ds: DataSource) => ({
  personRepository: new PersonRepositoryImpl(
    ds.getRepository(PersonOrm),
  ) as unknown as PersonRepository,
  communicationChannelRepository: new CommunicationChannelRepositoryImpl(
    ds.getRepository(CommunicationChannelOrm),
  ) as unknown as CommunicationChannelRepository,
  identificationRepository: new IdentificationRepositoryImpl(
    ds.getRepository(IdentificationOrm),
  ) as unknown as IdentificationRepository,
  personDigitalContentRepository: new PersonDigitalContentRepositoryImpl(
    ds.getRepository(PersonDigitalContentOrm),
  ) as unknown as PersonDigitalContentRepository,
  contactRepository: new ContactRepositoryImpl(
    ds.getRepository(ContactOrm),
  ) as unknown as ContactRepository,
  workExperienceRepository: new WorkExperienceRepositoryImpl(
    ds.getRepository(WorkExperienceOrm),
  ) as unknown as WorkExperienceRepository,
  economicActivityRepository: new EconomicActivityRepositoryImpl(
    ds.getRepository(EconomicActivityOrm),
  ) as unknown as EconomicActivityRepository,
  paymentMethodRepository: new PaymentMethodRepositoryImpl(
    ds.getRepository(PaymentMethodOrm),
  ) as unknown as PaymentMethodRepository,
  organizationRepository: new OrganizationRepositoryImpl(
    ds.getRepository(OrganizationOrm),
  ) as unknown as OrganizationRepository,
  extraDataRepository: new ExtraDataRepositoryImpl(
    ds.getRepository(ExtraDataOrm),
  ) as unknown as ExtraDataRepository,
  personFieldRepository: new PersonFieldRepositoryImpl(
    ds.getRepository(PersonFieldOrm),
  ) as unknown as PersonFieldRepository,
  personSkillRepository: new PersonSkillRepositoryImpl(
    ds.getRepository(PersonSkillOrm),
  ) as unknown as PersonSkillRepository,
  vendorProfileRepository: new VendorProfileRepositoryImpl(
    ds.getRepository(VendorProfileOrm),
  ) as unknown as VendorProfileRepository,
  invitationRepository: new InvitationRepositoryImpl(
    ds.getRepository(InvitationOrm),
  ) as unknown as InvitationRepository,
  addressRepository: new AddressRepositoryImpl(
    ds.getRepository(AddressOrm),
  ) as unknown as AddressRepository,
});
