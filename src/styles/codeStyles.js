const { minifier } = require('../helpers').default

/**
 * Code in two looks, GitHub and VS Code, switched for the whole course by the
 * tabs over every code box (components/code-theme-tabs.js).
 *
 * highlight.js (public/highlight.min.js) marks the tokens once; a look is only
 * a set of colours. They are custom properties on the root, chosen by
 * <html data-code-theme="github | vscode">, because custom properties are
 * inherited into shadow trees — the spoilers and the test cards follow the
 * switch without being told.
 *
 * GitHub is the light theme of github.com. VS Code is Dark Modern, the theme
 * the editor opens with. highlight.js does not tell a control keyword (return)
 * from a declaring one (var), nor mark plain variables, so VS Code's look is
 * close rather than exact.
 *
 * Rainbow did this before, with a dozen patterns of our own on top. It did not
 * know where a string ends — a keyword that took the space before a quote hid
 * the string from it — and #private was a comment to it.
 */
const palettes = `
:root {
  --code-bg: #ffffff;
  --code-fg: #24292e;
  --code-shadow: #00000050;
  --hl-keyword: #d73a49;
  --hl-title: #6f42c1;
  --hl-class: #6f42c1;
  --hl-constant: #005cc5;
  --hl-literal: #005cc5;
  --hl-name: #24292e;
  --hl-call: #6f42c1;
  --hl-string: #032f62;
  --hl-built-in: #e36209;
  --hl-comment: #6a737d;
  --hl-tag: #22863a;
  --hl-attr: #005cc5;
  --hl-property: #24292e;
  --hl-params: #24292e;
  --hl-regexp: #032f62;
  --hl-punctuation: #24292e;
  --code-tab-accent: #fd8c73;
  --code-tab-icon: #24292e;
}

:root[data-code-theme="vscode"] {
  --code-bg: #1f1f1f;
  --code-fg: #cccccc;
  --code-shadow: #00000080;
  --hl-keyword: #569cd6;
  --hl-title: #dcdcaa;
  --hl-class: #4ec9b0;
  --hl-constant: #b5cea8;
  --hl-literal: #569cd6;
  --hl-name: #9cdcfe;
  --hl-call: #dcdcaa;
  --hl-string: #ce9178;
  --hl-built-in: #4ec9b0;
  --hl-comment: #6a9955;
  --hl-tag: #569cd6;
  --hl-attr: #9cdcfe;
  --hl-property: #9cdcfe;
  --hl-params: #9cdcfe;
  --hl-regexp: #d16969;
  --hl-punctuation: #808080;
  --code-tab-accent: #0078d4;
  --code-tab-icon: #3794ff;
}
`

export const githubTheme = `
pre { background-color: var(--code-bg); color: var(--code-fg); }
.hljs { color: var(--code-fg); background: transparent; }
.hljs-doctag, .hljs-keyword, .hljs-meta .hljs-keyword, .hljs-template-tag,
.hljs-template-variable, .hljs-type, .hljs-variable.language_ { color: var(--hl-keyword); }
.hljs-title, .hljs-title.function_ { color: var(--hl-title); }
.hljs-title.class_, .hljs-title.class_.inherited__ { color: var(--hl-class); }
.hljs-meta, .hljs-number, .hljs-variable,
.hljs-selector-attr, .hljs-selector-class, .hljs-selector-id { color: var(--hl-constant); }
.hljs-literal { color: var(--hl-literal); }
.hl-name { color: var(--hl-name); }
.hl-call { color: var(--hl-call); }
.hljs-attr, .hljs-attribute { color: var(--hl-attr); }
.hljs-property { color: var(--hl-property); }
.hljs-params { color: var(--hl-params); }
.hljs-operator { color: var(--hl-constant); }
.hljs-meta .hljs-string, .hljs-string { color: var(--hl-string); }
.hljs-regexp { color: var(--hl-regexp); }
.hljs-built_in, .hljs-symbol { color: var(--hl-built-in); }
.hljs-code, .hljs-comment, .hljs-formula { color: var(--hl-comment); }
.hljs-name, .hljs-quote, .hljs-selector-pseudo, .hljs-selector-tag { color: var(--hl-tag); }
.hljs-tag { color: var(--hl-punctuation); }
.hljs-subst { color: var(--code-fg); }
.hljs-section { color: var(--hl-constant); font-weight: 700; }
.hljs-emphasis { font-style: italic; }
.hljs-strong { font-weight: 700; }
code-theme-tabs + pre, .code-head + pre { margin-top: 0 !important; }
.code-head { display: flex; justify-content: space-between; align-items: flex-end; margin: 16px 0 0; }
.code-head .bordered { box-sizing: border-box; height: 52px; padding: 0 16px 24px; margin: 0 0 -24px; align-items: center; }
.code-head .bordered b { line-height: 1; margin-top: 4px; }
`

const monospace = `ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace`

/** The palettes and the lesson's code boxes, in the document. */
export const pageCodeStyles = minifier(`
${palettes}
pre {
  position: relative;
  box-shadow: 0 0 4px var(--code-shadow);
  margin: 8px 8px 16px 0px;
  padding: 12px;
  overflow-x: auto;
  word-wrap: break-word;
  font-family: ${monospace};
}

code {
  font-family: ${monospace};
  font-size: 14px;
  line-height: 1.8;
}
${githubTheme}
`)

/** The same boxes inside a shadow tree, with the console output a spoiler can hold. */
const rawSource = `
pre {
  position: relative;
  box-shadow: 0 0 4px var(--code-shadow, #0005);
  border: solid 24px transparent;
  border-top-width: 4px;
  border-bottom-width: 16px;
  margin: 24px 8px 24px 8px;
  padding: 0 4px 12px 0;
  overflow: auto;
  font-family: ${monospace};
}

code {
  font-family: ${monospace};
  font-size: 14px;
  line-height: 1.8;
}
${githubTheme}
.black .console-func-symbol:before {
  content: 'ƒ';
  color: #f74;
}
.black .console-collapsed:before {
  content: '►';
  color: #ddd;
}
.black .console-expanded:before {
  content: '▼';
  color: #ddd;
}
.black .console-calculated:before {
  content: '(...)';
  color: #ddd;
}

.black .console-keys {
  color: #7af;
}

.black .console-values {
  color: #a9f;
}

.black .console-prototype {
  color: #aaa;
}

.black .console-prototype-value {
  color: #eee;
}
`

export const codeStyles = minifier(rawSource)
