export class Invitation {
  id!: string;
  personId!: string;
  url?: string | null;
  fromDate?: Date | null;
  toDate?: Date | null;
  subjectNotify?: string | null;
  bodyNotify?: string | null;
  to?: string | null;
  profiles?: string[] | null;
}
