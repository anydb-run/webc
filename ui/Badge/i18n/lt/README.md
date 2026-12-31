# Skaičiaus ženkliukų ir būsenos kapsulių stilius

Tik stiliaus pusperšais stiklinis mikro skalerių ženklelis (`.Badge`), derinantis pastelinės spalvos fono paviršių, ploną kontūrą ir viršutinį mikro blizgesį, pagal nutylėjimą naudoja `11px` pastovių pločių skaitmenų tipografiją, įmontuotos penkios semantinės variacijos: standartinė, pagrindinė, sėkmė, įspėjimas ir klaida.

## Prieigos pagrindai

Importavus stilius, tiesiog pridėkite `Badge` prie skaičiavimo elemento. Atnaujindami kiekį tiesiog pakeiskite tekstą, o keisdami būseną pakeiskite klases, pvz., `Ok`, `Err` – inicijuoti ar prenumeruoti nereikia. Naudodami spalvas būsenai žymėti, kartu išlaikykite ir tekstinį paaiškinimą.

## Naudojimo pavyzdys

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Stiliaus klasių aprašymas

- `.Badge`: bazinis stiklinis skaitiklio skalerių ženklelis (`20px` aukščio, `11px` šrifto dydis), įgalinta `tabular-nums` pastovių pločių skaitmenys
- `.Badge.Main`: pagrindinės spalvos, pastelinės atspalvio fonas ir kontūro etiketė
- `.Badge.Ok`: žalios spalvos, pastelinės atspalvio fonas ir kontūro etiketė
- `.Badge.Warn`: gintarinės spalvos, pastelinės atspalvio fonas ir kontūro etiketė
- `.Badge.Err`: raudonos spalvos, pastelinės atspalvio fonas ir kontūro etiketė
