# Automātiski izkārtojamu ikonu izvēlne

Izpildiet `webc add DropGrid`. Apaļais trīsstūra poga atver ikonu paneli, kas piemērots rīkjoslām un pieteikšanās uznirstošajiem logiem. Panelis rindu un kolonnu skaitu nosaka pēc konteinera platuma, ekrāna atlikušās vietas un garākās etiķetes; pēdējā rinda tiek centrēta. Ja augstums nepietiek, paneli var ritināt.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Vairāk darbību', ['Kopēt', 'Dalīties'])
```

- `DropGrid(dom, item_li, cls?)` izkārto ikonas, izmantojot `dom` platumu. `cls` ir aktivizēšanas pogas stils; noklusējumā `BtnC`.
- Katrs elements ir `[atkārtotais izsaukums, ikonas klases nosaukums]`; ikonu iestata ar `.CopyIcon > .Ico`. `init(title, label_li)` sinhronizēti atjaunina pogas ekrāna lasītāja nosaukumu un opciju tekstu; jau atvērts panelis tiek pārrēķināts.
- Līdzekļu bultiņas ļauj pāriet starp rindām vai pārvietoties pa labi un pa kreisi; Enter izpilda darbību, bet Esc paneli aizver un atgriež fokusu pogai. Komponentā tiek atkārtoti izmantota [DropMenu](https://webc.site/zh/ui/DropMenu) pozicionēšanas un aizvēršanas loģika. Pirms noņemšanas izsauciet `unmount()`.
- Ja ārpus komponenta nepieciešams tieši parādīt dažas pogas, izmantojiet [DropBar](https://webc.site/zh/ui/DropBar).
