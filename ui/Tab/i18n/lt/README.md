# Skirtukų perjungimo komponentas (su bešviūliais išgaubtais kampais ir išsaugojimu)

Tarpplatforminis skirtukų juostos komponentas, palaikantis grynąjį navigacijos perjungimą, pasitaikytą skirtukų atvaizdavimą ir bešvarį įgaubtų kampų skirtukų vaizdą su turinio panelėmis.

Kai reikia tik trumpo apatinės linijos tipo skirtukų juostos, naudokite [TabLine](https://webc.site/zh/ui/TabLine). Abi priemonės bendrina pasirinkimo būseną ir klaviatūros valdymą. Kairės ir dešinės krypties klavišai cikliniai perjungia skirtukus, o `Home` ir `End` perkelia į pirmąjį arba paskutinį.

## Integruavimo pagrindai

Kiekvienam elementui privaloma nurodyti bent vertę ir žymę. Jei reikia pasirinktinio turinio, perduokite `renderPanel(panel)` ir `labelRender(button)`. Kai vertė pasikeičia, `setVal(value)` pagal numatytuosius nustatymus suaktyvina `onChange(value)`. Jei reikia tik sinchronizuoti vartojimo sąsają, naudokite `setVal(value, false)`. Atliekant išmontavimą, iškvieskite `unmount()`.

## Naudojimo pavyzdys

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

## Parametrai ir grąžinamosios reikšmės

- pririnkti priimančiąją mazgą
- `item_li`: skirtukų konfigūracijos masyvas `[[val, label, renderPanel?, labelRender?], ...]`, `label` yra fiksuota eilutė, `labelRender(btn)` naudojamas prisitaikyto turinio prisegimui mygtuke
- `active_val`：numatytasis pasirinktas elementas
- onChange(val): pasirinkto elemento pasikeitimo grįžtamasis skambutis
- `store_key`: pasirenkamas `localStorage` išsaugojimo rakto pavadinimas
- Šeštasis parametras `lazy` pagal numatytuosius nustatymus yra `false`. Nurodžius `true`, `renderPanel` vykdomas tik pirmą kartą pasirinkus kiekvieną skydelį, o sugrįžus išsaugomas jau įvestas turinys. Jei reikia asinchroninio įkėlimo, skydelio grąžinamoji funkcija gali tiesiog grąžinti [lazyMount](../lazyMount/) išvalymo funkciją.
- Grąžina `[setVal, setLabels, unmount]`: aktyvaus perjungimo funkcija, skirtuko teksto atnaujinimo pagal poziciją funkcija `setLabels([label, ...])` ir valymo funkcija
