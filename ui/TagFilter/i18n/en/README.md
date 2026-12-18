# Dropdown selector for filtering cards by tag

Hydrate the server-rendered `.TagFilter` dropdown (the DOM structure of `ui/Select`) into an interactive `Select`. After a tag is selected, hide any `.TlCard` elements that don't match within the scope, as well as any `.TlYear` elements with no visible cards.

## Key Integration Points

Pass the root node that contains both the filter bar and the timeline cards to `tagFilter(scope)`. The filter only affects this container. Bind it once to the main panel and once to the drawer, and call their respective cleanup functions upon destruction. An optional second parameter can specify the initially selected tag value; if omitted, all tags are selected.

## Usage example

```js
// The scope, whether server-rendered or cloned, contains .TagFilter and .TlCard[data-tag] elements.
const un = tagFilter(scope)
```

## Conventions

- Option nodes are `.Opt[data-val]`; an empty `data-val` means "all". `.OptTxt` is the tag name, and an optional `.OptMeta` shows the post count.
- Cards are `.TlCard[data-tag]` with space-separated tag slugs.
- Returns an unmount function. It can be called again on cloned drawer content; each instance filters independently.
