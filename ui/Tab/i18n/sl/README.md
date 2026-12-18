# Komponenta za preklop zavihkov (podpira gladke vdolbine in trajnost)

Večplatformna komponenta vrstice zavihkov, ki podpira zgolj preklop med navigacijami, prilagodljivo izrisovanje zavihkov ter gladki pogled zavihkov z vsebinskimi ploščami in vtičenimi vogali.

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
- `item_li`: polje konfiguracije zavihkov `[[val, label, renderPanel?, labelRender?], ...]`, `label` je vedno niz, `labelRender(btn)` služi za vgradnjo prilagojene vsebine v gumb
- `active_val`: privzeta vrednost izbrane postavke
- `onChange(val)`: povratni klic ob spremembi izbrane postavke
- `store_key`: izbirno ime ključa za trajno shranjevanje v `localStorage`
- Vrne `[setVal, setLabels, unmount]`: funkcijo za aktivni preklop, funkcijo za posodobitev besedila zavihkov po položaju `setLabels([label, ...])` ter funkcijo za čiščenje
