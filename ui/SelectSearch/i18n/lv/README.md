# Vienas izvēles izkrītjošā izlase ar meklēšanu pēc nosaukuma, koda un citiem nosaukumiem

Ievadiet meklēšanas vārdus, lai filtrētu opcijas, un izmantojiet bultiņu taustiņus un Enter, lai apstiprinātu, vai veiciet izvēli ar peli vai pieskārienā ekrānā. Taustiņš Esc atceļ rediģēšanu un atjauno sākotnējo opciju. Izslēdzoties no ievades lauka, pilnībā sakrītošais ieraksts tiek automātiski apstiprināts. Peldošais panelis tiek pozicionēts ar [dropPanel](https://webc.site/zh/ui/dropPanel), garami saraksti atkārtoti izmanto [Scroll](https://webc.site/zh/ui/Scroll) virtuālo ritināšanas joslu, un pēc filtrēšanas augstums tiek pielāgots saskaņā ar saturu.

```js
const city = SelectSearch(form)
city.init('Pilsēta', [['tokyo', 'Tokija'], ['paris', 'Parīze']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Lidosta', [
  ['pudong', 'Šanhajas Pudongs', 'PVG', ['Shanghai', 'Pudongs']],
  ['haneda', 'Tokijas Haneda', 'HND', ['Tokyo', '
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` tiek uzstādīts `dom` iekšpusē. Apstiprinot jaunu izvēles variantu, tiek izsaukts `onChange(value)`. Pārklājs noklusējumā ir tāds pats plats kā ievades lauks; var arī norādīt kombinēto formu rindu kā līdzēšanas elementu.
- `init(label, item_li, value?)` īsfāijā atjauno etiķeti un opcijas. Katrs elements ir `[unikāla vērtība, nosaukums, saīsinājums?, sinonīmu saraksts?]`; visi lauki izmanto simbolu virknes, un sinonīmu saraksts ir simbolu virkņu masīvs. Nosaukums atbalsta daļēju sakriti, bet saīsinājumi un sinonīmi atbalsta priekšsata sakriti. Ja ir iestatīts saīsinājums, atlasot rāda saīsinājumu, bet nosaukums parādās virs tā.
- Ja `value` netiek norādīts, esošā izvēle saglabājas; ja iepriekšējā izvēle nav derīga, atlasa pirmo
- `input` ir natīvs ievades lauks. `getVal()` atgriež apstiprināto vērtību; tukšam sarakstam atgriež tukšu virkni. `isEditing()` norāda, vai pašlaik ir neapstiprināta ievade.
- `setVal(value, notify = false)` iestata vērtību; noklusējumā atpakaļsaistes funkcija netiek aktivizēta. Neeksistējošas vērtības tiek ignorētas.
- `unmount()` aizver peldošo slāni un notīra mezglus, klausītājus un valodas abonementus.
