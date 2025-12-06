import esbuild from 'esbuild';

esbuild
  .build({
    entryPoints: ['./tracker-client/src/index.ts'],
    bundle: true,
    outfile: './dist/tracker-client/tracker.js',
    format: 'iife',
    target: 'es2017',
    minify: false,
    sourcemap: false,
  })
  .catch(() => process.exit(1));
