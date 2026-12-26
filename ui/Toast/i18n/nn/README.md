# Stabelbar lettvarselelinje (støttar normal- og feiltilstand)

Vis meldingsfane som ligg stabla øvst til høgre på skjermen, og som kan lukkast manuelt eller forsvinne automatisk.

## Viktige punkt ved integrering

Éi tekstlinje brukar `toast(msg)` eller `toastErr(msg)`. Dersom du treng innebygde handlingar, brukar du `toastRender(render)`. `render(body, close)` kan returnere ein oppryddingsfunksjon. For vedvarande meldingar set du tidsavbrotet til 0 og lagrar den returnerte lukkefunksjonen, som du så kallar når oppgåva er ferdig.

## Bruksempel

```js
toast('Endringane er lagra', 3)
toastRender((body, close) => {
  body.textContent = 'Egendefinert innhald'
  close()
})
toastErr('Nettforespurnaden mislykka')
```

## Parameterar og eksport

- `toast(msg, timeout_s = 5, dom = null)`：Visar ei varselelinje med rein tekst og returnerer `close()`-funksjonen for å lukke, lukkar ikkje automatisk når `timeout_s = 0`
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` for å tilpasse innhaldet og returnerer ein oppryddingsfunksjon
- `toastErr(msg, timeout_s = 5, dom = null)`：Brukar den same underliggjande implementasjonen og viser ei varselelinje med raud feilstil
- Standardutporteringa er den same som `toast`
