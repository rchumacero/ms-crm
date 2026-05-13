import { CrudService } from '../crud.service';
import {
  CampaignRepository,
  CommercialProductRepository,
  ContractRepository,
  CustomerTicketRepository,
  PosTicketRepository,
  CollaboratorRepository,
  PromoRepository,
  CampaignProductRepository,
  ProductCustomVariableRepository,
  CommercialProductPriceRepository,
  AttentionChargeRepository,
  ScheduleRepository,
  PictureRepository,
  ShoppingCartRepository,
  ShoppingCartDetailRepository,
  ScheduleCollaboratorRepository,
  AttentionRepository,
  TaskRepository,
  ExpenseRepository,
  FormDataRepository,
  ForwardRepository,
  TaskDigitalContentRepository,
} from '../../../domain/repositories/commercial';
import { Attention } from '../../../domain/entities/commercial/attention.entity';
import { Task } from '../../../domain/entities/commercial/task.entity';
import { Expense } from '../../../domain/entities/commercial/expense.entity';
import { FormData } from '../../../domain/entities/commercial/form-data.entity';
import { Forward } from '../../../domain/entities/commercial/forward.entity';
import { TaskDigitalContent } from '../../../domain/entities/commercial/task-digital-content.entity';

export class CampaignService extends CrudService<any> {
  constructor(repository: CampaignRepository) {
    super(repository);
  }

  findByVendorId(vendorId: string) {
    return (this.repository as CampaignRepository).findByVendorId(vendorId);
  }

  findGeneral(vendorId: string) {
    return (this.repository as CampaignRepository).findGeneral(vendorId);
  }

  findCustom(vendorId: string) {
    return (this.repository as CampaignRepository).findCustom(vendorId);
  }
}
export class CommercialProductService extends CrudService<any> {
  constructor(repository: CommercialProductRepository) {
    super(repository);
  }

  findByCampaignId(campaignId: string) {
    return (this.repository as CommercialProductRepository).findByCampaignId(campaignId);
  }
}
export class ContractService extends CrudService<any> {
  constructor(repository: ContractRepository) {
    super(repository);
  }
}
export class CustomerTicketService extends CrudService<any> {
  constructor(repository: CustomerTicketRepository) {
    super(repository);
  }
}
export class PosTicketService extends CrudService<any> {
  constructor(repository: PosTicketRepository) {
    super(repository);
  }
}
export class CollaboratorService extends CrudService<any> {
  constructor(repository: CollaboratorRepository) {
    super(repository);
  }
}
export class PromoService extends CrudService<any> {
  constructor(repository: PromoRepository) {
    super(repository);
  }
}
export class CampaignProductService extends CrudService<any> {
  constructor(repository: CampaignProductRepository) {
    super(repository);
  }
}
export class ProductCustomVariableService extends CrudService<any> {
  constructor(repository: ProductCustomVariableRepository) {
    super(repository);
  }
}
export class CommercialProductPriceService extends CrudService<any> {
  constructor(repository: CommercialProductPriceRepository) {
    super(repository);
  }
}
export class AttentionChargeService extends CrudService<any> {
  constructor(repository: AttentionChargeRepository) {
    super(repository);
  }
}
export class ScheduleService extends CrudService<any> {
  constructor(repository: ScheduleRepository) {
    super(repository);
  }

  findByCommercialProductId(commercialProductId: string) {
    return (this.repository as ScheduleRepository).findByCommercialProductId(commercialProductId);
  }
}
export class PictureService extends CrudService<any> {
  constructor(repository: PictureRepository) {
    super(repository);
  }
}
export class ShoppingCartService extends CrudService<any> {
  constructor(repository: ShoppingCartRepository) {
    super(repository);
  }
}
export class ShoppingCartDetailService extends CrudService<any> {
  constructor(repository: ShoppingCartDetailRepository) {
    super(repository);
  }
}
export class ScheduleCollaboratorService extends CrudService<any> {
  constructor(repository: ScheduleCollaboratorRepository) {
    super(repository);
  }
}

export class AttentionService extends CrudService<Attention> {
  constructor(private readonly attentionRepository: AttentionRepository) {
    super(attentionRepository);
  }

  findByScheduleId(scheduleId: string) {
    return this.attentionRepository.findByScheduleId(scheduleId);
  }
}

export class TaskService extends CrudService<Task> {
  constructor(private readonly taskRepository: TaskRepository) {
    super(taskRepository);
  }

  findByAttentionId(attentionId: string) {
    return this.taskRepository.findByAttentionId(attentionId);
  }

  findByParentTaskId(parentTaskId: string) {
    return this.taskRepository.findByParentTaskId(parentTaskId);
  }
}

export class ExpenseService extends CrudService<Expense> {
  constructor(private readonly expenseRepository: ExpenseRepository) {
    super(expenseRepository);
  }

  findByCaseId(caseId: string) {
    return this.expenseRepository.findByCaseId(caseId);
  }
}

export class FormDataService extends CrudService<FormData> {
  constructor(private readonly formDataRepository: FormDataRepository) {
    super(formDataRepository);
  }

  findByTaskId(taskId: string) {
    return this.formDataRepository.findByTaskId(taskId);
  }
}

export class ForwardService extends CrudService<Forward> {
  constructor(private readonly forwardRepository: ForwardRepository) {
    super(forwardRepository);
  }

  findByTaskId(taskId: string) {
    return this.forwardRepository.findByTaskId(taskId);
  }
}

export class TaskDigitalContentService extends CrudService<TaskDigitalContent> {
  constructor(private readonly taskDigitalContentRepository: TaskDigitalContentRepository) {
    super(taskDigitalContentRepository);
  }

  findByTaskId(taskId: string) {
    return this.taskDigitalContentRepository.findByTaskId(taskId);
  }
}
