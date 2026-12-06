# Gennemsigtig flydende loftnavigation

Gennemsigtig kantefri navigationsbjælke med slots på begge sider. Understøtter automatisk sammenfoldning ved nedadgående rulning i beholderen og fremvisning ved opadgående rulning.

## Brugseksempel

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parametre og returværdier

- `dom`: Værtnoden, som komponenten knyttes til
- `scroll_view`: Valgfri beholder til overvågning af rullehændelser. Angives der en, aktiveres automatisk sammenfoldning ved nedadgående rulning og fremvisning ved opadgående rulning.
- Returnerer `[left, right, unmount]`: Beholderne til venstre- og højreslot samt oprydningsfunktion til frakobling
