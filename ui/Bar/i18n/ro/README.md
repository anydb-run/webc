# Bară de progres de reîmprospătare din partea de sus, cu apariție întârziată (acceptă idempotență de tip singleton și numărare concurentă)

Afișează în partea de sus a zonei vizuale o bară de progres de încărcare cu apariție întârziată; întârzierea implicită este de 200 de milisecunde pentru a evita clipirea cauzată de cererile rapide, iar apelurile concurente multiple sunt fuzionate automat într-o singură bară de progres.

## Exemplu de utilizare

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parametri și exporturi

- `barStart(delay_ms = 200, host = null)`: pornește o numărătoare de încărcare și returnează funcția idempotentă de finalizare `done()`; apelurile repetate ale lui `done()` sunt sigure
- `barRun(fn, delay_ms = 200, host = null)`: învelește o sarcină asincronă, pornind și oprind automat bara de progres și returnând rezultatul sarcinii
- `barDone(host)`: finalizează forțat și elimină bara de progres de pe gazda specificată
- `delay_ms`: durata de întârziere în milisecunde pentru afișare; `0` înseamnă afișare imediată
- `host`: nodul container de atașare; implicit `document.body`
- Exportul implicit este identic cu `barStart`
