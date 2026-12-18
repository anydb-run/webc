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

// Način 2: z uporabo $i18n dejavno pošljite najnovejšo funkcijo nalaganja (takoj velja, medtem ko je plošča odprta)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Parametri in izvozi

- Privzeto izvoz `Search(dom, source, pop_dom, onPick)`: namesti gumb za iskanje in globalne bližnjice, vrne `[setList, unmount]`; `setList(nextSource)` prav tako sprejme funkcijo nalaganja
- Poimenski izvoz `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: neposredno prikaže iskalno ploščo in vrne funkcijo za zapiranje
- `source(lang)`: funkcija nalaganja, ki vrne seznam `[name, brief, href?]` ali Promise; ob preklopu jezika se samodejno znova izvede
