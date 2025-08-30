const esbuild = require('esbuild');
const fs = require('fs-extra');
const { exec } = require('child_process');
const tsconfigPaths = require('./esbuild-tsconfig-paths.cjs');

(async () => {
  try {
    // 1. Clean dist directory
    await fs.remove('dist');
    console.log('Cleaned dist directory.');

    // 2. Copy static files
    await fs.copy('public', 'dist');
    await fs.copy('src/sidepanel/index.html', 'dist/sidepanel/index.html');
    console.log('Static files copied.');

    // 3. Run PostCSS
    await new Promise((resolve, reject) => {
      exec('npx postcss src/sidepanel/index.css -o dist/sidepanel/index.css', (err, stdout, stderr) => {
        if (err) {
          console.error('Error running postcss:', stderr);
          reject(err);
          return;
        }
        console.log('PostCSS processed successfully.');
        resolve(stdout);
      });
    });

    // 4. Build JS/TS/TSX
    const result = await esbuild.build({
      entryPoints: {
        'background/index': 'src/background/index.ts',
        'sidepanel/index': 'src/sidepanel/main.tsx',
      },
      bundle: true,
      outdir: 'dist',
      sourcemap: false,
      minify: true,
      define: {
        'process.env.NODE_ENV': '"production"',
      },
      plugins: [tsconfigPaths()],
    });

    if (result.errors.length > 0) {
      console.error('esbuild failed:', result.errors);
      process.exit(1);
    }

    console.log('esbuild completed successfully.');

  } catch (err) {
    console.error('Build script failed:', err);
    process.exit(1);
  }
})();