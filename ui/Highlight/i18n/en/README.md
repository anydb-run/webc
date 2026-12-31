# Text Highlighting

Use the browser's native selection highlight to mark matching content. Existing code coloring and event bindings are preserved, and no extra tags are inserted into the page.

## API

- `highlightSupported()` checks whether the browser supports native highlighting.
- `highlightSet(root, query, name = 'search-hit', selected = -1)` applies the tokenization, quotation, and exclusion rules of full-text search, ignoring case, and returns the number of highlighted matches. Returns `0` if the browser does not support it.
- `highlightClear(name = 'search-hit')` clears the selection with the given name.

Queries can span links, emphasis, and inline code within a paragraph but cannot cross paragraph boundaries. The search panel and body text use different selection names; closing the panel preserves the body highlights.

When `selected` is specified, scrolls the match position in the corresponding row to the upper third of the viewport and highlights it with a distinct color. Row numbers start at zero, skipping empty rows. The root node should be the body container corresponding to the search.
