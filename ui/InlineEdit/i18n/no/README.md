# Rediger én tekstlinje på stedet

Velegnet for kort tekst som brukernavn og kallenavn. Klikk på blyanten eller dobbeltklikk på den gjeldende verdien, så erstattes visningslinjen med et inndatafelt og originalteksten markeres. Trykk Enter eller klikk på haken for å lagre, trykk Esc eller klikk på kryss for å avbryte. Når fokus flyttes vekk, beholdes utkastet.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('Brukernavn', 'Dette brukernavnet er allerede tatt')
```

- `rename(value)` mottar teksten uten mellomrom i begge ender. Ved vellykket lagring returneres `1`, ved avslag returneres `0`, og ved nettverksfeil kastes unntaket direkte. Asynkron retur støttes.
- Tomt innhold kan ikke sendes inn. Hvis innholdet ikke har endret seg, foldes feltet vekk umiddelbart. Ved feilslått lagring beholdes inndataene, og man kan prøve igjen etter endringer. Den valgfrie funksjonen `onSaved(value)` kalles kun når endringen faktisk er lagret.
- Den siste parameteren er den native `autocomplete`-egenskapen til inndatafeltet, med `off` som standardverdi.
- `init(title, invalid?)` oppdaterer etiketten og avvisningsmeldingen. Kan kalles igjen ved språkskifte; den gjeldende inndataen beholdes.
- En ekstern knapp kan kalle `start()` for å starte redigering. Kall `unmount()` når du forlater siden.

Når flere inndatafelt skal sendes inn samtidig, kan `editForm` i [EditRow](https://webc.site/zh/ui/EditRow) brukes til å montere skjemaet på en egen side.
