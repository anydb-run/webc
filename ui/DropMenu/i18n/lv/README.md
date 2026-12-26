# Izkrītošā darbību izvēlne

Noklikšķiniet uz trijstūra pogas, lai atvērtu darbības. Izvēlne tiek parādīta pārlūkprogrammas augšējā slānī un var atrasties uznirstošajā logā vai ritināmā sarakstā. Tā automātiski aizveras, noklikšķinot ārpus izvēlnes vai ritinot sarakstu.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Vairāk darbību', ['Pārdēvēt', 'Izveidot kopiju'])
```

- `DropMenu` ir piemērots teksta darbībām. Vienvienuma ikona un teksts ir centrēti. Daudzvienumu izvēlnes platums tiek noteikts pēc garākās rindas, teksts ir izlīdzināts pa kreisi.
- Katrs izvēlnes vienums ir `[atkārtotā funkcija, ikonas stilu klases nosaukums?]`. Norādot klases nosaukumu, ikonu var iestatīt ar `.klasesNosaukums > .Ico`.
- Trešais parametrs ir izraisītāj pogas stilu klases nosaukums. `DropMenu` pēc noklusējuma izmanto `BtnIco`.
- In `$i18n` atkārtotajā funkcijā izsauciet `init(izvēlnes nosaukums, izvēlnes vienumu tekstu saraksts)`, lai pārslēgtu valodu. Poga un izvēlne izmanto vienu un to pašu pieejamības nosaukumu, un, novietojot kursoru, uzpeldošais uzvednis netiek parādīts.
- Ar bultiņām uz augšu un uz lelu atveriet izvēlni vai pārvietojiet fokusu; ar Enter izpildiet darbību, ar Esc aizveriet izvēlni un atgriezieties pie izraisītāj pogas.
- Izsauciet `unmount()`, lai noņemtu komponentu un klausītājus.

## Pieslēgšanas pamatprincipi

Vispirms norādiet katra vienuma noklikšķināšanas atkārtoto funkciju, pēc tam ar `init(trigger, label_li)` tajā pašā secībā iestatiet pogas un izvēlnes vienumu nosaukumus. Mainot tikai valodu, atkārtoti iestatiet tikai etiķetes. Atinstalēšanas laikā izsauciet `unmount()`.

## Parametri un eksportēšana

- Pēc noklusējuma tiek eksportēts `DropMenu(dom, item_li, cls = 'BtnIco')`, kas atgriež `[init, unmount]`. Katrs vienums ir `[pick, iconClass?]`, bet `cls` ir izraisītāj pogas stilu klases nosaukums.
- Nosaukuma eksportēšana `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)` atgriež `[init, buttons, unmount]`. `panel_cls` pievieno paneļa klases nosaukumu, `fit(menu, width, height)` pielāgo uzpeldošā slāņa izkārtojumu, bet `nextRow(buttons, index, delta)` apstrādā virziena bultiņu pārvietošanos daudzrindu režģī.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` pieņem jau izveidotu izvēlnes vienuma mezglu un atgriež `[init, unmount]`. Pēc izvēles vispirms tiek paslēpta izvēlne, pēc tam tiek izsaukts `onPick(index)`, saglabājot saites sākotnējo pāreju. Ārējās saites izvēlni var izmantot tieši no [LinkMenu](https://webc.site/zh/ui/LinkMenu).

Ikonu panelim izmantojiet [DropGrid](https://webc.site/zh/ui/DropGrid), pogu automātiskai sakārtošanai — [DropBar](https://webc.site/zh/ui/DropBar), bet, ja nepieciešams atzīmēt pašreizējo vienumu, izmantojiet [DropChoice](https://webc.site/zh/ui/DropChoice).
