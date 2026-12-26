# Global Command Palette Search Component

A circular frosted glass search button paired with a pop-up filter panel, supporting the `/` and `Cmd+K` shortcuts, automatic non-refresh updates to the search data source when switching languages, keyboard up/down selection, and adaptive layout for mobile soft keyboards.

## Key Integration Points

Open the panel to start typing. The component loads both the search list module and the data simultaneously. It displays `Load` while waiting, and allows retrying if loading fails. When a result is selected, `onPick(item)` receives the full entry, and the application decides how to navigate. If you only want to open the panel once, call `searchOpen` and save the close function it returns.

## Usage Example

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

If the data comes from a component dictionary, you can initialize directly within the dictionary callback. When the language changes, re-call `init`; open panels will refresh results with the new list, preserving the search term.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

When closing the page, first call `un_i18n()` to unsubscribe from external subscriptions, then call `unmount()` to close the panel and release the shortcut keys.

## Parameters and Exports

- Call `Search(dom, pop_dom, onPick?)` to mount the search button and shortcut key, returning `[init, unmount]`. Use `init(sourceGet)` to set or swap the loading function.
- Named export `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: directly pops up the search panel and returns the close function
- `sourceGet(lang, signal)` accepts a language code and an optional cancellation signal, returning an array of entries or a Promise that resolves to that array. Each entry is `[name, brief, href?]`, representing the name, brief description, and an optional link, respectively. An empty array `[]` is returned when no results are found. Switching languages, changing the data source, or closing the panel will cancel the previous signal, and any delayed results will not overwrite the new list.
- `onPick(item)` receives the full selected entry; no return value is needed. The panel closes immediately after the component calls it.
