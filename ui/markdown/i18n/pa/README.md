# markdown ਸਿਫ਼ਰ ਰੈਗੂਲਰ-ਐਕਸ਼ਨ ਸਟੇਟ ਮਸ਼ੀਨ Markdown ਪਾਰਸਰ

ਸ਼ੁੱਧ JS ਸਟੇਟ ਮਸ਼ੀਨ ਰਾਹੀਂ ਲਾਗੂ ਕੀਤਾ CommonMark / GFM / Frontmatter / Math Markdown ਪਾਰਸਰ ਅਤੇ HTML ਕੰਪਾਈਲਰ, ਮੁੱਖ ਪਾਰਸਿੰਗ ਕੋਡ ਵਿੱਚ ਸਿਫ਼ਰ ਰੈਗੂਲਰ-ਐਕਸ਼ਨ, ਅੰਦਰੂਨੀ ਸਮਾਨ-ਰੂਪੀ HTML ਸੁਰੱਖਿਆ ਫਿਲਟਰ ਅਤੇ ਲੋੜ ਅਨੁਸਾਰ ਡਾਇਨਾਮਿਕ ਤੌਰ 'ਤੇ `ui/math` ਨੂੰ ਇੰਪੋਰਟ ਕਰਕੇ ਫਾਰਮੂਲੇ ਰੈਂਡਰ ਕਰਦਾ ਹੈ।

## ਵਰਤੋਂ

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// ਅਸਿੰਕਰਨਸ ਰੈਂਡਰਿੰਗ: ਗਣਿਤਕ ਫਾਰਮੂਲਾ ਪਤਾ ਲੱਗਣ 'ਤੇ ਹੀ ui/math ਅਤੇ WOFF2 ਫੌਂਟ ਡਾਇਨਾਮਿਕ ਤੌਰ 'ਤੇ ਲੋਡ ਹੁੰਦੇ ਹਨ
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// ਸਿੰਕਰਨਸ ਪਾਰਸਿੰਗ ਅਤੇ ਰੈਂਡਰਿੰਗ
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ

- ਸਿਫ਼ਰ ਰੈਗੂਲਰ-ਐਕਸ਼ਨ ਵਾਲੀ ਸ਼ੁੱਧ ਕੈਰੈਕਟਰ-ਆਧਾਰਿਤ ਸਟੇਟ ਮਸ਼ੀਨ, ਬ੍ਰਾਊਜ਼ਰ, Node ਅਤੇ Bun ਨਾਲ ਅਨੁਕੂਲ
- Frontmatter ਦਾ ਸਮਰਥਨ (ਕੇਵਲ `tag`, `date`, `author`, `publish` ਪਛਾਣੇ ਜਾਂਦੇ ਹਨ; ਸਾਰੇ ਵਿਕਲਪਿਕ ਹਨ; `tag: #a #b` ਜਾਂ ਸੂਚੀ ਰੂਪ ਵਿੱਚ, `publish: false` ਵਾਲੇ ਪੰਨਿਆਂ ਨੂੰ ਬਿਲਡ ਕਰਦੇ ਸਮੇਂ ਸਿੱਧਾ ਛੱਡ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ, ਸਿਰਲੇਖ ਲਈ ਕੇਵਲ ਪਹਿਲਾ H1 ਲਿਆ ਜਾਂਦਾ ਹੈ), GFM ਸਾਰਣੀਆਂ, ਟਾਸਕ ਚੈੱਕਬਾਕਸ, GitHub Alert ਕੋਟ ਬਲਾਕ, ਸਿਰਲੇਖ ਐਂਕਰ TOC
- ਅੰਦਰੂਨੀ ਸਮਾਨ-ਰੂਪੀ ਸਟੇਟ ਮਸ਼ੀਨ XSS ਫਿਲਟਰ (`javascript:`, `vbscript:`, ਗੈਰ-ਤਸਵੀਰ `data:`, ਅਤੇ ਖ਼ਤਰਨਾਕ ਟੈਗ/ਇਵੈਂਟਾਂ ਨੂੰ ਰੋਕਦਾ ਹੈ)
- ਕੀਮਤ `$100` ਅਤੇ ਇੰਲਾਈਨ ਫਾਰਮੂਲੇ `$E=mc^2$` / `$$...$$` ਵਿੱਚ ਆਪਣੇ ਆਪ ਫ਼ਰਕ ਕਰਦਾ ਹੈ, ਅਤੇ ਲੋੜ ਅਨੁਸਾਰ `../math/_.js` ਨੂੰ ਡਾਇਨਾਮਿਕ ਤੌਰ 'ਤੇ ਇੰਪੋਰਟ ਕਰਦਾ ਹੈ
