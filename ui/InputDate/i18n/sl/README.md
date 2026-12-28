# Datum, mesec in leto lahko vnesete ročno ali izberete iz koledarja

Izberite zahtevano natančnost. Za datum odhoda uporabite `InputDate`, za mesec izstavnice `InputMonth`, za leto diplome pa `InputYear`. Pri mesecih in letih se domišljeni dnevi oziroma meseci ne dopolnjujejo.

```js
const departure = InputDate(form)
departure.init('Datum odhoda')
```

## Vnos in izbira

- Vnesite `20280229`, `2028/2/29` ali `2028-2-29`. Po pritisku na Enter ali zapustitvi polja se vrednost enotno prikaže kot `2028-02-29`. Neveljaven datum se pusti v izvirni obliki in prikaže se opozorilo; s tipko Esc se obnovi zadnja veljavna vrednost.
- Kliknite koledar na desni ali pritisnite ↓ v polju za vnos, da ga razširite. Z letom ali mesecem na vrhu lahko skočite na želeno izbiro, z gumboma levo in desno pa prehajate med meseci. Teden se začne v ponedeljek.
- S puščičnimi tipkami se premikajte po dnevih, s tipkama Page Up in Page Down prehajajte med meseci, z Enter ali preslednico pa izberite datum. S tipko Esc koledar skrijete; med pregledom se že izbrana vrednost ne spremeni.
- Spodaj lahko vrednost izbrišete ali s trenutnim datumom naprave izberete današnji dan, ta mesec oziroma leto.

## Natančnost in vračane vrednosti

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Mesec izstavnice')
bill.setVal('2026-06')
graduation.init('Leto diplome')
graduation.setVal('2024')
```

- Isti modul privzeto izpostavlja `InputDate`, poimenovano pa še `InputMonth` in `InputYear`. Vsi trije vstopi sprejemajo element za priklop in neobvezno funkcijo `onChange(value)`.
- Vrednosti so zaporedno v obliki `YYYY-MM-DD`, `YYYY-MM` in `YYYY`, leta pa segajo od 0001 do 9999. Ko je vrednost izbrisana, znaša `''`. Obvestilo se pošlje le, ko se spremeni uporabnikova oddana veljavna vrednost.
- `init(label)` posodobi plavajočo oznako. Ob preklopu jezika jo lahko znova pokličete; vnos, izbrana vrednost in položaj pregleda se ohranijo.
- `setVal(text, notify = false)` zapiše vrednost in jo oblikuje. V primeru uspeha vrne `true`, ob neveljavni vrednosti pa `false` in ohrani prejšnjo vrednost. Če kot drugi argument podate `true`, se ob spremembi vrednosti pošlje obvestilo.
- `getVal()` vrne zadnjo oddano veljavno vrednost. `input` je izvorni element polja za vnos in podpira nastavitve `name`, `required` ter `disabled`. Za prebrati izvirni še neodposlani vnos uporabite `input.value`.
- `unmount()` skrije koledar ter odstrani elemente in poslušalce dogodkov.
