# Multilingual Switch Button and Virtual Scroll Selection Pop-up

Integrate the `@i18n.site/lang` language list with `Box` and `Scroll` to provide a language-switching experience without page refresh.

After clicking the button, `Load` appears first, followed by the language list and scroll component. You can close it during loading, and retry within the pop-up if loading fails.

## Key Integration Points

The custom app entry point first imports and calls `init(lang_li, from_lang, initial)` from `ui/$i18n/_.js`. `I18n(dom)` uses the runtime language list by default. Specifying `code_li` narrows the scope. Upon selection, the component first calls `setLang(code)`, then invokes the optional `onPick(code)`, which is a suitable place to update the URL.

## Usage Example

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## API Description

- Default export `I18n(dom, code_li, pop_dom, onPick)`: Mounts the language icon button and returns `unmount()`.
- The named export `i18nOpen(pop_dom, code_li, onPick, onClose)` opens the language selection window directly and returns a close function. Example: `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
