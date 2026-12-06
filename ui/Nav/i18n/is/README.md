# Gagnsæ, fljótandi, efstfest leiðslustika

Gagnsæ leiðslustika án ramma með tvíhliðarslóturnum, sem styður sjálfvirka fellingu niður við rúllun niður og birtist upp við rúllun upp.

## Notkunardæmi

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Stiklar og afturkallsgildi

- `dom`: Festingur í höfuðbúningi
- `scroll_view`: Valfrjáls rúllunarbúnaður sem fylgst er með; þegar hann er gefinn upp virkjast sjálfvirk fellingu niður og birting upp
- Afturkallar `[left, right, unmount]`: Vistum fyrir vinstri og hægri slóturnar og aðgerð til að fjarlægja og hreinsa upp
