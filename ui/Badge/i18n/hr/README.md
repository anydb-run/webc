# Stilske značke za brojanje i pilule za status

Čisto stilizirana poluprozirorna staklena mikro pilulasta značka (`.Badge`), s pastelnom podlogom, tankom konturom i blagim gornjim sjajem, zadano koristi tipografiju s tabularnim brojevima od `11px`, s ugrađenih pet semantičkih varijanti: osnovna, primarna, uspjeh, upozorenje i greška.

## Ključne točke integracije

Nakon uvoza stilova jednostavno dodajte `Badge` na čvor za brojanje. Pri ažuriranju broja izravno promijenite tekst, a pri prebacivanju stanja zamijenite klase poput `Ok` i `Err` — bez potrebe za inicijalizacijom ili pretplatom. Kada za prikaz stanja koristite boje, istovremeno zadržite i tekstualni opis.

## Primjeri upotrebe

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Objašnjenja stilskih klasa

- `.Badge`: osnovna staklena brojačka pilula (visina `20px`, veličina fonta `11px`), s aktiviranim tabularnim brojevima `tabular-nums`
- `.Badge.Main`: značka s pastelnom primarnom podlogom i konturom
- `.Badge.Ok`: značka s pastelnom zelenom podlogom i konturom
- `.Badge.Warn`: značka s pastelnom jantarnom podlogom i konturom
- `.Badge.Err`: značka s pastelnom crvenom podlogom i konturom
