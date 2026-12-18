# Zgornja vrstica napredka osvežitve z zakasnjeno prikazovanjem (podpira enolično idempotentnost in hkratno štetje)

Na vrhu vidnega polja prikaže zakasnjeno vrstico napredka nalaganja; privzeta zakasnitev znaša 200 milisekund, da se izogiba utripanju pri hitrih zahtevah, več hkratnih klicev pa se samodejno združi v eno samo vrstico napredka.

## Primer uporabe

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parametri in izvozi

- `barStart(delay_ms = 200, host = null)`: zažene eno število nalaganja in vrne idempotentno funkcijo `done()` za zaključek; ponovni klici `done()` so varni
- `barRun(fn, delay_ms = 200, host = null)`: ovije asinhrono nalogo, samodejno zažene in ustavi vrstico napredka ter vrne rezultat naloge
- `barDone(host)`: prisilno konča in odstrani vrstico napredka s navedenega gostitelja
- `delay_ms`: število milisekund za zakasnjeno prikazovanje; `0` pomeni takojšnje prikazovanje
- `host`: vozlišče vsebnika za pritrditev, privzeto `document.body`
- Privzeti izvoz je enak `barStart`
