# Skift en indstilling

Klik på teksten, klik på kontakten, eller tryk på mellemrumstasten efter fokus. Kontakten bruger en indbygget afkrydsningsfelt og understøtter formularafgivning, nulstilling og tastaturbetjening.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Bestående profilbillede')
```

- `Switch(dom, checked, onChange)` er som standard slukket. Når brugeren skifter, kaldes den valgfrie `onChange(checked)` med en boolesk værdi.
- `init(text)` indstiller den synlige etiket og navnet for skærmoplæsning. Funktionen kan kaldes igen, når sproget skiftes, mens kontaktens status bevares.
- Læs eller indstil status med `input.checked`. Værditildeling i koden udløser ikke callbacken. Indstil `input.disabled = true` for midlertidigt at deaktivere kontakten.
- Kald `unmount()` for at fjerne noden og eventlytterne.
