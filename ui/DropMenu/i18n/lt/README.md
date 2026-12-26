# Išskleidžiamųjų veiksmų meniu

Veiksmus išskleiskite paspaudę trikampio mygtuką. Meniu rodomas viršutiniame naršyklės sluoksnyje ir gali būti talpinamas iššokančiame lange ar slenkamame sąraše. Paspaudus už meniu ribų arba slenkant sąrašą, jis automatiškai suskleidžiamas.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Daugiau veiksmų', ['Pervadinti', 'Sukurti kopiją'])
```

- `DropMenu` tinka tekstiniams veiksmams. Vieno elemento piktograma ir tekstas centruojami kartu. Daugiuelementio meniu plotis nustatomas pagal ilgiausią eilutę, o tekstas išlyginamas į kairę.
- Kiekvienas meniu elementas pateikiamas kaip `[atgalinis kvikimas, piktogramos stiliaus klasė?]`. Nurodžius klasę, piktogramą galima nustatyti naudojant `.klasė > .Ico`.
- Trečiasis parametras – paleidimo mygtuko stiliaus klasė. `DropMenu` pagal numatytuosius nustatymus naudoja `BtnIco`.
- Kalbą galima keisti `$i18n` atgaliniame kvikime iškviečiant `init(meniu pavadinimas, meniu elementų tekstų sąrašas)`. Mygtukas ir meniu naudoja tą patį prieinamumo pavadinimą, o užvedus žymeklį iššokantis langelis nerodomas.
- Viršutinės ir apatinės rodyklės atidaro meniu arba perkelia fokusą, Enter – vykdo veiksmą, o Esc – suskleidžia meniu ir grąžina fokusą paleidimo mygtukui.
- Iškviečus `unmount()`, komponentas ir klausytojai pašalinami.

## Integruavimo pagrindai

Pirmiausia pateikite kiekvieno elemento paspaudimo atgalinį kvikimą, tada ta pačia tvarka nustatykite mygtuko ir meniu elementų pavadinimus naudodami `init(trigger, label_li)`. Keičiant tik kalbą, pakanka iš naujo nustatyti žymas. Atjungiant komponentą, iškvieskite `unmount()`.

## Parametrai ir eksportas

- Numatytasis eksportas `DropMenu(dom, item_li, cls = 'BtnIco')` grąžina `[init, unmount]`. Kiekvienas elementas pateikiamas kaip `[pick, iconClass?]`, o `cls` – paleidimo mygtuko stiliaus klasė.
- Vardinis eksportas `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)` grąžina `[init, buttons, unmount]`. `panel_cls` pridedamas prie skydelio klasių, `fit(menu, width, height)` reguliuoja išskleidžiamojo sluoksnio išdėstymą, o `nextRow(buttons, index, delta)` apdoroja krypties klavišų perjungimą daugiueilutėje tinklelio schemoje.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` priima jau sukurtus meniu elementų mazgus ir grąžina `[init, unmount]`. Pasirinkus pirmiausia uždaromas meniu, tada iškviečiama `onPick(index)`, išsaugomas natūralus nuorodos perėjimas. Išorinių nuorodų meniu galima naudoti tiesiogiai [LinkMenu](https://webc.site/zh/ui/LinkMenu).

Piktogramų skydeliui naudojamas [DropGrid](https://webc.site/zh/ui/DropGrid), automatiškai sutalpintiems mygtukams – [DropBar](https://webc.site/zh/ui/DropBar), o dabartiniam elementui pažymėti – [DropChoice](https://webc.site/zh/ui/DropChoice).
