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

// Rêbaza 2: bi $i18n re lîsteya herî nû çalak bide şandin (dema panelê vekirî ye yekser bandor dike)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parametre û derxistin

- Bi awayê standard `Search(dom, source, pop_dom, onPick)` derdikeve: bişkojka lêgerînê û kurtkeyên giştî girêdide, û `[setList, unmount]` vedigerîne
- Bi navê `searchOpen(pop_dom, source, onPick, onClose)` derdikeve: panela lêgerînê rasterast vedike û fonksiyona girtinê vedigerîne
- `source`: hem rêze-fîlma lîsteyê ya `[name, brief, href?]` hem jî fonksiyona barandina dînamîk a `(lang) => list | Promise<list>` piştgirî dike
