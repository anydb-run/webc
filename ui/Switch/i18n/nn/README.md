# Byt ein innstilling

Du kan byte ved å klikke på teksten, klikke på bryteren eller fokusere og trykkje mellomrom. Brytaren bruker ein innebygd avkryssingsboks og støttar innsending av skjema, tilbakestilling og tastaturstyring.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Allereie profilbilete')
```

- `Switch(dom, checked, onChange)` er avslått som standard. Når brukaren byter, blir den valfrie funksjonen `onChange(checked)` kalla med ein boolesk verdi.
- `init(text)` set den synlege etiketten og namnet for skjermlesaren. Du kan kalle funksjonen på nytt når språket blir bytt, utan at brytarstatusen endrar seg.
- Les eller sett statusen med `input.checked`. Tildeling i kode utløyser ikkje tilbakekallet. Du kan deaktivere brytaren mellombels ved å setje `input.disabled = true`.
- Kall `unmount()` for å fjerne noden og hendinglyttarane.
