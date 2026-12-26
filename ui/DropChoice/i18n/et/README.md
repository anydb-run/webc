# Noolega ühevalikuga rippmenüü

Käivitage `webc add DropChoice`. Sobib kindla pealkirja kõrval ühe režiimi vahetamiseks. Praegune valik kuvatakse sinise teksti ja vasakul asuva SVG-noolega; menüü uuesti avamisel asetatakse fookus praegusele valikule.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Mobiilisisselogimine', ['Paroolisisselogimine', 'SMSisisselogimine'], 0)
```

- `DropChoice(dom, pick_li, cls?)` võtab järjekorras vastu valikute tagasisidefunktsioonid; käivituspõhja vaikimisi stiil on `BtnIco`.
- `init(title, label_li, index?)` määrab ekraanilugejale nähtava nime, valikute teksti ja nullist alustava valitud indeksi. Esimesel korral valitakse vaikimisi esimene valik. Keele vahetamisel valiku säilitamiseks jätke indeks välja.
- Pärast valimist sulguv menüü ja kutsutakse esile vastav tagasisidefunktsioon. Üles-alla suunavõtmed liigutavad fookust, Esc tühistab valiku. `unmount()` eemaldab nupu, paneeli ja kuulajad.
- Ühekordseks toiminguks kasutage [DropMenu](https://webc.site/zh/ui/DropMenu), ikoonide ruudustiku jaoks [DropGrid](https://webc.site/zh/ui/DropGrid).
