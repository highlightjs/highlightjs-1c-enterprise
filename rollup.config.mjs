import { createRequire } from 'module';
import terser from '@rollup/plugin-terser';

const require = createRequire(import.meta.url);
const hljsVersion = require('highlight.js/package.json').version;
const banner = `/*! \`1c-enterprise\` grammar built and tested with Highlight.js ${hljsVersion} */\n`;

// One config, two passes: plain `rollup -c` writes the readable assets,
// `rollup -c --environment MINIFY:1` writes the .min pair. The build script
// chains both: "rollup -c && rollup -c --environment MINIFY:1"
const MINIFY = !!process.env.MINIFY;
const ext = MINIFY ? '.min' : '';

export default {
  input: 'src/languages/1c-enterprise.js',
  output: [
    {
      // Pure ES module — the v12/npm asset. No side effects; consumers
      // register explicitly (or via <script type="module"> + register).
      file: `dist/1c-enterprise${ext}.js`,
      format: 'es',
      banner
    },
    {
      // CommonJS — THE self-registering asset: the footer runs on require,
      // so `require('highlightjs-1c-enterprise')` yields a registered grammar.
      file: `dist/1c-enterprise${ext}.cjs`,
      format: 'cjs',
      exports: 'default',
      banner,
      footer: 'require("highlight.js").registerLanguage("1c-enterprise", module.exports);'
    }
  ],
  plugins: MINIFY ? [terser()] : []
};