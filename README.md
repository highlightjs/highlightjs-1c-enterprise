# 1C:Enterprise - a language grammar for highlight.js

![version](https://badgen.net/npm/v/highlightjs-1c-enterprise) ![license](https://badgen.net/badge/license/MIT/blue)
![install size](https://badgen.net/packagephobia/install/highlightjs-1c-enterprise) ![minified size](https://badgen.net/bundlephobia/min/highlightjs-1c-enterprise)

## Usage

The ES modules are the canonical build. The CJS files are an optional extra for
Highlight.js v11. Install the package from npm, or copy the files you need from
`dist/` into your project. See the
[language contribution guide](https://highlightjs.readthedocs.io/en/latest/language-contribution.html).

| File | Format | Use |
|---|---|---|
| `dist/1c-enterprise.js`, `dist/1c-enterprise.min.js` | ES module | default export is the grammar; you register it |
| `dist/1c-enterprise.cjs`, `dist/1c-enterprise.min.cjs` | CommonJS | v11: registers itself on the global `hljs` |

### ES modules

With npm:

```javascript
import hljs from 'highlight.js';
import enterprise from 'highlightjs-1c-enterprise';

hljs.registerLanguage('1c-enterprise', enterprise);
```

In the browser, with files copied into your project:

```html
<script type="module">
  import hljs from '/assets/highlight.min.js';
  import enterprise from '/assets/1c-enterprise.min.js';

  hljs.registerLanguage('1c-enterprise', enterprise);
  hljs.highlightAll();
</script>
```

### Highlight.js v11 (CJS)

The CJS files register the grammar as soon as they load, and export nothing.
The global `hljs` must exist first.

With script tags, copy `dist/1c-enterprise.min.cjs` into your project. Your server must
send `.cjs` files as JavaScript; some do not by default.

```html
<script src="/assets/highlight.min.js"></script>
<script src="/assets/1c-enterprise.min.cjs"></script>
<script>hljs.highlightAll();</script>
```

With `require()`:

```javascript
globalThis.hljs = require('highlight.js');
require('highlightjs-1c-enterprise');
```

`hljs.registerLanguage('1c-enterprise', require('highlightjs-1c-enterprise'))` does not work, because
`require()` returns `{}`.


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
