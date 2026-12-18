# Gornja traka napretka osvježavanja s odgođenim prikazom (podržava idempotentnost singletona i konkurentno brojanje)

Prikazuje traku napretka učitavanja na vrhu posmatrane površine s odgođenim prikazom; zadano kašnjenje iznosi 200 milisekundi kako bi se izbjeglo treperenje pri brzim zahtjevima, a višestruki konkurentni pozivi automatski se spajaju u jednu traku napretka.

## Primjer upotrebe

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parametri i izvozi

- `barStart(delay_ms = 200, host = null)`: pokreće jedno brojanje učitavanja i vraća idempotentnu funkciju `done()` za završetak; ponovljeni pozivi funkcije `done()` sigurni su
- `barRun(fn, delay_ms = 200, host = null)`: obuhvaća asinkroni zadatak, automatski pokreće i zaustavlja traku napretka te vraća rezultat zadatka
- `barDone(host)`: prisilno završava i briše traku napretka na navedenom nositelju
- `delay_ms`: vrijeme kašnjenja u milisekundama prije prikazivanja; `0` znači trenutačno prikazivanje
- `host`: čvor kontejnera za pričvršćivanje; zadano je `document.body`
- Zadani izvoz jednak je funkciji `barStart`
