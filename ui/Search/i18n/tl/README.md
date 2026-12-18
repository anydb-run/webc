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

// Paraan 2: Gamit ang $i18n, i-push ang pinakabagong load function (agad na magkakaroon ng epekto habang bukas ang panel)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Mga parameter at export

- Default export `Search(dom, source, pop_dom, onPick)`: i-mount ang search button at global shortcut keys, at magre-return ng `[setList, unmount]`; tumatanggap din ang `setList(nextSource)` ng load function
- Named export `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: direktang i-pop up ang search panel at magre-return ng close function
- `source(lang)`: isang load function na nagre-return ng listahang `[name, brief, href?]` o isang Promise; awtomatikong tatawagin muli kapag nagpalit ng wika
