# Taba ŝanĝa komponanto (subtenante seninterrompajn enkaŝojn kaj konservadon)

Platforma-transiga etikedbenda komponento, kiu subtenas puran navigan ŝanĝadon, personecigeblan rendadon de etikedoj kaj glatan rigardon de paĝetaj etikedoj kun enhavaj paneloj kaj konkavaj anguloj.

Kiam necesas nur mallonga substreka tabulinio, uzu [TabLine](https://webc.site/zh/ui/TabLine). Ambaŭ komumas la elektitan staton kaj la klavaran funkciadon. La fleĉoj maldekstre kaj dekstre cikle ŝanĝas la elekton; `Home` kaj `End` movas ĝin respektive al la komenco kaj fino.

## Ĉefaj punktoj por integriĝo

Ĉiu elemento almenaŭ alportu valoron kaj etikedon. Se necesas personecigita enhavo, transdonu ankaŭ `renderPanel(panel)` kaj `labelRender(button)`. `setVal(value)` defaŭlte ekigas `onChange(value)` kiam la valoro ŝanĝiĝas; por nur sinkronigi la interfacon, uzu `setVal(value, false)`. Dum malmuntado, alvoku `unmount()`.

## Ekzemploj de uzo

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

## Parametroj kaj revenvaloroj

- `dom`: la gastiga nodo por aligo
- `item_li`: etikedkonfigura masivo `[[val, label, renderPanel?, labelRender?], ...]`, `label` fiksita kiel ĉeno, `labelRender(btn)` servas por enmeti personecigeblan enhavon ene de la butono
- `active_val`: la valoro de la defaŭlte elektita elemento
- `onChange(val)`: kromvoko kiam la elektita elemento ŝanĝiĝas
- `store_key`: opcia ŝlosilo por `localStorage` daŭra konservado
- La sesa parametro `lazy` defaŭte estas `false`. Kiam oni transdonas `true`, `renderPanel` plenumiĝas nur la unuan foion kiam ĉiu panelo estas elektita; reveninte al ĝi post foriro, la jam enigitaj enhavoj restas konservitaj. Se necesas asinkrona ŝarĝado, la panela revenfunkcio povas rekte redoni la purigadan funkcion de [lazyMount](../lazyMount/).
- Returnas `[setVal, setLabels, unmount]`: aktiva ŝanĝa funkcio, funkcio por ĝisdatigi etikanan tekston laŭ pozicio `setLabels([label, ...])` kaj puriga funkcio
