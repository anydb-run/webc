# Flipastiku-skiptikerfi (stuðning við samfelld innturnuð horn og varpöntun)

Fjölplattformsíhlutur fyrir flipastiku sem styður hreina siglingaskiptingu, sérsniðna framsetningu flipa og slétt flipaskoðun með innfelldum hornum og flipum sem innihalda efni.

Notaðu [TabLine](https://webc.site/zh/ui/TabLine) þegar aðeins er þörf fyrir flipalínu með stuttum undirstrikum. Báðir deila valiðstöðu og lyklaborðsstýringum. Vinstri- og hægri örvarnar fletta milli flipa, `Home` og `End` flytja á fyrsta eða síðasta.

## Aðalatriði við innleiðingu

Hvert atriði skal að minnsta kosti skila gildi og merki. Ef eigið efni er nauðsynlegt, sendu `renderPanel(panel)` og `labelRender(button)`. `setVal(value)` kallar sjálfgefið `onChange(value)` þegar gildið breytist; notaðu `setVal(value, false)` til að uppfæra aðeins viðmótið. Kallaðu `unmount()` við fjarlægingu.

## Notkunardæmi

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

## Stiklar og afturköllunargildi

- `dom`：festing við gestanótu
- `item_li`: Fylki með stillingum fyrir flipa `[[val, label, renderPanel?, labelRender?], ...]`, þar sem `label` er alltaf strengur og `labelRender(btn)` er notað til að festa sérsniðið innihald inn í hnappinn.
- `active_val`: gildi sjálfgefnu valkostarins
- `onChange(val)`：Afturkallur þegar valið atriði breytist
- `store_key`: valfrjáls lykill til varanlegs geymslu í localStorage
- Sjötta stikan `lazy` er sjálfgefið `false`. Ef `true` er sent, er `renderPanel` aðeins keyrt þegar hvert spjald er valið í fyrsta sinn; ef farið er frá og síðan aftur, varðveitist sligið efni. Við ósamhliða hleðslu getur spjaldsafturkallið skilað beint hreinsunarfalli [lazyMount](../lazyMount/).
- Skilar `[setVal, setLabels, unmount]`: fall til virkrra skiptinga, fall til að uppfæra flipatexta eftir stöðu `setLabels([label, ...])` og hreinsifall.
