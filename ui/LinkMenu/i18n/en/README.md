# Top bar external link menu

Group code hosting platforms, social media accounts, or other external links into a single button. Each link opens in a new tab; you can also copy the address via the browser's right-click menu.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` displays links in the order provided. Each item is `[key, address]`; please pass trusted HTTP or HTTPS addresses.
- An empty list hides the button. With a single item, clicking the icon opens the link directly. With multiple items, click the button or press the up/down arrow keys to expand the menu, then use arrow keys to select and Enter to open. Press Esc to collapse and return focus to the button.
- `github` and `atomgit` come with built-in icons and platform names. Other keys display a chain-link icon and the key name by default. The key name is also the link's CSS class; you can use `:is(.LinkMenu.bsky, .LinkMenu .bsky)` to set `--link-icon: url('./svg/bsky.svg')`.
- You can call `init(menuName, linkNamesList)` inside the `$i18n` callback to update names in their original order while preserving focus. Omit the name list to use defaults. For a single link, the first item in the list serves as the button name.
- `unmount()` collapses the menu, removes the node and event listeners, and can be called repeatedly.
