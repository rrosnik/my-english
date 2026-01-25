const esbuild = require('esbuild');

esbuild.build({
  entryPoints: ['./src/index.ts'],
  outdir: '../../dist/microservices/auth',
  bundle: true,
  minify: true,
  sourcemap: true,

  platform: 'node',
  target: 'node20',
  tsconfig: './tsconfig.json',
});
