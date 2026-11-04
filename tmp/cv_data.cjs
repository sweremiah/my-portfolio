const fs = require('fs');
const ts = require('typescript');
const vm = require('vm');
const source = fs.readFileSync('data/portfolio.ts', 'utf8');
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
const context = { exports: {} };
vm.runInNewContext(js, context);
fs.writeFileSync('tmp/cv_data.json', JSON.stringify(context.exports));
