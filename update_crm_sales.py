import re

sales_entities = ["Sale", "SaleDetail", "SaleAttentionCharge", "Payment"]
with open("src/crm.module.ts", "r") as f: content = f.read()

import_ctrls = "import {\n" + ",\n".join([f"  {e}Controller" for e in sales_entities]) + "\n} from './presentation/controllers/sales';\n"
import_srvcs = "import {\n" + ",\n".join([f"  {e}Service" for e in sales_entities]) + "\n} from './app/services/sales';\n"
import_repos = "import { buildSalesRepositories } from './infrastructure/persistence/typeorm/repositories/sales';\n"

content = import_ctrls + import_srvcs + import_repos + content

content = re.sub(
    r'(useFactory:\s*\(ds:\s*any\)\s*=>\s*\(\{\s*\.\.\.buildRepositories\(ds\),\s*\.\.\.buildCommercialRepositories\(ds\))',
    r'\1, ...buildSalesRepositories(ds)',
    content
)

prov_str = ""
for e in sales_entities:
    e_camel = e[:1].lower() + e[1:]
    prov_str += f"\nconst {e_camel}ServiceProvider: Provider = {{\n  provide: '{e.upper()}_SERVICE',\n  useFactory: (repos: any) => new {e}Service(repos.{e_camel}Repository),\n  inject: ['REPOSITORIES'],\n}};\n"

content = content.replace("export class CrmModule", prov_str + "\nexport class CrmModule")

content = re.sub(r'(controllers:\s*\[[\s\S]*?)(\n\s*],)', r'\1,\n    ' + ",\n    ".join([f"{e}Controller" for e in sales_entities]) + '\2', content)
content = re.sub(r'(providers:\s*\[[\s\S]*?)(\n\s*],)', r'\1,\n    ' + ",\n    ".join([f"{e[:1].lower() + e[1:]}ServiceProvider" for e in sales_entities]) + '\2', content)

with open("src/crm.module.ts", "w") as f: f.write(content)
print("crm.module.ts updated for sales properly!")
