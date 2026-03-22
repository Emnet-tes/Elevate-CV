import re

with open('lib/templates/registry.ts', 'r') as f:
    text = f.read()

for i in range(16, 21):
    pattern = r'(id:\s*' + str(i) + r',.*?componentPath:\s*")([^"]+)(")'
    text = re.sub(pattern, r'\1templates/layouts/layout-' + str(i) + r'\3', text, flags=re.DOTALL)

with open('lib/templates/registry.ts', 'w') as f:
    f.write(text)
