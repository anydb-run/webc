# Ponuka akcií v rozbaľovacom zozname

Akcie rozbaľte tlačidlom s trojuholníkom. Ponuka sa zobrazuje na najvyššej úrovni prehliadača; môže byť umiestnená vo vyskakovacom okne alebo v posúvateľnom zozname. Po kliknutí mimo ponuky alebo posúvaní zoznamu sa automaticky zbalí.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Ďalšie akcie', ['Prenamenovať', 'Vytvoriť kópiu'])
```

- `DropMenu` je vhodný pre textové akcie. Ikona a text jednej položky sú zarovnané na stred. Šírka ponuky s viacerými položkami sa určí podľa najdlhšieho riadka, text je zarovnaný doľava.
- Každá položka ponuky má tvar `[callback, názov triedy štýlu ikony?]`. Ak sa zadeje názov triedy, ikonu možno nastaviť pomocou `.trieda > .Ico`.
- Tretí parameter je názov triedy štýlu spúšťacieho tlačidla. `DropMenu` predvolene používa `BtnIco`.
- V callbacku `$i18n` zavolajte `init(názov ponuky, zoznam textov položiek)` a jazyk sa prepne. Tlačidlo a ponuka zdieľajú ten istý názov pre bezbariérové rozhranie; pri najazdení sa nezobrazuje bublinka.
- Kľúčmi hore a dole otvoríte ponuku alebo presuniete zameranie, klávesou Enter akciu vykonáte a klávesou Esc ponuku zbalíte a preskočíte na spúšťacie tlačidlo.
- Zavolaním `unmount()` odstránite komponent aj odpočúvače.

## Hlavné body integrácie

Najprv poskytnite callbacky na kliknutie pre jednotlivé položky a potom pomocou `init(trigger, label_li)` v rovnakom poradí nastavte názvy tlačidla a položiek ponuky. Pri zmene iba jazyka stačí znova nastaviť štítky. Pri odinštalovaní zavolajte `unmount()`.

## Parametre a exporty

- Predvolene sa exportuje `DropMenu(dom, item_li, cls = 'BtnIco')`, ktorý vracia `[init, unmount]`. Každá položka má tvar `[pick, iconClass?]`, `cls` je názov triedy štýlu spúšťacieho tlačidla.
- Názvovo sa exportuje `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)`, ktorý vracia `[init, buttons, unmount]`. `panel_cls` pridáva triedu panela, `fit(menu, width, height)` upravuje rozloženie plávajúcej vrstvy a `nextRow(buttons, index, delta)` spracúva pohyb smerovými klávesami vo viaceroradovej mriežke.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` prijíma už vytvorený uzol položky ponuky a vracia `[init, unmount]`. Po výbere sa najprv ponuka zbalí a následne sa zavolá `onPick(index)`, pričom sa zachová pôvodné natívne preskakovanie odkazu. Ponuky s externými odkazmi možno priamo použiť pomocou [LinkMenu](https://webc.site/zh/ui/LinkMenu).

Panel s ikonami používa [DropGrid](https://webc.site/zh/ui/DropGrid), automatické zbalenie tlačidiel používa [DropBar](https://webc.site/zh/ui/DropBar) a ak treba označiť aktuálnu položku, použite [DropChoice](https://webc.site/zh/ui/DropChoice).
