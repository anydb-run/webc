# Adaptivní lišta s ikonovými tlačítky

Spusťte `webc add DropBar`. Lišta zobrazí řadu kruhových ikon v zadaném pořadí. Při nedostatku místa se na poslední pozici objeví trojúhelníkové tlačítko; po kliknutí se rozbalí [DropGrid](https://webc.site/zh/ui/DropGrid). Jakmile se kontejner rozšíří, další tlačítka se vrátí do řádku.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Další způsoby přihlášení', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` přijímá kontejner, seznam `[konečná funkce, název třídy ikony]` a volitelnou třídu stylu lišty. Styly ikon, například `.Google > .Ico`, se použijí jak v řádku, tak v panelu.
- `init(title, label_li, aria_li?)` nastaví název pro čtečky obrazovky u rozbalovacího tlačítka, text panelu a volitelný text pro čtečky obrazovky u tlačítek v řádku. Pokud se třetí parametr vynechá, použije se text panelu.
- `unmount()` odpojí sledování velikosti, zavře vyskakovací panel a odstraní tlačítka.
