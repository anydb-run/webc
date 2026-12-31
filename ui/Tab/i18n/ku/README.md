# Pêkhateya guherandina pelan (piştgirî ji goşeyên hundirîn ên nerm û domandinê re)

Pêkhateya tabbarê ya pir-platformî, piştgirî dide guhertina tenê ya navigasyonê, renderkirina tabên xweser û dîtinê tabên goşeyên hundirîn ên bêqutbûnê bi panelên naverokê.

Dema ku tenê pêdivî bi şirîta nîşaneyên binxêzkirî ya kurt hebe, [TabLine](https://webc.site/zh/ui/TabLine) bi kar bînin. Her du jî rewşa hilbijartinê û çalakiyên klavyeyê bi hev re parve dikin. Bi tîpên arasteyê çep û rast bi dorê biguherînin; `Home` û `End` ber bi serê destpêkê û dawiyê ve diçin.

## Xalên entegrasyonê

Her hêman divê bi kêmî nirx û nîşanekê peyda bike. Dema ku naveroka xwerû hewce be, wê gavê `renderPanel(panel)` û `labelRender(button)` bişînin. `setVal(value)` dema ku nirx diguhere bi awayê standard `onChange(value)` çalak dike; tenê ji bo hevsazkirina navrûyê `setVal(value, false)` bi kar bînin. Dema rakirinê `unmount()` bang bikin.

## Nimûneya bikaranînê

```js
const [setVal, setLabels, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## Parametre û nirxên vegerandinê

- `dom`: girêdana xala mêvan
- `item_li`: rêzika konfigurasyona taban `[[val, label, renderPanel?, labelRender?], ...]`, `label` wekî string sabît e, `labelRender(btn)` ji bo bicihkirina naveroka xweser di hundirê bişkokê de tê bikaranîn.
- `active_val`: nirxa xeta hilberandina berdest
- `onChange(val)`: veguherandina guherîna xeta hilberandî
- `store_key`: navê koda domandina `localStorage` a ne-pêwîst
- Parametreya şeşem `lazy` bi awayê standard `false` e. Piştî ku `true` were şandin, `renderPanel` tenê di cara yekem a hilbijartina her panelê de tê xebitandin; dema ku jê derkevin û dîsa vegerin, naveroka hatî nivîsandin tê parastin. Dema ku barkirina asînkron hewce be, fonksiyona vegerê ya panelê dikare rasterast fonksiyona paqijkirinê ya [lazyMount](../lazyMount/) vegerîne.
- `[setVal, setLabels, unmount]` vedigerîne: fonksiyona guhertina çalak, fonksiyona nûkirina nivîsa taban li gorî cihê `setLabels([label, ...])` û fonksiyona paqijkirinê.
