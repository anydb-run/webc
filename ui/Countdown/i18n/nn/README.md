# Nedteljing i ringform

Den svarte bogen blir kortare i takt med at tida går, og attverande sekund blir vist i midtpunktet. Kan plasserast ved sida av knappetekst eller brukast på eiga hand.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` returnerer ein startfunksjon og ein avinstallasjonsfunksjon. Startfunksjonen kallar tilbakegåinga med ein gong, og etterfølgjande blir verdien oppdatert éin gong i sekundet. Når nedteljinga er slutt, blir `0` send til tilbakegåinga og ringen blir skjult.
- `init(seconds, end?)` tek imot det totale talet på sekund og eit valfritt sluttidstempel (millisekund). Dersom sluttida blir utelaten, byrjar nedteljinga no. For å gjenopptake ein eksisterande nedteljing sender ein med det opphavlege talet på sekund og sluttida, og bogen held fram frå den noverande framdrifta.
- Når `init` blir kalla på nytt, erstattar han den førre nedteljinga. `init(0)` avsluttar med ein gong, medan `unmount()` fjernar tidtakeren og tek bort ringen.
