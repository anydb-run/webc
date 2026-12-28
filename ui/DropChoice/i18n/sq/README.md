# Menu rëzues me zgjedhje të vetme me shigjetë

Ekzekuto `webc add DropChoice`. I është e përshtatshme për ndryshimin e një mjedisit pranë një titulli të fiksuar. Elementi aktual përdor tekst kaluar dhe një shigjetë SVG në anën e majtë; kur zgjerohet përsëri, fokusi bie mbi elementin aktual.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Hyje me telefon', ['Hyje me fjalëkalim', 'Hyje me SMS'], 0)
```

- `DropChoice(dom, pick_li, cls?)` merr thirrjet e kthimit të opsioneve në rend; stili i parazgjedhur i butonit aktivizues është `BtnIco`.
- `init(title, label_li, index?)` cakon emrin për lexuesin e ekranit, tekstin e opsioneve dhe treguesin e përzgjedhur që fillon nga zero. Herën e parë, elementi i parë zgjidhet si parazgjedhje. Kur ndryshohet gjuha, duke lëshuar treguesin ruhet përzgjedhja.
- Pas përzgjedhjes, menuja mblidhet dhe thirret thirrja e kthimit përkatëse. Tasterët e shigjetave lart-poshtë lëvizin fokusin, Esc anulon. `unmount()` heq butonin, panelin dhe dëgjuesit.
- Për veprime njëherëshe përdorni [DropMenu](https://webc.site/zh/ui/DropMenu), për rrjetën e ikonave përdorni [DropGrid](https://webc.site/zh/ui/DropGrid).
