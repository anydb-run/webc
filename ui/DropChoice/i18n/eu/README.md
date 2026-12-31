# Gezi bidezko aukera bakarreko menu erorkorra

Exekutatu `webc add DropChoice`. Titulu finko baten ondoan modu bat aldatzeko egokia da. Unean aktiboa den elementuak testu urdina eta ezkerreko SVG gezi bat erabiltzen ditu; berriro zabaltzean, fokua elementu aktiboan jartzen da.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Telefono bidez saioa hasi', ['Pasahitz bidez saioa hasi', 'SMS bidez saioa hasi'], 0)
```

- `DropChoice(dom, pick_li, cls?)` funtzioak aukeren deialdiak ordenan jasotzen ditu; aktibatutako botoiaren lehenestutako estiloa `BtnIco` da.
- `init(title, label_li, index?)` funtzioak irakurle pantailarako izena, aukeren testua eta zero-tik hasten den hautatutako elementuaren indizea ezartzen ditu. Lehen aldiz, lehen aukera hautatzen da automatikoki. Hizkuntza aldatzean, indizea utzita gabe hautaketa gorde daiteke.
- Hautatu ondoren, menua itxi eta dagokion deialdia exekutatzen da. Goiko eta beheko noranzko teklek fokua mugitzen dute, eta Esc teklak hautaketa bertan behera uzten du. `unmount()` funtzioak botoia, panela eta entzuleak kentzen ditu.
- Behin egiten den eragiketarako, erabili [DropMenu](https://webc.site/zh/ui/DropMenu); ikonoen sareta baterako, erabili [DropGrid](https://webc.site/zh/ui/DropGrid).
