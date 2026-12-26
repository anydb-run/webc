# Ĝenerala komandpanela serĉkomponento

Ronda serĉbutono kun malklara vitro-efiko kun elŝpruciga filtrila panelo, kiu subtenas la klavkombinojn `/` kaj `Cmd+K`, aŭtomate ĝisdatigas la serĉdatumbazon sen refreŝigo dum lingvŝanĝo, elekton per la supraj kaj malsupraj klavoj, kaj adaptan aranĝon al la virtua klavaro de poŝtelefonoj.

## Ĉefaj punktoj por aliro

Malfermu la panelon por eĉ enigi. La komponento samtempe ŝargas la serĉlistan modulon kaj la datumojn; dum atendado ĝi montras `Load`, kaj post malsukceso oni povas provi denove. Kiam oni elektas rezulton, `onPick(item)` ricevas la kompletan eniron, kaj la aplikaĵo decidas, kiel navigi. Se oni volas malfermi la panelon nur unufoje, alvoku `searchOpen` kaj konservu la ferma funkcion, kiun ĝi redonas.

## Ekzemplo de uzo

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Se la datumoj venas el la komponenta vortaro, oni povas rekte inicialigi ilin en la vortara revenfunkcio. Kiam la lingvo ŝanĝiĝas, alvoku `init` denove; la jam malfermita panelo refreŝigos la rezultojn per la nova listo, konservante la serĉvorton.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Kiam oni fermas la paĝon, unue alvoku `un_i18n()` por nuligi la eksteran abonon, poste alvoku `unmount()` por fermi la panelon kaj liberigi la rapidklavojn.

## Parametroj kaj eksportoj

- Alvoku `Search(dom, pop_dom, onPick?)` por montri la serĉbutonon kaj rapidklavojn; ĝi redonas `[init, unmount]`. Uzante `init(sourceGet)` oni povas agordi aŭ anstataŭigi la ŝargofunkcion.
- Nomita eksporto `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: rekte elĵetu la serĉpanelon kaj redonu la ferma funkcion
- `sourceGet(lang, signal)` ricevas la lingvokodon kaj opcan nuligan signalon, kaj redonas aron da eniroj aŭ Promeson, kiu solviĝas al tia aro. Ĉiu eniro estas `[name, brief, href?]`, respektive la nomo, mallonga priskribo kaj opca ligilo. Se ne ekzistas rezultoj, ĝi redonas `[]`. Kiam la lingvo ŝanĝiĝas, la datumfonto anstataŭiĝas aŭ la panelo fermiĝas, la malnova signalo estas nuligita, kaj malfruaj rezultoj ne superverŝos la novan liston.
- `onPick(item)` ricevas la kompletan elektitan eniron kaj ne bezonas redoni valoron. La komponento tuj post la alvoko fermas la panelon.
