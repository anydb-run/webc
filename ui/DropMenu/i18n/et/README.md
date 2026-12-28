# Langev toimingute menüü

Avage toimingud kolmnurgaknapi vajutamisel. Menüü kuvatakse brauseri ülemises kihis ning seda saab paigutada pop-up'aknasse või keritava loendisse. Menüü sulgub automaatselt, kui klõpsatakse menüü väljastpoolt või keritatakse loendit.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Rohkem toiminguid', ['Nimetamine ümber', 'Koopia loomine'])
```

- `DropMenu` sobib tekstipõhiste toimingute jaoks. Üksiku elemendi ikoon ja tekst on tsentreeritud. Mitme elemendiga menüü laius määratakse pikima rea järgi ning tekst on vasakule joondatud.
- Iga menüüelement on vormis `[tagasiside, ikooni stiiliklass?]`. Kui antakse klassinimi, saab ikooni määrata kujul `.klassinimi > .Ico`.
- Kolmas parameeter on käivitusknapi stiiliklass. `DropMenu` kasutab vaikimisi `BtnIco`.
- Keelte vahetamiseks kutsuge `$i18n` tagasisidefunktsioonis `init(menüü nimi, menüüelementide tekstiloend)`. Nupp ja menüü jagavad sama juurdepääsetavuse nime ning hõljukteavet ei kuvata.
- Menüü avamiseks või fookuse nihutamiseks kasutage üles- ja allanooli; täitmiseks vajutage Enteri ja menüü sulgemiseks ning käivitusknapi juurde naasmiseks Esci.
- Komponendi ja kuulajate eemaldamiseks kutsuge `unmount()`.

## Kasutuselevõtu põhipunktid

Esitage kõigepealt iga elemendi klõpsutagasiside ning seejärel määrake sama järjekorras nupu ja menüüelementide nimed funktsiooniga `init(trigger, label_li)`. Keelt vahetades piisab siltide uuesti seadmisest. Desinstallimisel kutsuge `unmount()`.

## Parameetrid ja eksport

- Vaikimisi eksport `DropMenu(dom, item_li, cls = 'BtnIco')` tagastab `[init, unmount]`. Iga element on vormis `[pick, iconClass?]` ning `cls` on käivitusknapi stiiliklass.
- Nimetud eksport `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)` tagastab `[init, buttons, unmount]`. `panel_cls` lisab paneelile klassinime, `fit(menu, width, height)` kohandab hõljukkihi paigutust ning `nextRow(buttons, index, delta)` töötleb mitmerealise ruudustiku suunanooltega liikumist.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` võtab vastu juba loodud menüüelemendi sõlme ja tagastab `[init, unmount]`. Pärast valimist tõmmatakse menüü esmalt kokku ja seejärel kutsutakse välja `onPick(index)`, säilitades lingi algse ümbersuunamise. Väliseid linke sisaldavaid menüüsid saab otse kasutada [LinkMenu](https://webc.site/zh/ui/LinkMenu) abil.

Ikoonipaneeliks kasutatakse [DropGrid](https://webc.site/zh/ui/DropGrid), nuppude automaatseks kokkupanekuks [DropBar](https://webc.site/zh/ui/DropBar) ning aktiivse elemendi tähistamiseks [DropChoice](https://webc.site/zh/ui/DropChoice).
