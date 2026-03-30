import os
import re

entities_def = {
    "Sale": {
        "table": "sale",
        "fields": [
            ("personId", "number", "int", "person_id", True),
            ("customerId", "number", "int", "customer_id", False),
            ("saleDate", "Date", "timestamp", "sale_date", False),
            ("customerName", "string", "varchar", "customer_name", True),
            ("customerDocumentNumber", "string", "varchar", "customer_document_number", True),
            ("status", "string", "varchar", "status", False),
            ("paymentMethodCode", "string", "varchar", "payment_method_code", False),
        ]
    },
    "SaleDetail": {
        "table": "sale_detail",
        "fields": [
            ("saleId", "number", "int", "sale_id", False),
            ("shoppingCartDetailId", "number", "int", "shopping_cart_detail_id", False),
            ("description", "string", "varchar", "description", True),
            ("quantity", "number", "int", "quantity", False),
            ("unitMeasureCode", "string", "varchar", "unit_measure_code", False),
            ("costAmount", "number", "decimal", "cost_amount", False),
            ("revenueAmount", "number", "decimal", "revenue_amount", False),
            ("discountAmount", "number", "decimal", "discount_amount", False),
            ("priceAmount", "number", "decimal", "price_amount", False),
            ("status", "string", "varchar", "status", False),
        ]
    },
    "SaleAttentionCharge": {
        "table": "sale_attention_charge",
        "fields": [
            ("saleId", "number", "int", "sale_id", False),
            ("attentionChargeId", "number", "int", "attention_charge_id", False),
            ("chargeAmount", "number", "decimal", "charge_amount", False),
        ]
    },
    "Payment": {
        "table": "payment",
        "fields": [
            ("saleId", "number", "int", "sale_id", False),
            ("paymentDate", "Date", "timestamp", "payment_date", False),
            ("order", "number", "int", "order", False),
            ("priceAmount", "number", "decimal", "price_amount", False),
            ("interestAmount", "number", "decimal", "interest_amount", False),
            ("status", "string", "varchar", "status", False),
        ]
    }
}

def camel_to_kebab(name):
    s1 = re.sub('(.)([A-Z][a-z]+)', r'\1-\2', name)
    return re.sub('([a-z0-9])([A-Z])', r'\1-\2', s1).lower()

entities_list = list(entities_def.keys())

# 1. ENTITIES
domain_dir = "src/domain/entities/sales"
orm_dir = "src/infrastructure/persistence/typeorm/entities/sales"
os.makedirs(domain_dir, exist_ok=True)
os.makedirs(orm_dir, exist_ok=True)

for class_name, data in entities_def.items():
    kebab_name = camel_to_kebab(class_name)
    table_name = data["table"]
    db_table_name = ("" if table_name.startswith("t") else "t") + table_name

    domain_content = f"import {{ BaseAuditableEntity }} from '../../../shared/entities/base-auditable.entity';\n\nexport class {class_name} extends BaseAuditableEntity {{\n  id!: number;\n"
    for pd in data["fields"]:
        syn, ts_t, _, _, null = "?:" if pd[4] else "!:", f"{pd[1]} | null" if pd[4] else pd[1], pd[2], pd[3], pd[4]
        domain_content += f"  {pd[0]}{syn} {ts_t};\n"
    domain_content += "}\n"
    with open(f"{domain_dir}/{kebab_name}.entity.ts", "w") as f: f.write(domain_content)

    orm_content = f"import {{ Column, Entity, PrimaryGeneratedColumn }} from 'typeorm';\nimport {{ BaseAuditColumns }} from '../base-audit.columns';\n\n@Entity({{ name: '{db_table_name}' }})\nexport class {class_name}Orm extends BaseAuditColumns {{\n  @PrimaryGeneratedColumn()\n  id!: number;\n\n"
    for pd in data["fields"]:
        syn, ts_t, db_t, db_c, null = "?:" if pd[4] else "!:", f"{pd[1]} | null" if pd[4] else pd[1], pd[2], pd[3], pd[4]
        col_opts = f"name: '{db_c}', type: '{db_t}'" + (", nullable: true" if null else "")
        orm_content += f"  @Column({{ {col_opts} }})\n  {pd[0]}{syn} {ts_t};\n\n"
    orm_content += "}\n"
    with open(f"{orm_dir}/{kebab_name}.orm-entity.ts", "w") as f: f.write(orm_content)

with open(f"{domain_dir}/index.ts", "w") as f: f.write("\n".join([f"export * from './{camel_to_kebab(e)}.entity';" for e in entities_list]) + "\n")
with open(f"{orm_dir}/index.ts", "w") as f: f.write("\n".join([f"export * from './{camel_to_kebab(e)}.orm-entity';" for e in entities_list]) + "\n")

# 2. REPOSITORIES
dom_repo_dir = "src/domain/repositories/sales"
orm_repo_dir = "src/infrastructure/persistence/typeorm/repositories/sales"
os.makedirs(dom_repo_dir, exist_ok=True)
os.makedirs(orm_repo_dir, exist_ok=True)

with open(f"{dom_repo_dir}/index.ts", "w") as f:
    f.write("import { CrudRepository } from '../personal_data/index';\n" + "\n".join([f"import {{ {e} }} from '../../../domain/entities/sales/{camel_to_kebab(e)}.entity';" for e in entities_list]) + "\n\n" + "\n".join([f"export interface {e}Repository extends CrudRepository<{e}> {{}}" for e in entities_list]) + "\n")

with open(f"{orm_repo_dir}/index.ts", "w") as f:
    f.write("import { DataSource } from 'typeorm';\nimport { GenericRepository } from '../generic.repository';\n")
    f.write("import {\n" + ",\n".join([f"  {e}Repository" for e in entities_list]) + "\n} from '../../../../domain/repositories/sales';\n")
    for e in entities_list: f.write(f"import {{ {e}Orm }} from '../../entities/sales/{camel_to_kebab(e)}.orm-entity';\nimport {{ {e} }} from '../../../../../domain/entities/sales/{camel_to_kebab(e)}.entity';\n")
    f.write("\n")
    for e in entities_list: f.write(f"class {e}RepositoryImpl extends GenericRepository<{e}Orm> implements {e}Repository {{\n  override async findAll(): Promise<{e}[]> {{\n    const r = await super.findAll();\n    return r as unknown as {e}[];\n  }}\n}}\n\n")
    f.write("export const buildSalesRepositories = (ds: DataSource) => ({\n" + "\n".join([f"  {e[:1].lower() + e[1:]}Repository: new {e}RepositoryImpl(ds.getRepository({e}Orm)) as unknown as {e}Repository," for e in entities_list]) + "\n});\n")

# 3. SERVICES
serv_dir = "src/app/services/sales"
os.makedirs(serv_dir, exist_ok=True)
with open(f"{serv_dir}/index.ts", "w") as f:
    f.write("import { CrudService } from '../crud.service';\nimport {\n" + ",\n".join([f"  {e}Repository" for e in entities_list]) + "\n} from '../../../domain/repositories/sales';\n\n")
    f.write("\n".join([f"export class {e}Service extends CrudService<any> {{\n  constructor(repository: {e}Repository) {{\n    super(repository);\n  }}\n}}\n" for e in entities_list]))

# 4. DTOS
dtos_dir = "src/presentation/dtos/sales"
os.makedirs(dtos_dir, exist_ok=True)
def type_to_classval(t): return "@IsNumber()\n  " if t == "number" else "@IsBoolean()\n  " if t == "boolean" else "@IsDate()\n  " if t == "Date" else "@IsString()\n  "
for e in entities_list:
    cont = "import { IsString, IsNumber, IsBoolean, IsDate, IsOptional } from 'class-validator';\nimport { AuditDto } from '../base.dto';\n\n"
    cont += f"export class Create{e}Dto extends AuditDto {{\n"
    for pd in entities_def[e]:
        dec = type_to_classval(pd[1])
        if pd[4]: dec = "@IsOptional()\n  " + dec
        cont += f"  {dec}{pd[0]}{'?:' if pd[4] else '!:'} {f'{pd[1]} | null' if pd[4] else pd[1]};\n"
    cont += f"}}\n\nexport class Update{e}Dto extends Create{e}Dto {{}}\n"
    with open(f"{dtos_dir}/{camel_to_kebab(e)}.dto.ts", "w") as f: f.write(cont)
with open(f"{dtos_dir}/index.ts", "w") as f: f.write("\n".join([f"export * from './{camel_to_kebab(e)}.dto';" for e in entities_list]) + "\n")

# 5. CONTROLLERS
ctrl_dir = "src/presentation/controllers/sales"
os.makedirs(ctrl_dir, exist_ok=True)
with open(f"{ctrl_dir}/index.ts", "w") as f:
    f.write("import { Controller, Inject } from '@nestjs/common';\nimport { CrudController } from '../crud.controller';\nimport {\n" + ",\n".join([f"  {e}Service" for e in entities_list]) + "\n} from '../../../app/services/sales';\n\n")
    for e in entities_list:
        f.write(f"@Controller('{camel_to_kebab(e)}s')\nexport class {e}Controller extends CrudController<any> {{\n  constructor(@Inject('{e.upper()}_SERVICE') service: {e}Service) {{\n    super(service);\n  }}\n}}\n\n")

print("Generated Sales modules successfully")
