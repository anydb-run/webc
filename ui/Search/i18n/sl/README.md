# Komponenta za iskanje v globalnem ukaznem panelu

Okroglo iskalno gumba iz zamegljenega stekla s pojavnim filterjskim panelom; podpira bližnjici `/` in `Cmd+K`, samodejno osveževanje iskalnega vira brez ponovnega nalaganja ob preklopu jezika, tipkovnično gibanje gor/dol ter prilagodljivo postavitev mobilne programske tipkovnice.

## Primer uporabe

```js
// Način 1: Predajte (lang) => nalagalnik seznama; ob preklopu jezika se podatki samodejno osvežijo brez ponovnega nalaganja
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Način 2: V kombinaciji z $i18n dejavno potisnite najnovejši seznam (velja takoj, medtem ko je panel odprt)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parametri in izvozi

- Privzeti izvoz `Search(dom, source, pop_dom, onPick)`: priključi iskalno gumba in globalne bližnjice, vrne `[setList, unmount]`
- Imenovan izvoz `searchOpen(pop_dom, source, onPick, onClose)`: neposredno prikaže iskalni panel in vrne funkcijo za zaprtje
- `source`: podpira polje `[name, brief, href?]` ali dinamično nalaganje z `(lang) => list | Promise<list>`
