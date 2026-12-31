# Searchable Country or Region Selector

Expand the list to select directly, or type the name in the current language, English name, two-letter region code, or phone country code to filter. Use arrow keys and Enter to confirm, Esc to cancel. The input displays the localized name; the callback returns a stable two-letter region code.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` infers the initial region based on the current UI language by default. When the language switches, the selected option and in-progress search term are preserved.
- `input` is a native input element. `getVal()` returns the confirmed region code. `isEditing()` indicates an active search.
- `setVal(code, notify = false)` updates the selection without triggering the callback by default. `unmount()` cleans up the node, listeners, and language subscription.
- The selector reuses the keyboard interaction and virtual scrollbar from [SelectSearch](https://webc.site/zh/ui/SelectSearch). It shares the [country](https://webc.site/zh/ui/country) data with [InputPhone](https://webc.site/zh/ui/InputPhone). Each region appears only once; regions sharing the same country code can be selected individually.
