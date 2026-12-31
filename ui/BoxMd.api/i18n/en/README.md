# Read Markdown documents by language

Create a loading callback at the site entry point and pass it to the reading modal or registration form.

```js
const termsLoad = markdown('/legal/$LANG/terms.md')
await BoxMd(termsLoad)
```

- `termsLoad(lang, signal)` replaces `$LANG` in the address with the current language, reads the main content via [net](https://webc.site/zh/ui/net), and returns `[document address, Markdown text]`.
- Requests that fail will throw an error. When switching languages or closing the modal, the modal should abort the request.
