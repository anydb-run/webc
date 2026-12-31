# Adaptívna lišta s ikonovými tlačidlami

Spustite `webc add DropBar`. Lišta s tlačidlami zobrazuje v rade kruhové ikony. Pri nedostatku miesta sa na poslednom mieste zobrazí trojuholníkové tlačidlo; po kliknutí sa rozbalí [DropGrid](https://webc.site/zh/ui/DropGrid). Po rozšírení kontajnera sa ďalšie tlačidlá vrátia do riadka.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Ďalšie spôsoby prihlásenia', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` prijíma kontajner, zoznam `[callback, názov triedy ikony]` a voliteľnú triedu štýlu lišty s tlačidlami. Štýly ikon, napríklad `.Google > .Ico`, sa uplatňujú v riadku aj v paneli.
- `init(title, label_li, aria_li?)` nastavuje názov pre čítačky obrazovky rozbaľovacieho tlačidla, text panela a voliteľný text pre čítačky obrazovky tlačidiel v riadku. Ak sa tretí parameter vynechá, použije sa text panela.
- `unmount()` odpojí sledovanie rozmerov, zatvorí vyskakovacie okno a odstráni tlačidlá.
