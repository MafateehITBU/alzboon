import { readFileSync, writeFileSync } from 'node:fs'

const t = readFileSync(
  'C:/Users/lenovo/.cursor/projects/c-Users-lenovo-OneDrive-Desktop-Mafateeh-Clients-Proj-alzboon/agent-tools/29ebbfb9-a309-4e39-8fa5-448730623c15.txt',
  'utf8',
)

const template = [...t.matchAll(/\{`([^`]+)`\}/g)].map((m) => m[1])
const plain = [...t.matchAll(/>([^<{][^<]{1,})</g)]
  .map((m) => m[1].trim())
  .filter((s) => s.length > 1 && !s.startsWith('http') && !s.includes('className'))

const lines = []
lines.push('## TEMPLATE STRINGS')
for (const s of template) lines.push(s)
lines.push('', '## PLAIN STRINGS')
for (const s of [...new Set(plain)]) lines.push(s)

writeFileSync('tmp/privacy-figma-copy.txt', lines.join('\n'), 'utf8')
console.log(`wrote ${lines.length} lines`)
