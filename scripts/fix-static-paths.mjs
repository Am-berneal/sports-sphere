// After `vite build --mode static`, make image paths relative so the
// site works from any folder or URL (static hosts, artifact links, etc.).
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const out = 'dist-static'
const files = [join(out, 'index.html'), ...readdirSync(join(out, 'assets')).filter((f) => f.endsWith('.js') || f.endsWith('.css')).map((f) => join(out, 'assets', f))]
for (const f of files) {
  const s = readFileSync(f, 'utf8')
  const fixed = s.replaceAll('"/images/', '"./images/').replaceAll("'/images/", "'./images/").replaceAll('(/images/', '(./images/')
  if (fixed !== s) writeFileSync(f, fixed)
}
console.log('Static build ready in dist-static/')
