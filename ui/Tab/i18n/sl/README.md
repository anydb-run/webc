# Komponenta za preklop zavihkov (podpira gladke vdolbine in trajnost)

Večplatformna komponenta vrstice zavihkov, ki podpira zgolj preklop med navigacijami, prilagodljivo izrisovanje zavihkov ter gladki pogled zavihkov z vsebinskimi ploščami in vtičenimi vogali.

Če potrebujete le kratko podčrtano vrstico z oznakami, uporabite [TabLine](https://webc.site/zh/ui/TabLine). Oboje skupno uporablja izbrano stanje in upravljanje s tipkovnico. Puščici levo in desno omogočata ciklično premikanje med elementi, s tipkama `Home` in `End` pa premik na začetek oziroma konec.

## Ključne točke integracije

Vsak element mora vsebovati vsaj vrednost in oznako. Če želite prilagojeno vsebino, posredujte še `renderPanel(panel)` in `labelRender(button)`. `setVal(value)` ob spremembi vrednosti privzeto sproži `onChange(value)`; za sinhronizacijo le uporabniškega vmesnika uporabite `setVal(value, false)`. Ob razpovezovanju pokličite `unmount()`.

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
- Šesti parameter `lazy` je privzeto `false`. Ob predaji `true` se `renderPanel` za vsako ploščo izvede šele ob prvem izboru; ob ponovnem prehodu pa se ohrani že vnesena vsebina. Če potrebujete asinhrono nalaganje, povratni klic plošče lahko neposredno vrne funkcijo za čiščenje iz [lazyMount](../lazyMount/).
- Vrne `[setVal, setLabels, unmount]`: funkcijo za aktivni preklop, funkcijo za posodobitev besedila zavihkov po položaju `setLabels([label, ...])` ter funkcijo za čiščenje
