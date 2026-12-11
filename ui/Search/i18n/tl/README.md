# Global na search component para sa command panel

Bilog na frosted-glass na search button kasama ang pop-up na panel ng filter, sumusuport sa shortcut na `/` at `Cmd+K`, awtomatikong pag-update ng search data source nang walang refresh kapag nagbago ang wika, pili gamit ang up/down key ng keyboard, at adaptive layout para sa soft keyboard sa mobile.

## Halimbawa ng paggamit

```js
// Paraan 1: I-pass ang (lang) => list loader, awtomatikong mag-u-update ang data nang walang refresh kapag nagbago ang wika
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Paraan 2: Gamitin ang $i18n upang i-push ang pinakabagong listahan (nag-ee-effect agad habang bukas ang panel)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Mga parameter at export

- Default export na `Search(dom, source, pop_dom, onPick)`: Naka-mount ang search button at global shortcuts, bumabalik ng `[setList, unmount]`
- Named export na `searchOpen(pop_dom, source, onPick, onClose)`: Direct na pop-up ng search panel at bumabalik ng close function
- `source`: Sumusuport sa `[name, brief, href?]` na list array o `(lang) => list | Promise<list>` na dynamic loading function
