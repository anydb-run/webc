# Pêkhateya lêgerînê ya panela fermanan a giştî

Bişkojka lêgerînê ya giloleyî ya şûbeş bi panela parzûnê ya derdikeve re tê sazkirin; kurtkeyên `/` û `Cmd+K`, nûvekirina xweber a çavkaniya daneyên lêgerînê bêyî nûvekirina rûpelê dema ziman tê guhertin, hilbijartina bi jor û jêrê bi klavyeyê, û veavakirina xweser a klavyeya nermalavî ya mobîlan piştgirî dike.

## Mînaka bikaranînê

```js
// Rêbaza 1: (lang) => barînerê lîsteyê derbas bike; dema ziman tê guhertin, daneyan bêyî nûvekirina rûpelê xweber nû dike
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Awayê duyem: bi $i18n re fonksiyona herî nû ya barandinê bi awayekî çalak bişîne (dema panel vekirî ye, yekser bandor dike)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Parametre û derxistin

- Exporta bi domahiyê `Search(dom, source, pop_dom, onPick)` e: bişkojka lêgerînê û kurtkeyên giştî girêdide, `[setList, unmount]` vedigere, `setList(nextSource)` jî wekhevî fonksiyona barandinê qebûl dike
- Exporta bi navkirî `searchOpen(pop_dom, source, onPick, onClose, onPushSub)` e: panela lêgerînê rasterast vedike û fonksiyona girtinê vedigere
- `source(lang)` fonksiyoneke barandinê ye ku lîsteya `[name, brief, href?]` an Promise vedigere; dema ziman tê guhertin, xweber ji nû ve tê gazîkirin
