# Nedragsmeny för åtgärder

Expandera åtgärderna med triangelknappen. Menyn visas överst i webbläsaren och kan placeras i ett pop-up-fönster eller en rullningsbar lista. Den döljs automatiskt när du klickar utanför menyn eller rullar i listan.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Fler åtgärder', ['Byt namn', 'Skapa kopia'])
```

- `DropMenu` är lämplig för textbaserade åtgärder. För ett enda alternativ centreras ikon och text. För en meny med flera alternativ bestäms bredden av den längsta raden, och texten justeras till vänster.
- Varje menyalternativ är `[callback, ikonklass?]`. Om en klass anges kan ikonen ställas in med `.klass > .Ico`.
- Den tredje parametern är stilklassen för utlösarknappen. `DropMenu` använder som standard `BtnIco`.
- Anropa `init(menynamn, menyalternativens texter)` i `$i18n`-callbacken för att byta språk. Knappen och menyn delar samma tillgänglighetsnamn, och ingen infonudle visas vid hovring.
- Använd piltangenterna uppåt och nedåt för att öppna menyn eller flytta fokus. Tryck på Enter för att utföra åtgärden och på Esc för att dölja menyn och återgå till utlösarknappen.
- Anropa `unmount()` för att ta bort komponenten och dess lyssnare.

## Integrationspunkter

Tillhandahåll först klickcallbacken för varje alternativ. Använd sedan `init(trigger, label_li)` för att ställa in namnen på knappen och menyalternativen i samma ordning. Om du endast byter språk behöver du bara återställa etiketterna. Anropa `unmount()` vid avmontering.

## Parametrar och export

- Standardexporten är `DropMenu(dom, item_li, cls = 'BtnIco')` och returnerar `[init, unmount]`. Varje element är `[pick, iconClass?]`, och `cls` är stilklassen för utlösarknappen.
- Namngiven export: `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)` returnerar `[init, buttons, unmount]`. `panel_cls` lägger till en panelklass, `fit(menu, width, height)` justerar layouten för det flytande lagret, och `nextRow(buttons, index, delta)` hanterar piltangentflytt i en flerradig rutnätslayout.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` tar emot en redan skapad menypunktsnod och returnerar `[init, unmount]`. Efter val döljs menyn först, därefter anropas `onPick(index)`, och den ursprungliga nativa länkningen bevaras. För externa länkar kan [LinkMenu](https://webc.site/zh/ui/LinkMenu) användas direkt.

För ikonpaneler används [DropGrid](https://webc.site/zh/ui/DropGrid), för automatisk inkapsling av knappar används [DropBar](https://webc.site/zh/ui/DropBar), och för att markera det aktuella alternativet används [DropChoice](https://webc.site/zh/ui/DropChoice).
