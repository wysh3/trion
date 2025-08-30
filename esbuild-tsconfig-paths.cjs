const { resolve } = require('path');
const fs = require('fs');
const { readFileSync } = require('fs');

const tsconfigPaths = ({ tsconfigPath = './tsconfig.json', absolute = true } = {}) => ({
  name: 'tsconfig-paths',
  setup(build) {
    const { baseUrl, paths } = JSON.parse(readFileSync(tsconfigPath, 'utf8')).compilerOptions;

    const filters = [];
    const resolvers = [];

    for (const p in paths) {
      filters.push(new RegExp(`^${p.replace('*', '(.*)')}$`));
      resolvers.push(
        absolute
          ? resolve(baseUrl, paths[p][0].replace('*', '$1'))
          : `${baseUrl}/${paths[p][0].replace('*', '$1')}`
      );
    }

    build.onResolve({ filter: new RegExp(filters.map(f => f.source).join('|')) }, args => {
      const filter = filters.find(f => f.test(args.path));
      let resolver = resolvers[filters.indexOf(filter)];
      resolver = args.path.replace(filter, resolver);

      const extensions = ['.ts', '.tsx', '.js', '.jsx', '.json'];
      for (const ext of extensions) {
        try {
          if (fs.statSync(resolver + ext).isFile()) {
            return { path: resolver + ext };
          }
        } catch (e) {
          // ignore
        }
      }

      return { path: resolver };
    });
  },
});

module.exports = tsconfigPaths;