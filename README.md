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
  against the existing `hljs` global — the same assumption the classic built
  assets made. The footer never loads highlight.js itself.

### Node or any build system

```javascript
// CommonJS: requiring registers the grammar against the existing hljs global
require('highlightjs-1c-enterprise');

// ESM: import and register explicitly
import hljs from 'highlight.js';
import enterprise from 'highlightjs-1c-enterprise';
hljs.registerLanguage('1c-enterprise', enterprise);
hljs.highlightAll();
```

### Browser / static sites

The legacy self-registering script-tag asset (`1c-enterprise.min.js` as an
IIFE) is no longer shipped. Load the ESM artifact as a module instead:

```html
<script type="module">
  // Core import: any highlight.js ESM build / CDN URL — the contribution
  // guide carries the canonical v12 snippet.
  import enterprise from "https://unpkg.com/highlightjs-1c-enterprise/dist/1c-enterprise.min.js";
  hljs.registerLanguage("1c-enterprise", enterprise);
  hljs.highlightAll();
</script>
```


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
