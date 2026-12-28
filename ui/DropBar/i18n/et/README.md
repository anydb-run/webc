# Adaptiivne ikoonide nupuriba

Käivitage `webc add DropBar`. Nupuriba kuvab järjestikku ühe rea ringikujulisi ikoone. Kui ruumi napib, kuvatakse viimasesse kohta kolmnurkne nupp, mille klõpsamisel avaneb [DropGrid](https://webc.site/zh/ui/DropGrid). Pärast konteineri laiendamist lisanduvad rohkem nuppe tagasi reasse.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Lisaviisid sisse logimiseks', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` võtab vastu konteineri, `[tagasiside, ikooni klassinimi]` loendi ja valikulise nupuriba stiiliklassi. Ikooni stiil, näiteks `.Google > .Ico`, rakendub nii reas kui ka paneelis.
- `init(title, label_li, aria_li?)` määrab laiendatava nupu ekraanilugeja nimetuse, paneeli teksti ja valikulise reas kuvatavate nuppude ekraanilugeja teksti. Kui kolmas argument jäetakse välja, kasutatakse paneeli teksti.
- `unmount()` katkestab suuruse jälgimise, sulgeb hüpikakna ja eemaldab nupu.
