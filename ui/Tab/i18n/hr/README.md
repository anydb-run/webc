# Komponenta za prebacivanje kartica (podrška za besšavne udubljenje kutove i trajno spremanje)

Komponenta trake kartica za više platformi, koja podržava čisto prebacivanje navigacije, prilagođeno renderiranje kartica te besprijekorni prikaz kartica s udubljenim kutovima i panelima sadržaja.

Kada vam je potreban samo tab-bar s kratkim podcrtavanjem, upotrijebite [TabLine](https://webc.site/zh/ui/TabLine). Oba rješenja dijele isto stanje odabira i upravljanje tipkovnicom. Lijevom i desnom strelicom ciklički se prelazi, a tipkama `Home` i `End` prelazi se na prvu odnosno posljednju stavku.

## Ključne točke integracije

Svaka stavka mora imati barem vrijednost i oznaku. Ako vam je potreban prilagođeni sadržaj, proslijedite `renderPanel(panel)` i `labelRender(button)`. `setVal(value)` po zadani postavci pokreće `onChange(value)` kada se vrijednost promijeni; za samo sinkronizaciju sučelja upotrijebite `setVal(value, false)`. Pri uklanjanju pozovite `unmount()`.

## Primjer uporabe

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

## Parametri i povratne vrijednosti

- `dom`：čvor domaćina za montiranje
- `item_li`: niz konfiguracija kartica `[[val, label, renderPanel?, labelRender?], ...]`, pri čemu je `label` fiksno niz znakova, a `labelRender(btn)` služi za ugradnju prilagođenog sadržaja unutar gumba.
- `active_val`：vrijednost zadano odabrane stavke
- `onChange(val)`：povratna funkcija pri promjeni odabrane stavke
- `store_key`：opcionalno ime ključa perzistencije u `localStorage`
- Šesti parametar `lazy` zadano je `false`. Nakon što se proslijeدي `true`, `renderPanel` izvršava se tek pri prvom odabiru svake ploče, a pri ponovnom prelasku na nju zadržava se već uneseni sadržaj. Za asinkrono učitavanje povratna funkcija ploče može izravno vratiti funkciju za čišćenje iz [lazyMount](../lazyMount/).
- Vraća `[setVal, setLabels, unmount]`: funkcija za aktivno prebacivanje, funkcija za ažuriranje teksta kartice prema položaju `setLabels([label, ...])` te funkcija za čišćenje.
