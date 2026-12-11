# Komponenta za preklop zavihkov (podpira gladke vdolbine in trajnost)

Večplatformna komponenta vrstice zavihkov, ki podpira zgolj preklop navigacije, funkcionalne dinamične zavihke ter pogled zavihkov s gladkimi vdolbinami in vsebinskimi ploščami.

## Primer uporabe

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

## Parametri in povratne vrednosti

- `dom`: gostjevo vozlišče za priklop
- `item_li`: polje konfiguracije zavihkov `[[val, label, renderPanel?], ...]`, kjer `label` podpira niz ali funkcijo
- `active_val`: privzeta vrednost izbrane postavke
- `onChange(val)`: povratni klic ob spremembi izbrane postavke
- `store_key`: izbirno ime ključa za trajno shranjevanje v `localStorage`
- Vrne `[setVal, setLabels, unmount]`: funkcija za aktivno preklopljanje, funkcija za posodobitev besedila oznak na mestu in funkcija za čiščenje
