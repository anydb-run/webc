# Viršutinės juostos išorinių nuorodų meniu

Kodo talpinimo platformas, socialinių tinklų paskyras ar kitas išorines nuorodas sutelkite viename mygtuke. Kiekviena nuoroda atidariama naujame skirtuke, o adresą galima nukopijuoti per naršyklės dešiniojo pelės mygtuko meniu.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` atvaizduoja nuorodas perduodama tvarka. Kiekvienas elementas turi formatą `[raktas, adresas]`; prašome perduoti patikimus HTTP arba HTTPS adresus.
- Tuščias sąrašas mygtuko nevaizduoja. Esant vienam elementui, spustelėjus piktogramą nuoroda atidariama iškart. Esant keliems elementams, spustelėkite mygtuką arba paspauskite rodykles „aukštyn" ir „žemyn", kad išskleistumėte meniu, tada pasirinkite elementą rodyklėmis ir atidarykite jį paspaudę Enter. Paspaudus Esc meniu suskleidžiamas, o dėmesys grąžinamas mygtukui.
- `github` ir `atomgit` turi integruotas piktogramas bei platformos pavadinimus. Kiti raktai pagal numatytuosius nustatymus rodo grandinėlės piktogramą ir rakto pavadinimą. Rakto pavadinimas taip pat yra nuorodos CSS klasės vardas; jį galima naudoti su `:is(.LinkMenu.bsky, .LinkMenu .bsky)` nustatant `--link-icon: url('./svg/bsky.svg')`.
- `$i18n` grąžinamajame funkcijoje galima iškvieti `init(meniu pavadinimas, nuorodų pavadinimų sąrašas)` – pavadinimai atnaujinami pagal pradinę tvarką, dėmesys išsaugomas. Jei nuorodų pavadinimų sąrašas nenurodomas, naudojami numatytieji pavadinimai. Esant vienai nuorodai, mygtuko pavadinimui naudojamas pirmasis sąrašo elementas.
- `unmount()` suskleidžia meniu, pašalina mazgus ir klausytojus; jį galima kviesti pakartotinai.
