import { Repository } from 'typeorm';
import { CrudRepository } from '../../../../domain/repositories/personal_data';

export class GenericRepository<T> implements CrudRepository<T> {
  protected readonly repo: Repository<T>;
  
  constructor(repo: Repository<T>) {
    this.repo = repo;
  }

  async findAll(): Promise<T[]> {
    return this.repo.find();
  }

  async findById(id: number): Promise<T | null> {
    const found = await this.repo.findOne({ where: { id } as unknown as any });
    return found ?? null;
  }

  async create(entity: T): Promise<T> {
    return await this.repo.save(entity as any);
  }

  async update(id: number, entity: Partial<T>): Promise<T> {
    const updateData: any = {};
    const columns = this.repo.metadata.columns.map(c => c.propertyName);
    for (const key of Object.keys(entity)) {
      if (columns.includes(key)) {
        updateData[key] = (entity as any)[key];
      }
    }
    await this.repo.update({ id } as any, updateData);
    const updated = await this.findById(id);
    if (!updated) throw new Error('Entity not found after update');
    return updated;
  }

  async delete(id: number): Promise<void> {
    await this.repo.delete({ id } as any);
  }
}








