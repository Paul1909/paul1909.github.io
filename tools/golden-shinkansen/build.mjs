import esbuild from 'esbuild';
const out = process.argv[2] ?? 'out', entry = process.argv[3] ?? 'src/app.js';
const common = { bundle: true, format: 'esm', target: 'es2022', minify: !process.argv.includes('--dev'), legalComments: 'none', logLevel: 'warning' };
// three.js is bundled in, trimmed to the parts the ride uses
await esbuild.build({ ...common, entryPoints: [entry], outfile: `${out}/app.js` });
// the worker is a classic script: it bundles the few three.js constants it needs
await esbuild.build({ ...common, alias: { three: './src/three-stub.js' }, format: 'iife', entryPoints: ['src/worker.js'], outfile: `${out}/worker.js`, treeShaking: true });
