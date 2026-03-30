import re

with open("src/crm.module.ts", "r") as f:
    content = f.read()

# 1. Delete duplicate `export class CrmModule { }` at the end
content = re.sub(r'export class CrmModule \{ \}\s*$', '', content)

# 2. Match the providers that were appended to the bottom
match = re.search(r'(const saleServiceProvider: Provider = \{[\s\S]*?)(export class CrmModule \{ \})', content)
if match:
    providers_block = match.group(1)
    # Remove it from the bottom
    content = content.replace(providers_block, "")
    
    # Insert it before @Module({
    content = content.replace("@Module({", providers_block + "\n@Module({")

with open("src/crm.module.ts", "w") as f:
    f.write(content)
print("crm.module.ts syntax fixed!")
