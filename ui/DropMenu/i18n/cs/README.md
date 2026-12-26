# Seskakovací operační menu

Rozbalovací operace pomocí trojúhelníkového tlačítka. Menu se zobrazuje na horní úrovni prohlížeče a lze ho umístit do vyskakovacího okna nebo do scrollovacího seznamu. Kliknutím mimo menu nebo do scrollovacího seznamu se automaticky sbalí.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Více operací', ['Přejmenovat', 'Vytvořit kopii'])
```

- `DropMenu` je vhodný pro operace s textem. U jednotlivé položky je ikona zarovnaná s textem do středu. U menu s více položkami se šířka určuje podle nejdelšího řádku, text je zarovnaný vlevo.
- Každá položka menu je ve formátu `[volání zpět, třída stylu ikony?]`. Při zadání názvu třídy lze ikonu nastavit pomocí `.třída > .Ico`.
- Třetí parametr je název třídy stylu tlačítka spouštěče. `DropMenu` implicitně používá `BtnIco`.
- V odvolávací funkci `$i18n` stačí zavolat `init(název_menu, seznam_textů_položek)` pro přepnutí jazyka. Tlačítko a menu sdílejí stejný název pro přístupnost, při najetí se nezobrazuje vyskakovací popisek.
- Šipkami nahoru/dolů se menu rozbalí nebo přesune fokus, Enterem se vykoná akce, Esc menu sbalí a vrátí fokus na tlačítko spouštěče.
- Voláním `unmount()` se odstraní komponenta i posluchači událostí.

## Základní body napojení

Nejprve poskytněte odvolávací funkci pro kliknutí na každou položku, poté pomocí `init(trigger, label_li)` nastavte názvy tlačítek a položek menu ve stejném pořadí. Při změně pouze jazyka stačí znovu nastavit popisky. Při odpojení zavolejte `unmount()`.

## Parametry a exporty

- Výchozí export `DropMenu(dom, item_li, cls = 'BtnIco')` vrací `[init, unmount]`. Každá položka má tvar `[pick, iconClass?]`, `cls` je název třídy stylu tlačítka spouštěče.
- Jmenovaný export `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)` vrací `[init, buttons, unmount]`. `panel_cls` přidává třídu panelu, `fit(menu, width, height)` upravuje rozložení plavoucí vrstvy, `nextRow(buttons, index, delta)` ošetřuje pohyb šipkovými klávesami v mřížce s více řádky.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` přijímá již vytvořený uzel nabídkové položky a vrací `[init, unmount]`. Po výběru se nejprve nabídka skryje a poté se zavolá `onPick(index)`, přičemž se zachová původní nativní přesměrování odkazu. Nabídky s externími odkazy lze přímo použít prostřednictvím [LinkMenu](https://webc.site/zh/ui/LinkMenu).

Pro panel ikon se používá [DropGrid](https://webc.site/zh/ui/DropGrid), pro automatické skládání tlačítek [DropBar](https://webc.site/zh/ui/DropBar) a pro označení aktuální položky [DropChoice](https://webc.site/zh/ui/DropChoice).
