// Optional syntax pass: run after installing the project's dependencies.
async function main() {
  const { default: ts } = await import('typescript');
  const fs = await import('node:fs');
  const path = await import('node:path');
  let count = 0;
  const errors = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(file);
      else if (/\.(tsx?|mts)$/.test(file)) {
        count++;
        const source = fs.readFileSync(file, 'utf8');
        const sf = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);
        for (const e of sf.parseDiagnostics) {
          errors.push(file + ': ' + ts.flattenDiagnosticMessageText(e.messageText, ' '));
        }
      }
    }
  }
  for (const dir of ['app', 'components', 'data', 'lib', 'tests']) walk(dir);
  console.log(`${count} TypeScript sources parsed; ${errors.length} syntax errors.`);
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
  }
}
main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
