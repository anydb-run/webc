# Automaticky rozvrhovaná nabídka s ikonami

Spusťte `webc add DropGrid`. Kulaté trojúhelníkové tlačítko rozbalí panel s ikonami, vhodný do nástrojových lišt a přihlašovacích okýnek. Panel podle šířky kontejneru, volného místa ve viewportu a délky nejdelšího popisku zvolí počet řádků a sloupců; poslední řádek je zarovnán na střed. Při nedostatečné výšce lze panel posouvat.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Další akce', ['Zkopírovat', 'Sdílet'])
```

- `DropGrid(dom, item_li, cls?)` rozmístí ikony podle šířky `dom`. `cls` je styl spouštěcího tlačítka, výchozí hodnota je `BtnC`.
- Každá položka má tvar `[callback, třída ikony]`, ikona se nastavuje přes `.CopyIcon > .Ico`. `init(title, label_li)` synchronně aktualizuje název tlačítka pro čtečky obrazovky i texty voleb; již rozbalený panel se přeměří.
- Šipkami lze přejít do jiného řádku nebo se pohybovat vodorovně, Enter provede akci a Esc panel sbalí a vrátí fokus tlačítku. Komponenta využívá logiku umístění a zavírání z [DropMenu](https://webc.site/zh/ui/DropMenu). Před odstraněním zavolejte `unmount()`.
- Pokud chcete některá tlačítka zobrazit přímo mimo panel, použijte [DropBar](https://webc.site/zh/ui/DropBar).
