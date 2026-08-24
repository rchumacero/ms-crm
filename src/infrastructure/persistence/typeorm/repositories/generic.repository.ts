import { Repository } from "typeorm";
import { CrudRepository } from "../../../../domain/repositories/personal_data";
import { randomUUID } from "crypto";

export class GenericRepository<T> implements CrudRepository<T> {
  protected readonly repo: Repository<T>;

  constructor(repo: Repository<T>) {
    this.repo = repo;
  }

  async findAll(options?: {
    page?: number;
    size?: number;
    filter?: string;
  }): Promise<T[] | { data: T[]; total: number }> {
    if (options?.page || options?.size) {
      const page = options.page || 1;
      const size = options.size || 20;
      const skip = (page - 1) * size;
      const take = size;
      const [data, total] = await this.repo.findAndCount({ skip, take });
      return { data, total };
    }
    return this.repo.find();
  }

  async findById(id: string): Promise<T | null> {
    const found = await this.repo.findOne({ where: { id } as unknown as any });
    return found ?? null;
  }

  async create(entity: T, userId?: string): Promise<T> {
    const columns = this.repo.metadata.columns.map((c) => c.propertyName);
    const auditData: any = { ...entity };

    if (columns.includes("id") && !auditData.id) {
      auditData.id = randomUUID();
    }

    const actor = userId || "system";
    if (columns.includes("createdBy")) auditData.createdBy = actor;
    if (columns.includes("createdAt")) auditData.createdAt = new Date();

    return await this.repo.save(auditData as any);
  }

  async update(id: string, entity: Partial<T>, userId?: string): Promise<T> {
    const updateData: any = {};
    const columns = this.repo.metadata.columns.map((c) => c.propertyName);

    for (const key of Object.keys(entity)) {
      if (columns.includes(key)) {
        updateData[key] = (entity as any)[key];
      }
    }

    const actor = userId || "system";
    if (columns.includes("updatedBy")) updateData.updatedBy = actor;
    if (columns.includes("updatedAt")) updateData.updatedAt = new Date();

    await this.repo.update({ id } as any, updateData);
    const updated = await this.findById(id);
    if (!updated) throw new Error("Entity not found after update");
    return updated;
  }

  async delete(id: string, userId?: string): Promise<void> {
    const columns = this.repo.metadata.columns.map((c) => c.propertyName);
    const actor = userId || "system";

    if (columns.includes("deletedAt") && columns.includes("deletedBy")) {
      await this.repo.update(
        { id } as any,
        {
          deletedAt: new Date(),
          deletedBy: actor,
        } as any,
      );
    } else {
      await this.repo.delete({ id } as any);
    }
  }
}
