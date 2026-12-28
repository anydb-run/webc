# Pêkhateya lêgerînê ya panela fermanan a giştî

Bişkojka lêgerînê ya giloleyî ya şûbeş bi panela parzûnê ya derdikeve re tê sazkirin; kurtkeyên `/` û `Cmd+K`, nûvekirina xweber a çavkaniya daneyên lêgerînê bêyî nûvekirina rûpelê dema ziman tê guhertin, hilbijartina bi jor û jêrê bi klavyeyê, û veavakirina xweser a klavyeya nermalavî ya mobîlan piştgirî dike.

## Xalên girêdanê

Panelê veke da ku binivîsî. Pêkhate modûla lîsteya lêgerînê û daneyan bi hev re dibarîne; di dema çavdêriyê de `Load` nîşan dide, piştî têkçûnê ji nû ve dikare were ceribandin. Dema encam tê hilbijartin, `onPick(item)` agahdariya temam distîne; sepan biryar dide ka çawa rêberî bike. Heke tenê dixwazî panelê carekê veke, `searchOpen` bibêje û fonksiyona girtinê ya ku ew vedigere biparêze.

## Mînaka bikaranînê

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Heke daney ji lûga pêkhatê tên, di callback-a lûgê de rasterast destpêkirin çêbike. Dema ziman diguhere, `init` ji nû ve bibêje; panela vekirî encaman bi lîsteya nû nû dike û gotina lêgerînê diparêze.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Dema rûpel tê girtin, pêşî `un_i18n()` bibêje da ku abonetiya derveyî betal bike, paşê `unmount()` bibêje da ku panelê bigire û klavîşên kurt beride.

## Parametre û derxistin

- `Search(dom, pop_dom, onPick?)` bibêje da ku bişkoja lêgerînê û klavîşên kurt vegirê bide; `[init, unmount]` vedigere. Ji bo danîn an guherandina fonksiyona barkirinê, `init(sourceGet)` bi kar bîne.
- Derxistina bi navê `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: rasterast panela lêgerînê vedike û fonksiyona girtinê vedigere.
- `sourceGet(lang, signal)` koda ziman û sînyala betalkirinê ya vebijarkî distîne û rêzeke agahdariyan an Promise-a ku ji bo wê rêzê çareser dibe vedigere. Her agahdar `[name, brief, href?]` ye; ango nav, danasîna kurt û lînka vebijarkî. Dema encam tune be, `[]` vedigere. Dema ziman diguhere, çavkaniya daneyan tê guherandin an panel tê girtin, sînyalên kevn tên rawestandin; encamên dereng lîsteya nû naguherînin.
- `onPick(item)` agahdariya temam a hilbijartî distîne; vegerandina nirxekê ne hewce ye. Pêkhate panelê piştî bangkirinê yekser digire.
