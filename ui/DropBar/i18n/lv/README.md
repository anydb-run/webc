# Adaptīvās ikonu pogu josla

Izpildiet `webc add DropBar`. Pogu josla secīgi parāda vienu rindu ar apaļām ikonām. Ja nepietiek vietas, pēdējā pozīcijā tiek parādīta trīsstūrveida poga; noklikšķinot uz tās, tiek atvērts [DropGrid](https://webc.site/zh/ui/DropGrid). Kad konteiners kļūst platāks, vairāk pogu atgriežas rindā.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Vairāk pieteikšanās veidu', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` pieņem konteineru, `[apstrādātājs, ikonas klases nosaukums]` sarakstu un opcionālu pogu joslas stilu klasi. Ikonu stili, piemēram, `.Google > .Ico`, tiek piemēroti gan rindā, gan panelī.
- `init(title, label_li, aria_li?)` iestata paplašināšanas pogas ekrāna lasītāja nosaukumu, paneļa tekstu un opcionālu rindā esošo pogu ekrāna lasītāja tekstu. Ja trešais parametrs tiek izlaists, tiek izmantots paneļa teksts.
- `unmount()` pārtrauc izmēra novērošanu, aizver uzlidojošo logu un noņem pogas.
