# markdown ਸਿਫ਼ਰ ਰੈਗੂਲਰ-ਐਕਸ਼ਨ ਸਟੇਟ ਮਸ਼ੀਨ Markdown ਪਾਰਸਰ

ਸ਼ੁੱਧ JS ਸਟੇਟ ਮਸ਼ੀਨ ਰਾਹੀਂ ਲਾਗੂ ਕੀਤਾ CommonMark / GFM / Frontmatter / Math Markdown ਪਾਰਸਰ ਅਤੇ HTML ਕੰਪਾਈਲਰ, ਮੁੱਖ ਪਾਰਸਿੰਗ ਕੋਡ ਵਿੱਚ ਸਿਫ਼ਰ ਰੈਗੂਲਰ-ਐਕਸ਼ਨ, ਅੰਦਰੂਨੀ ਸਮਾਨ-ਰੂਪੀ HTML ਸੁਰੱਖਿਆ ਫਿਲਟਰ ਅਤੇ ਲੋੜ ਅਨੁਸਾਰ ਡਾਇਨਾਮਿਕ ਤੌਰ 'ਤੇ `ui/math` ਨੂੰ ਇੰਪੋਰਟ ਕਰਕੇ ਫਾਰਮੂਲੇ ਰੈਂਡਰ ਕਰਦਾ ਹੈ।

## ਵਰਤੋਂ

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` ਅਤੇ `toHtml(md_text, opt)` ਇੱਕੋ ਰੈਂਡਰਿੰਗ ਵਿਕਲਪਾਂ ਨੂੰ ਸਾਂਝਾ ਕਰਦੇ ਹਨ। ਹਰ ਵਾਰ `mdOptions()` ਕਾਲ ਕਰਨ ’ਤੇ ਇੱਕ ਸੁਤੰਤਰ ਇੰਸਟੈਂਸ ਬਣਦਾ ਹੈ।

- `setBreaks`, `setStripH1`, `setHeadingIds`, `setExtBlank` ਕ੍ਰਮਵਾਰ ਲਾਈਨ ਬ੍ਰੇਕ, ਪਹਿਲੇ ਪੱਧਰ ਦੇ ਸਿਰਲੇਖ ਹਟਾਉਣਾ, ਸਿਰਲੇਖ ID ਬਣਾਉਣਾ ਅਤੇ ਬਾਹਰੀ ਲਿੰਕ ਨੂੰ ਨਵੀਂ ਵਿੰਡੋ ਵਿੱਚ ਖੋਲ੍ਹਣਾ ਨਿਯੰਤਰਿਤ ਕਰਦੇ ਹਨ।
- `setPrefix(href_prefix, src_prefix = '')` ਇੱਕ ਵਾਰ ਵਿੱਚ ਲਿੰਕ ਅਤੇ ਰਿਸੋਰਸ ਪ੍ਰੀਫਿਕਸ ਸੈੱਟ ਕਰਦਾ ਹੈ; ਜਦੋਂ ਰਿਸੋਰਸ ਪ੍ਰੀਫਿਕਸ ਖਾਲੀ ਹੋਵੇ, ਤਾਂ ਲਿੰਕ ਪ੍ਰੀਫਿਕਸ ਦੁਬਾਰਾ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ।
- `setHrefResolve(resolve)` ਇੱਕ ਕਸਟਮ ਲਿੰਕ ਪਾਰਸਿੰਗ ਫੰਕਸ਼ਨ ਸੈੱਟ ਕਰਦਾ ਹੈ, ਜਿਸਦਾ ਸਿਗਨੇਚਰ `resolve(raw, is_img)` ਹੈ; `is_img` ਇਮੇਜ ਪਤਿਆਂ ਨੂੰ ਵੱਖ ਕਰਦਾ ਹੈ। ਜੇ ਵਾਪਸੀ ਗੈਰ-ਖਾਲੀ ਸਟਰਿੰਗ ਹੋਵੇ, ਤਾਂ ਉਸਨੂੰ ਤਰਜੀਹ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ; ਜੇ ਖਾਲੀ ਮੁੱਲ ਵਾਪਸ ਕੀਤਾ ਜਾਵੇ, ਤਾਂ ਪ੍ਰੀਫਿਕਸ ਜੋੜਨ ’ਤੇ ਵਾਪਸ ਆਇਆ ਜਾਂਦਾ ਹੈ।
- `setMathRender(render)` ਫਾਰਮੂਲਾ ਰੈਂਡਰਿੰਗ ਫੰਕਸ਼ਨ ਸ਼ਾਮਲ ਕਰਦਾ ਹੈ, ਜਿਸਦਾ ਸਿਗਨੇਚਰ `render(tex, display)` ਹੈ; `display` ਸੱਚ ਹੋਣ ’ਤੇ ਬਲਾਕ-ਲੈਵਲ ਫਾਰਮੂਲੇ ਰੈਂਡਰ ਕੀਤੇ ਜਾਂਦੇ ਹਨ। ਜੇ ਛੱਡ ਦਿੱਤਾ ਜਾਵੇ, ਤਾਂ ਡਿਫਾਲਟ MathML ਵਾਪਸ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।
- `setMathFont(url)` ਐਸਿੰਕਰੋਨਸ ਰੈਂਡਰਿੰਗ ਦੌਰਾਨ ਲੋਡ ਕੀਤੀ ਜਾਣ ਵਾਲੀ ਫੌਂਟ ਸਟਾਈਲਸ਼ੀਟ ਦਾ ਪਤਾ ਨਿਰਧਾਰਤ ਕਰਦਾ ਹੈ; ਖਾਲੀ ਸਟਰਿੰਗ ਲੋਡਿੰਗ ਬੰਦ ਕਰਦੀ ਹੈ।
- `parse(md_text = '')` ਬਲਾਕ-ਲੈਵਲ AST, `meta` ਅਤੇ `has_math` ਵਾਪਸ ਕਰਦਾ ਹੈ। `mdBrief(md_text = '')` `[title, body, meta]` ਵਾਪਸ ਕਰਦਾ ਹੈ। `render(md_text = '', opt?)` ਅਤੇ `toHtml(md_text = '', opt?)` `{ html, title, desc, toc_li, meta, has_math }` ਵਾਪਸ ਕਰਦੇ ਹਨ।

## ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ

- ਸਿਫ਼ਰ ਰੈਗੂਲਰ-ਐਕਸ਼ਨ ਵਾਲੀ ਸ਼ੁੱਧ ਕੈਰੈਕਟਰ-ਆਧਾਰਿਤ ਸਟੇਟ ਮਸ਼ੀਨ, ਬ੍ਰਾਊਜ਼ਰ, Node ਅਤੇ Bun ਨਾਲ ਅਨੁਕੂਲ
- Frontmatter（ਸਿਰਫ਼ `tag`, `date`, `author`, `publish` ਦੀ ਪਛਾਣ ਕੀਤੀ ਜਾਂਦੀ ਹੈ, ਸਾਰੇ ਵਕਾਲੀ ਹੋ ਸਕਦੇ ਹਨ; `tag` ਵਿੱਚ `#a #b` ਜਾਂ ਲਿਸਟ ਲੇਖਣੀ ਦੀ ਆਗਿਆ ਹੈ; `publish: false` ਵਜੋਂ ਚਿੰਨ੍ਹਿਤ ਪੇਜ ਵਿਕਾਸ ਮੋਡ ਵਿੱਚ ਡਰਾਫਟ ਵਜੋਂ ਦਿਸਦੇ ਹਨ, ਪ੍ਰਕਾਸ਼ਨ ਬਿਲਡ ਵਿੱਚ ਛੱਡ ਦਿ
- ਅੰਦਰੂਨੀ ਸਮਾਨ-ਰੂਪੀ ਸਟੇਟ ਮਸ਼ੀਨ XSS ਫਿਲਟਰ (`javascript:`, `vbscript:`, ਗੈਰ-ਤਸਵੀਰ `data:`, ਅਤੇ ਖ਼ਤਰਨਾਕ ਟੈਗ/ਇਵੈਂਟਾਂ ਨੂੰ ਰੋਕਦਾ ਹੈ)
- ਕੀਮਤ `$100` ਅਤੇ ਇੰਲਾਈਨ ਫਾਰਮੂਲੇ `$E=mc^2$` / `$$...$$` ਵਿੱਚ ਆਪਣੇ ਆਪ ਫ਼ਰਕ ਕਰਦਾ ਹੈ, ਅਤੇ ਲੋੜ ਅਨੁਸਾਰ `../math/_.js` ਨੂੰ ਡਾਇਨਾਮਿਕ ਤੌਰ 'ਤੇ ਇੰਪੋਰਟ ਕਰਦਾ ਹੈ
