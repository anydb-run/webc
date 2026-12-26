# Dropdown-handlingsmenu

Udvid handlingerne med trekantsknappen. Menuen vises øverst i browseren og kan placeres i en pop-op eller et rullende listeområde. Den foldes automatisk sammen, når der klikkes uden for menuen, eller når listen rulles.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Flere handlinger', ['Omdøb', 'Opret kopi'])
```

- `DropMenu` egner sig til tekstbaserede handlinger. Ikon og tekst for et enkelt element er centreret sammen. En menu med flere elementer får sin bredde bestemt af den længste række, og teksten er venstrejusteret.
- Hvert menuelement er `[callback, ikonstilklassens navn?]`. Hvis der angives en klasse, kan ikonet indstilles med `.klasse > .Ico`.
- Det tredje parameter er stilklassen for udløserknappen. `DropMenu` bruger som standard `BtnIco`.
- Kald `init(menu navn, menuelementers tekstliste)` i `$i18n`-callbacken for at skifte sprog. Knappen og menuen deler samme tilgængelighedsnavn, og der vises ingen tekstboble ved hover.
- Brug piletasterne op/ned til at åbne menuen eller flytte fokus. Tryk Enter for at udføre handlingen, og tryk Esc for at folde menuen sammen og vende tilbage til udløserknappen.
- Kald `unmount()` for at fjerne komponenten og dens eventlyttere.

## Integrationspunkter

Angiv først klikcallbacken for hvert element, og brug derefter `init(trigger, label_li)` til at indstille navnene på knappen og menuelementerne i samme rækkefølge. Ved kun at skifte sprog skal etiketterne blot nulstilles. Kald `unmount()` ved afinstallation.

## Parametre og eksport

- Standardeksporten er `DropMenu(dom, item_li, cls = 'BtnIco')`, som returnerer `[init, unmount]`. Hvert element er `[pick, iconClass?]`, og `cls` er stilklassen for udløserknappen.
- Navngivet eksport er `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)`, som returnerer `[init, buttons, unmount]`. `panel_cls` føjes til panelstilklassen, `fit(menu, width, height)` justerer det svævende overlays layout, og `nextRow(buttons, index, delta)` håndterer navigering med piletasterne i et flerlinjet gitter.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` modtager et allerede oprettet menupunktsnode og returnerer `[init, unmount]`. Efter et valg foldes menuen først sammen, hvorefter `onPick(index)` kaldes, mens den oprindelige native navigation i linket bevares. Eksterne menuer kan bruges direkte med [LinkMenu](https://webc.site/zh/ui/LinkMenu).

Ikonpanelet bruger [DropGrid](https://webc.site/zh/ui/DropGrid), automatisk indpakning af knapper bruger [DropBar](https://webc.site/zh/ui/DropBar), og markering af det aktuelle element bruger [DropChoice](https://webc.site/zh/ui/DropChoice).
