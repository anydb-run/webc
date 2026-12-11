# Stabelbar lettvarselelinje (støttar normal- og feiltilstand)

Vis meldingsfane som ligg stabla øvst til høgre på skjermen, og som kan lukkast manuelt eller forsvinne automatisk.

## Bruksempel

```js
toast('Endringane er lagra', 3)
toastErr('Nettforespurnaden mislykka')
```

## Parameterar og eksport

- `toast(msg_or_render, timeout_s = 5, dom, cls)`：viser ei varslingslinje og returnerer ein `close()`-funksjon for å lukke; ved `timeout_s = 0` lukkar ho ikkje automatisk
- `toastErr(msg_or_render, timeout_s = 5, dom)`：viser ei varslingslinje med raud feilstil
- Standardutporteringa er den same som `toast`
