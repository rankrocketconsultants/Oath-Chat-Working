const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'); const exts = new Set(['.ts','.tsx','.js','.jsx']); const allow = new Set(['design/tokens.ts']); let bad = [];
(function walk(dir){ for(const n of fs.readdirSync(dir)){ const p=path.join(dir,n), rel=path.relative(ROOT,p).replace(/\\/g,'/'), s=fs.statSync(p);
  if(s.isDirectory()){ if(!rel.startsWith('node_modules') && !rel.startsWith('.expo')) walk(p); }
  else if(exts.has(path.extname(p)) && !allow.has(rel)){ const src=fs.readFileSync(p,'utf8'); if(/#[0-9a-fA-F]{3,8}\b/.test(src)) bad.push(rel); } } })(ROOT);
if(bad.length){ console.error('❌ Raw hex colors found (use design/tokens.ts):'); bad.forEach(f=>console.error(' -',f)); process.exit(1); } else { console.log('✅ No raw hex colors detected.'); }