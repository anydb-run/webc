# Flipastiku-skiptikerfi (stuðning við samfelld innturnuð horn og varpöntun)

Fjölplattformsíhlutur fyrir flipastiku sem styður hreina siglingaskiptingu, sérsniðna framsetningu flipa og slétt flipaskoðun með innfelldum hornum og flipum sem innihalda efni.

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
- Skilar `[setVal, setLabels, unmount]`: fall til virkrra skiptinga, fall til að uppfæra flipatexta eftir stöðu `setLabels([label, ...])` og hreinsifall.
