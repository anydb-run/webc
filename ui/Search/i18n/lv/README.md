# Globālā komandu paneļa meklēšanas komponents

Apaļš matēta stikla meklēšanas poga ar uznirstošo filtrēšanas paneli; atbalsta `/` un `Cmd+K` īsinājumtaustiņus, mainot valodu, automātiski atjaunina meklēšanas datu avotu bez lapas atjaunināšanas, atbalsta klaviatūras augšup/lejup izvēli un mobilo virtuālās klaviatūras pielāgojošu izkārtojumu.

## Lietošanas piemērs

```js
// 1. veids: norādiet (lang) => saraksta ielādētāju, mainot valodu, dati tiek automātiski atjaunināti bez lapas atjaunināšanas
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// 2. veids: izmantojiet $i18n, lai aktīvi nosūtītu jaunāko sarakstu (izmaiņas stāsies spēkā uzreiz, kamēr panelis ir atvērts)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parametri un eksportēšana

- Noklusējuma eksports `Search(dom, source, pop_dom, onPick)`: piesaista meklēšanas pogu un globālos īsinājumtaustiņus, atgriežot `[setList, unmount]`
- Nosauktais eksports `searchOpen(pop_dom, source, onPick, onClose)`: tieši atver meklēšanas paneli un atgriež aizvēršanas funkciju
- `source`: atbalsta `[name, brief, href?]` saraksta masīvu vai `(lang) => list | Promise<list>` dinamiskās ielādes funkciju
