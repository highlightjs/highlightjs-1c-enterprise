# 1C:Enterprise - a language grammar for highlight.js

![version](https://badgen.net/npm/v/highlightjs-1c-enterprise) ![license](https://badgen.net/badge/license/MIT/blue)
![install size](https://badgen.net/packagephobia/install/highlightjs-1c-enterprise) ![minified size](https://badgen.net/bundlephobia/min/highlightjs-1c-enterprise)

## Usage

Four dist artifacts ship from one grammar source, per the
[language contribution guide](https://highlightjs.readthedocs.io/en/latest/language-contribution.html):

* `dist/1c-enterprise.js` / `dist/1c-enterprise.min.js` — pure ES modules
  (default export: the grammar function; you register it).
* `dist/1c-enterprise.cjs` / `dist/1c-enterprise.min.cjs` — CommonJS,
  **self-registering**: requiring the package registers `1c-enterprise`
  against the existing `hljs` global and exports nothing — the classic CDN
  asset's contract, carried into a require()-able module. It never loads
  highlight.js itself.

### ESM — import and register

The v12-native path. Import the ESM artifact and register it with your
highlight.js instance:

```javascript
import hljs from 'highlight.js';  // or any highlight.js ESM build
import enterprise from 'highlightjs-1c-enterprise';

hljs.registerLanguage('1c-enterprise', enterprise);
hljs.highlightAll();
```

In the browser, load both files as modules (the contribution guide carries
the canonical v12 snippet):

```html
<script type="module">
  import hljs from "https://cdn.example.com/highlight.min.js";
  import enterprise from "https://unpkg.com/highlightjs-1c-enterprise/dist/1c-enterprise.min.js";

  hljs.registerLanguage("1c-enterprise", enterprise);
  hljs.highlightAll();
</script>
```

### CJS — require()

The CommonJS artifact is the classic CDN asset's contract carried into a
require()-able module — it registers and exports nothing:

```javascript
require('highlightjs-1c-enterprise');  // registers 1c-enterprise
```

It assumes your core is already present as an `hljs` global — the classic
load-order rule carries over: core first, grammar second (in Node, assign
`global.hljs` before requiring). `require()` returns `{}` by design, just
like evaluating the old script-tag asset did: the grammar is registered on
the global, not handed back.

The legacy self-registering script-tag asset (`1c-enterprise.min.js` as an
IIFE) is no longer shipped; the browser snippet above replaces it.


## License

Released under the MIT License. See [LICENSE][1] file for details.

### Author(s)

maniac <> and other contributors

### Maintainer

Josh Goebel <hello@joshgoebel.com>


## Links

- The official site for the Highlight.js library is <https://highlightjs.org/>.
- The Highlight.js GitHub project: <https://github.com/highlightjs/highlight.js>
- Learn more about 1C:Enterprise: <https://1c-dn.com/1c_enterprise/what_is_1c_enterprise/>

[1]: https://github.com/highlightjs/highlightjs-1c-enterprise/blob/main/LICENSE
