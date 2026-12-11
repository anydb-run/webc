# Globaali komentovalikon hakuosio

Pyöreä summa lasin hakupainike yhdessä ponnahduvalla suodatuspaneelilla, tukee `/`- ja `Cmd+K`-pikanäppäimiä, päivittää hakulähteen automaattisesti ilman sivun uudelleenlatausta kieltä vaihdettaessa, ylös- ja alas-valintaa näppäimistöllä sekä mobiilinäppäimistön mukautuvaa asettelua.

## Käyttöesimerkki

```js
// Tapa 1: siirrä (lang) => luettelolataaja, data päivittyy automaattisesti ilman sivun uudelleenlatausta kieltä vaihdettaessa
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Tapa 2: yhdessä $i18n:n kanssa lähetetään uusimpia luetteloita aktiivisesti (vaikuttaa välittömästi, kun paneeli on auki)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parametrit ja vienti

- Oletusvienti `Search(dom, source, pop_dom, onPick)`: liittää hakupainikkeen ja globaalit pikanäppäimet, palauttaa `[setList, unmount]`
- Nimetty vienti `searchOpen(pop_dom, source, onPick, onClose)`: avaa hakupaneelin suoraan ja palauttaa sulkutoiminnon
- `source`: tukee `[name, brief, href?]`-muotoista luettelotaulukkoa tai dynaamista lataustoimintoa `(lang) => list | Promise<list>`
