import { CrudRepository } from '../../domain/repositories/personal_data';

export class CrudService<T> {
  constructor(private readonly repository: CrudRepository<T>) {}

  findAll(options?: { page?: number; size?: number; filter?: string }) {
    return this.repository.findAll(options);
  }

  findById(id: string) {
    return this.repository.findById(id);
  }

  create(payload: T, userId?: string) {
    return this.repository.create(payload, userId);
  }

  update(id: string, payload: Partial<T>, userId?: string) {
    return this.repository.update(id, payload, userId);
  }

  delete(id: string, userId?: string) {
    return this.repository.delete(id, userId);
  }
}








