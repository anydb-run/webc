# Componentă de comutare taburi (cu suport pentru colțuri concave fluide și persistență)

Componentă de bară de tab-uri cross-platform, care suportă comutare pură de navigare, randare personalizată a tab-urilor și o vizualizare fluidă de tab-uri cu colțuri concave, cu panouri de conținut.

Când este necesară doar o bară de tab-uri cu subliniere scurtă, utilizați [TabLine](https://webc.site/zh/ui/TabLine). Ambele partajează starea de selecție și operațiunile de la tastatură. Tastele de direcție stânga/dreapta comută ciclic, iar `Home` și `End` mută la început, respectiv la sfârșit.

## Puncte cheie de integrare

Fiecare element trebuie să ofere cel puțin o valoare și o etichetă. Dacă este necesar conținut personalizat, transmiteți `renderPanel(panel)` și `labelRender(button)`. `setVal(value)` declanșează implicit `onChange(value)` la schimbarea valorii; pentru a sincroniza doar interfața, utilizați `setVal(value, false)`. La dezinstalare, apelați `unmount()`.

## Exemplu de utilizare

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

## Parametri și valori returnate

- `dom`: nod gazdă de montare
- `item_li`: tablou de configurare a tab-urilor `[[val, label, renderPanel?, labelRender?], ...]`, `label` este fix un șir de caractere, `labelRender(btn)` este folosit pentru a monta conținut personalizat în interiorul butonului
- `active_val`: valoarea elementului selectat implicit
- `onChange(val)`: callback la schimbarea elementului selectat
- `store_key`: nume de cheie opțional pentru persistența în `localStorage`
- Al șaselea parametru `lazy` are implicit valoarea `false`. După transmiterea `true`, `renderPanel` se execută doar la prima selecție a fiecărui panou; la revenirea ulterioară, conținutul introdus se păstrează. Pentru încărcare asincronă, funcția de callback a panoului poate returna direct funcția de curățare de la [lazyMount](../lazyMount/).
- Returnează `[setVal, setLabels, unmount]`: funcția de comutare activă, funcția de actualizare a textului tab-urilor pe baza poziției `setLabels([label, ...])` și funcția de curățare
