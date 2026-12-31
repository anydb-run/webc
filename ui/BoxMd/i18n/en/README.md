# Reading Markdown in a Modal

Run `webc add BoxMd` to display user agreements, help documents, and informational pages. Pass a Markdown file URL when invoking it.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` reuses [Box](https://webc.site/zh/ui/Box) and [Md](https://webc.site/zh/ui/Md). By default, it mounts to the page's root node and restores the original focus when closed; `await BoxMd(url)` returns `false`. The dialog is for reading only, and closing it does not submit a consent record.

- When opening, load the reading interface and the main text in parallel, sharing a single loading prompt. On subsequent opens, reuse the interface module and fetch the main text again.
- The component requests the document URL using `GET`, and the server returns the Markdown text directly on success. The component reads the body via `Response.text()`; a retry button is displayed if a network error occurs or the response is non-2xx.
- The `$LANG` in the URL is replaced with the current language, e.g., `/legal/zh/terms.md`. Switching languages inside the modal triggers a reload, and the previous request is aborted.
- The first H1 heading in the document is displayed above the body content. Relative links and images are resolved against the document's directory.
- The modal occupies at most 76% of the viewport height; the body scroll area occupies at most 68%. Short documents shrink to fit their content, while long documents scroll via a virtual scrollbar from [Scroll](https://webc.site/zh/ui/Scroll), supporting drag, wheel, and touch.
- When the popup opens, immediately display [Load](https://webc.site/zh/ui/Load), then request the document and load, render, and scroll the components as needed. If loading fails, you can retry. Pressing `Esc` only closes the topmost popup. For manual closure, use the named export `mdDialog(url, dom?)`, which returns `[result, close]`. Call `close()` to close the popup, and use `await result` to wait for the popup to finish.
