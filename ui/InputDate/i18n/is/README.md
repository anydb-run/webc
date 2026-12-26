# Dagsetningu, mánuð og ár má skrá inn handvirkt eða velja úr dagatali

Velja má nákvæmni eftir þörfum. Notaðu `InputDate` fyrir ferðadagsetningu, `InputMonth` fyrir reikningsmánuð og `InputYear` fyrir útskriftarár. Mánuðs- og ársgildi fylla ekki við fölsuðum dögum eða mánuðum.

```js
const departure = InputDate(form)
departure.init('Ferðadagsetning')
```

## Inntak og val

- Sláðu inn `20280229`, `2028/2/29` eða `2028-2-29`; eftir að ýtt er á Enter eða farið er úr inntaksreitnum er gildið birt sem `2028-02-29`. Ógild dagsetning er skilin eftir óbreytt ásamt ábendingu; ýttu á Esc til að endurheimta síðasta gilda gildi.
- Smelltu á dagatalið hægra megin eða ýttu á ↓ í inntaksreitnum til að víkka það út. Smelltu á árið eða mánuðinn efst til að fara beint í viðeigandi val; notaðu hnappa til hægri og vinstri til að fletta. Vikan byrjar á mánudegi.
- Notaðu örvar til að færa valið innan dagatalisins, Page Up og Page Down til að fletta, og Enter eða Bólunarsía til að velja. Ýttu á Esc til að fella dagatalið saman; valið breytist ekki meðan skoðað er.
- Í neðri hluta er hægt að hreinsa gildið eða velja daginn í dag, þennan mánuð eða þetta ár út frá staðbundnum tíma tækisins.

## Nákvæmni og skilgildi

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Reikningsmánuður')
bill.setVal('2026-06')
graduation.init('Útskriftarár')
graduation.setVal('2024')
```

- Sama eining útflýtur sjálfgefið `InputDate` og nafngreint `InputMonth` og `InputYear`. Allir þrír aðgangarnir taka við festingarrúmi og valfrjálsu `onChange(value)`.
- Gildin eru í röðinni `YYYY-MM-DD`, `YYYY-MM`, `YYYY`; ársmál er 0001 til 9999. Þegar hreinsað er er gildið `''`. Tilkynning berst aðeins þegar gilda gildi sem notandinn hefur sent inn breytist.
- `init(label)` uppfærir fljótandi merkingu. Hægt er að kalla hana aftur þegar skipt er um tungumál; inntak, val og skoðunarstaða haldast óbreytt.
- `setVal(text, notify = false)` skrifar gildið og jafnar sniðið. Hún skilar `true` ef hún tekst, en `false` ef gildið er ógilt og upprunalega gildið er haldið. Ef `true` er sent með, tilkynnir hún um breytingu á gildinu.
- `getVal()` skilar síðasta gilda gildi sem sent var inn. `input` er upprunalegur inntaksreitur og styður `name`, `required` og `disabled`. Til að lesa óbreytt gildi sem ekki hefur verið sent, notaðu `input.value`.
- `unmount()` fellur dagatalið saman og fjarlægir hnúta og hlustendur.
