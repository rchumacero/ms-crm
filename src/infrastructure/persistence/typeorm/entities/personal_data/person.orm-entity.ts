import { Column, Entity, Generated, OneToMany, PrimaryColumn } from "typeorm";
import { BaseAuditColumns } from "../base-audit.columns";
import { CommunicationChannelOrm } from "./communication-channel.orm-entity";
import { IdentificationOrm } from "./identification.orm-entity";
import { PersonDigitalContentOrm } from "./person-digital-content.orm-entity";
import { ContactOrm } from "./contact.orm-entity";
import { WorkExperienceOrm } from "./work-experience.orm-entity";
import { EconomicActivityOrm } from "./economic-activity.orm-entity";
import { PaymentMethodOrm } from "./payment-method.orm-entity";
import { OrganizationOrm } from "./organization.orm-entity";
import { AddressOrm } from "./address.orm-entity";

@Entity({ name: "tcrm_person" })
export class PersonOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ length: 50, nullable: true, type: "varchar" })
  code!: string | null;

  @Column({ nullable: true, type: "varchar" })
  name1!: string | null;

  @Column({ nullable: true, type: "varchar" })
  name2!: string | null;

  @Column({ nullable: true, type: "varchar" })
  name3!: string | null;

  @Column({ nullable: true, type: "varchar" })
  surname1!: string | null;

  @Column({ nullable: true, type: "varchar" })
  surname2!: string | null;

  @Column({ nullable: true, type: "varchar" })
  surname3!: string | null;

  @Column({ nullable: true, type: "date" })
  birthdate!: Date | null;

  @Column({ nullable: true, type: "varchar" })
  gender!: string | null;

  @Column({ type: "varchar" })
  type!: "person" | "company";

  @Column({ name: "city_origin", nullable: true, type: "varchar" })
  cityOrigin!: string | null;

  @Column({ name: "vendor_id", nullable: true, type: "uuid" })
  vendorId?: string | null;

  @OneToMany(() => CommunicationChannelOrm, (cc) => cc.person)
  communicationChannels!: CommunicationChannelOrm[];

  @OneToMany(() => IdentificationOrm, (id) => id.person)
  identifications!: IdentificationOrm[];

  @OneToMany(() => PersonDigitalContentOrm, (pdc) => pdc.person)
  digitalContents!: PersonDigitalContentOrm[];

  @OneToMany(() => ContactOrm, (c) => c.person)
  contacts!: ContactOrm[];

  @OneToMany(() => WorkExperienceOrm, (we) => we.person)
  workExperiences!: WorkExperienceOrm[];

  @OneToMany(() => EconomicActivityOrm, (ea) => ea.person)
  economicActivities!: EconomicActivityOrm[];

  @OneToMany(() => PaymentMethodOrm, (pm) => pm.person)
  paymentMethods!: PaymentMethodOrm[];

  @OneToMany(() => OrganizationOrm, (o) => o.person)
  organizations!: OrganizationOrm[];

  @OneToMany(() => AddressOrm, (a) => a.person)
  addresses!: AddressOrm[];
}
