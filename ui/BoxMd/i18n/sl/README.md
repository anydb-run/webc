# Branje Markdowna v pojavnem oknu

Izvedite `webc add BoxMd` za prikaz uporabniških pogojev, pomoči in pojasnilnih strani. Ob klicu prenesite naslov datoteke Markdown.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` ponovno uporablja [Box](https://webc.site/zh/ui/Box) in [Md](https://webc.site/zh/ui/Md). Privzeto se pritrdi na korenski vozel strani; ob zaprtju se obnovi prejšnje ostrenje, `await BoxMd(url)` pa vrne `false`. Pojavno okno služi samo za branje; ob zaprtju ne shrani evidence soglasja.

- Komponenta z zahtevo `GET` pridobi naslov dokumenta; če strežnik uspešno odgovori, neposredno vrne besedilo Markdown. Komponenta vsebino bere prek `Response.text()`, ob omrežni napaki ali odzivu, ki ni 2xx, pa prikaže gumb za ponovni poskus.
- `$LANG` v naslovu se nadomesti s trenutnim jezikom, na primer `/legal/zh/terms.md`. Ob preklopu jezika v pojavnem oknu se vsebina znova naloži, prejšnja zahteva pa se prekine.
- Prvi naslov prve stopnje v dokumentu se prikaže nad vsebino. Relativne povezave in slike so osnovane na imeniku dokumenta.
- Pojavno okno zavzame največ 76 % višine vidnega polja, območje za pomikanje vsebine pa največ 68 %. Kratki dokumenti se stisnejo glede na vsebino, dolgi pa se pomikajo prek virtualne drsne vrstice komponente [Scroll](https://webc.site/zh/ui/Scroll), ki podpira vlečenje, kolesce in dotik.
- Ob odprtju pojavnega okna se takoj prikaže [Load](https://webc.site/zh/ui/Load), hkrati pa se zahteva dokument ter se po potrebi naložita komponenta za izris in komponenta za pomikanje. Ob neuspešnem nalaganju je mogoče poskusiti znova. Tipka `Esc` zapre samo najvišje pojavno okno. Za ročno zapiranje uporabite poimenovani izvoz `mdDialog(url, dom?)`, ki vrne `[result, close]`. S klicem `close()` zaprete pojavno okno, s `await result` pa počakate, da se konča.
