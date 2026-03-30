import { CrudRepository } from '../../domain/repositories/personal_data';

export class CrudService<T> {
  constructor(private readonly repository: CrudRepository<T>) {}

  findAll() {
    return this.repository.findAll();
  }

  findById(id: number) {
    return this.repository.findById(id);
  }

  create(payload: T) {
    return this.repository.create(payload);
  }

  update(id: number, payload: Partial<T>) {
    return this.repository.update(id, payload);
  }

  delete(id: number) {
    return this.repository.delete(id);
  }
}








