# Kuupäeva, kuud ja aastat saab sisestada käsitsi või valida kalendrist

Valige vajaduse korral täpsus. Väljumiskuupäevaks kasutage `InputDate`, arvekuuks `InputMonth` ja lõpetamisaastaks `InputYear`. Kuud ja aastat ei täiendata väljamõeldud päevade või kuudega.

```js
const departure = InputDate(form)
departure.init('Väljumiskuupäev')
```

## Sisestamine ja valimine

- Sisestage `20280229`, `2028/2/29` või `2028-2-29`. Enteri vajutamisel või sisestusväljalt lahkudes kuvatakse ühtlaselt `2028-02-29`. Kehtetu kuupäev jäetakse muutmata ja kuvatakse teade; Esci vajutades taastatakse viimane kehtiv väärtus.
- Klõpsake paremal asuvat kalendrit või vajutage sisestusväljal ↓, et see avada. Ülemise aasta või kuu klõpsamine võimaldab otse valida; vasak- ja parempoolsete nuppudega saab lehekülgi vahetada. Iga nädal algab esmaspäevast.
- Liikuge kuupäevarakkude vahel suunanuppudega, vahetage lehekülgi Page Up ja Page Down ning valige Enteri või tühikuklahviga. Esci vajutades kalender sulgub; sirvimise ajal valitud väärtust ei muudeta.
- Allosas saab väärtuse tühjendada või seadme kohaliku kuupäeva põhjal valida tänase kuupäeva, käesoleva kuu või käesoleva aasta.

## Täpsus ja tagastatavad väärtused

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Arvekuu')
bill.setVal('2026-06')
graduation.init('Lõpetamisaasta')
graduation.setVal('2024')
```

- Sama moodul eksportib vaikimisi `InputDate` ning nimeliselt `InputMonth` ja `InputYear`. Kõik kolm sisendpunkti võtavad vastu kinnitamiskonteineri ja valikulise `onChange(value)` funktsiooni.
- Väärtused on vastavalt kujul `YYYY-MM-DD`, `YYYY-MM` ja `YYYY`. Aastate vahemik on 0001 kuni 9999. Tühja väärtuse korral on tulemuseks `''`. Teade saadetakse ainult siis, kui kasutaja esitatud kehtiv väärtus muutub.
- `init(label)` uuendab hõljuvat silti. Keele vahetamisel saab funktsiooni uuesti kutsuda; sisestus-, valimis- ja sirvimisasend säilib.
- `setVal(text, notify = false)` kirjutab väärtuse ja vormindab selle. Edu korral tagastab `true`, kehtetu väärtuse korral `false` ning jätab senise väärtuse alles. Kui edastada `true`, saadetakse väärtuse muutumisel teade.
- `getVal()` tagastab viimati esitatud kehtiva väärtuse. `input` on päris sisestusväli, millele saab määrata `name`, `required` ja `disabled`. Esitamata algse teksti lugemiseks kasutage `input.value`.
- `unmount()` sulgeb kalendri ning eemaldab sõlmed ja kuulajad.
