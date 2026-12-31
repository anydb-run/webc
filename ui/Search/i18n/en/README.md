# Global Command Palette Search Component

A circular frosted glass search button paired with a pop-up filter panel, supporting the `/` and `Cmd+K` shortcuts, automatic non-refresh updates to the search data source when switching languages, keyboard up/down selection, and adaptive layout for mobile soft keyboards.

## Key Integration Points

Open the panel to start typing. The component loads the list module and data in parallel, displaying `Load` while waiting. If loading fails, you can retry. Switching sources preserves the input and cancels the old request. Once the module is ready and the data is returned synchronously, the results are updated directly. When a result is selected, `onPick(item)` receives the complete entry, and the application decides how to navigate. To open the panel only once, call `searchOpen` and save the close function it returns.

## Full-text search

Use `Search/fullBox.js` to search titles, paths, and body text on a per-article basis. Input is case-insensitive. The browser tokenizes only plain query terms, preserving code, paths, and punctuation. When the browser does not support tokenization, terms are split on whitespace.

- When searching `对象 存储`, results are displayed in tiers: consecutive matches first, then lines containing all terms, and finally lines containing only some terms. Within the same tier, matched article titles and section titles are shown first.
- Searching `"对象存储"` requires the full phrase to be present. Chinese double quotes are supported, and spaces and punctuation inside the phrase are matched literally.
- Searching `对象 -S3` skips lines that contain `S3`. You can also use `-"临时 文件"` to exclude a phrase. At least one positive search term is required.

Each article shows three lines by default; multiple hits on the same line count as one. Expanding adds up to twenty lines at a time. Clicking a title opens the article; clicking a matched line scrolls to the body text. Up and down arrows select, left and right arrows expand or collapse, and Enter confirms. When using a right-to-left language, the left and right arrow directions are reversed.

The site's `SIDE_SEARCH` provides a `[out, title, load, cached]` list. Each item's `load(signal)` returns the body HTML from the page JSON. The search reads text from paragraphs and code blocks, reusing the section anchors already present in the body. `onPick(row, query)` receives the matched item and the original query. When a body line is selected, `row.index` is the zero-based index of the non-blank line; pass it to `highlightSet` to navigate to that location.

The site provides `rulesOf(lang)` as the last argument to `SearchFull`, which determines the hint title, examples, descriptions, and their order for each language. Each entry is, in sequence, the actual query, the rule name, and a brief description. Clicking a full row fills in the example and searches. Omitting this function hides the examples. The following assumes `dict` is the site's multilingual dictionary.

```js
SearchFull(trigger, overlay, loadManifest, onPick, {
  rulesOf: (lang) => {
    const t = dict[lang]
    return [
      t.usage,
      [
        [t.example, t.auto, t.auto_hint],
        ['"' + t.phrase + '"', t.exact, t.exact_hint],
        [t.example + ' -' + t.excluded, t.exclude, t.exclude_hint]
      ]
    ]
  }
})
```

`badgeOf(out)` returns the category displayed before the title. `summaryLabel(articles, lines)` returns the summary text; `actionLabel(remaining)` returns the expand label, or the collapse label when the remaining line count is zero.

After opening the panel, titles and paths are matched first, then cached body text is read, and the remaining pages are loaded concurrently. As each body becomes ready, it is matched against the current input immediately. Diagonal stripes in the progress bar indicate waiting, while the filled portion shows the processed ratio. When reduced motion is enabled, only the fill is updated. Closing the panel or switching language cancels the current search; page navigation that is using the same data can continue.

Production sites cache page JSON in the `page` table under `webc-page:<language>` for each language. Navigation and search share the same content addresses, so cached pages do not need to be downloaded again. When republishing, changed pages use new addresses, and the search clears invalid records when reading the manifest. If the browser disables the local database, pages are requested directly. Development mode uses an in-memory cache that is cleared with hot updates, while offline packages read built-in pages.

If loading a single page fails, the remaining results are retained. If the search module fails to load, the popup is closed. Sites report network errors via message prompts; components do not retry on their own.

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
