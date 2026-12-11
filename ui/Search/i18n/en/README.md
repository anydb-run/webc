# Global Command Palette Search Component

A circular frosted glass search button paired with a pop-up filter panel, supporting the `/` and `Cmd+K` shortcuts, automatic non-refresh updates to the search data source when switching languages, keyboard up/down selection, and adaptive layout for mobile soft keyboards.

## Usage Example

```js
// Option 1: Pass in a `(lang) => list loader` to automatically update data without refreshing when switching languages
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Option 2: Use `$i18n` to actively push the latest list (takes effect immediately while the panel is open)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parameters and Exports

- Default export `Search(dom, source, pop_dom, onPick)`: Mounts the search button and global shortcuts, returning `[setList, unmount]`
- Named export `searchOpen(pop_dom, source, onPick, onClose)`: Directly pops up the search panel and returns a close function
- `source`: Accepts either an array of `[name, brief, href?]` list items or a dynamic loading function `(lang) => list | Promise<list>`
