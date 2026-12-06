# Komponenta za iskanje v globalnem ukaznem panelu

Okrogel iskalni gumb v efektu zamahljene stekla, dopolnjen z pojavnim panelom za filtriranje; podpira bližnjici `/` in `Cmd+K`, izbiro s tipkami navzgor in navzdol ter prilagodljivo postavitev za programske tipkovnice na mobilnih napravah.

## Primer uporabe

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Kopiranje komponente z enim klikom', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parametri in izvozi

- Privzeti izvoz `Search(dom, listGet, pop_dom, onPick)`: priklopi iskalni gumb in globalne bližnjice ter vrne funkcijo `unmount()`
- Imenovani izvoz `searchOpen(pop_dom, listGet, onPick, onClose)`: neposredno prikaže iskalni panel in vrne funkcijo za zapiranje
- `listGet`: podpira polje ali sinhrono/asinhrono funkcijo, ki vrne seznam v obliki `[name, brief, href?]`
