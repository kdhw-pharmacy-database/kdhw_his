const fs = require('fs');
const path = require('path');

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === '.next') continue;
      walk(p, out);
    } else if (entry.isFile() && (p.endsWith('.ts') || p.endsWith('.tsx'))) {
      out.push(p);
    }
  }
  return out;
}

const roots = [
  path.join(__dirname, '..', 'app'),
  path.join(__dirname, '..', 'lib'),
];

const allFiles = [];
for (const r of roots) walk(r, allFiles);

// Skip backup files
const files = allFiles.filter(
  (f) =>
    !f.includes('page copy.tsx') &&
    !f.includes('page backup.tsx') &&
    !f.includes('node_modules')
);

let updated = 0;
const changedFiles = [];

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  const originalContent = content;

  // Pattern 1: `const projectId = await getCookie('projectId');`
  content = content.replace(
    /\s*const projectId = await getCookie\('projectId'\);\s*\n/g,
    '\n'
  );

  // Pattern 2: `const proj = await getCookie('projectId');`  (used in villages routes)
  content = content.replace(
    /\s*const proj = await getCookie\('projectId'\);\s*\n/g,
    '\n'
  );

  // Pattern 3: `const donorId = await getCookie('donorId');`
  content = content.replace(
    /\s*const donorId = await getCookie\('donorId'\);\s*\n/g,
    '\n'
  );

  // Pattern 4: `const projectId = (await getCookie('projectId')) + '';`
  content = content.replace(
    /\s*const projectId = \(await getCookie\('projectId'\)\) \+ '';\s*\n/g,
    '\n'
  );

  // Pattern 5: `const donorId = (await getCookie('donorId')) + '';`
  content = content.replace(
    /\s*const donorId = \(await getCookie\('donorId'\)\) \+ '';\s*\n/g,
    '\n'
  );

  // Pattern 6: Remove project filter from where clauses (multi-line)
  // Match: projectId ? { anProject: projectId } : undefined,
  content = content.replace(
    /\s*projectId \? \{ \w+Project: projectId \} : undefined,\s*\n/g,
    '\n'
  );

  // Pattern 7: Remove donor filter from where clauses
  content = content.replace(
    /\s*donorId \? \{ \w+Donor: donorId \} : undefined,\s*\n/g,
    '\n'
  );

  // Pattern 8: Remove access checks like:
  // if ((await getCookie('projectId')) !== 'P-990')
  //   return <NotAuthorized></NotAuthorized>;
  content = content.replace(
    /\s*if \(\(await getCookie\('projectId'\)\) !== 'P-990'\)\s*\n\s*return <NotAuthorized><\/NotAuthorized>;\s*\n/g,
    '\n  // Project access check removed (was: cookie-based projectId === P-990)\n'
  );

  if (content !== originalContent) {
    fs.writeFileSync(file, content, 'utf8');
    const rel = path.relative(process.cwd(), file);
    changedFiles.push(rel);
    updated++;
  }
}

console.log(`Updated ${updated} file(s):`);
for (const f of changedFiles) console.log(`  ${f}`);
