# Cydrann chwilio panel gorchmynion cyffredinol

Botwm chwilio crwn â gwydr wedi'i rewino yn cydweithio â phanel hidlo ymddangosiadol, yn cefnogi bysellau byr `/` a `Cmd+K`, yn diweddaru ffynhonnell data chwilio'n awtomatig heb adnewyddu pan newidir iaith, yn galluogi dewis â bysellau i fyny ac i lawr, ac yn addasu cynllun i fysellfwrdd meddal ar ddyfeisiau symudol.

## Enghraifft defnydd

```js
// Dull 1: Pasio (lang) => llwythwr rhestr; pan newidir iaith, diweddaru data'n awtomatig heb adnewyddu
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Dull 2: Cydweithio â $i18n i wthio'r rhestr ddiweddaraf yn weithredol (yn dod i rym ar unwaith tra bod y panel ar agor)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Paramedrau ac allforion

- Allforio rhagosodedig `Search(dom, source, pop_dom, onPick)`: mowntio botwm chwilio a bysellau byr byd-eang, gan ddychwelyd `[setList, unmount]`
- Allforio enwedig `searchOpen(pop_dom, source, onPick, onClose)`: agor panel chwilio'n syth a dychwelyd ffwythiant cau
- `source`: yn cefnogi arae rhestr `[name, brief, href?]` neu ffwythiant llwytho deinamig `(lang) => list | Promise<list>`
