# Jednosběhová rozbalovací nabídka se šipkou

Spusťte `webc add DropChoice`. Vhodné pro přepínání jednoho režimu vedle pevného názvu. Aktuální položka používá modré písmo a SVG šipku vlevo; při znovuotevření se zaměření přesune na aktuální položku.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Mobilní přihlášení', ['Přihlášení heslem', 'Přihlášení SMS'], 0)
```

- `DropChoice(dom, pick_li, cls?)` přijímá zpětná volání pro volby v pořadí; výchozí styl tlačítka spouštěče je `BtnIco`.
- `init(title, label_li, index?)` nastaví název pro čtečku obrazovky, texty voleb a vybraný index počítaný od nuly. Při prvním spuštění je výchozím výběrem první položka. Při přepínání jazyka lze vynechat index a tím zachovat stávající výběr.
- Po výběru se nabídka zavře a spustí se odpovídající zpětné volání. Šipky nahoru a dolů posouvají zaměření, Esc zruší. `unmount()` odebere tlačítko, panel i naslouchatele.
- Pro jednorázové operace použijte [DropMenu](https://webc.site/zh/ui/DropMenu), pro mřížku ikon [DropGrid](https://webc.site/zh/ui/DropGrid).
