# WebC

Īpaši vienkārši funkcionāli tīmekļa komponenti, vairākvalodu kompilēšana bez izpildlaika izmaksām un statiskā HTML + dinamisko izolēto salu vietņu dzinējs.

## Pamata dizains

- Nav saistības ar izpildlaika ietvariem: komponenti eksportē tikai tīras funkcijas `(dom, ...args) => unmount`, kas, izmantojot smalkgraudainu `$` primitīvu, tieši vada dzimto DOM
- Kompilēšanas laika `$i18n` makro: būvēšanas laikā vairākvalodu teksti tiek tieši kompilēti skaitliskās vietās un nepieciešamības gadījumā sadalīti valodu pakotnēs bez papildu slēgto funkciju izmaksām
- Izplatīšanas ķēde bez atkarībām: `webc dl` un `webc pub` ģenerē komponentu pirmkodu, kuram nav nepieciešama npm instalēšana un ko var tieši importēt pārlūkā ar ESM URL vai izmantot, vienkārši kopējot lokāli
- Prioritāte statiskajam saturam un dinamiskām izolētām salām (SSG + Islands): galvenie dokumenti, navigācija, komponentu katalogi un matemātiskie izteiksmju MathML tiek būvēšanas laikā tieši izvadīti kā pilnīgs semantiskais HTML, savukārt meklēšana, valodas pārslēgšana, koda kopēšana un komponentu smiltene tiek pakāpeniski paplašināta ar vieglām izolētām salām

> [!TIP]
> Lai reāllaikā priekšskatītu šo vietni, terminalī palaidiet `bun dev` — tā būs pieejama adresē `http://127.0.0.1:3000`. Atbalstīta ir karstā atjaunināšana failiem ar izpletnēm `.md`, `.pug` un `.nt`.

## Ātra sākšana

```sh
bun dev
bun site --ext .html --preview
```
