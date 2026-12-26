# Itaas na refresh progress bar na may delayed na pagpapakita (sumusuporta sa singleton idempotency at concurrent na pagbilang)

Ipakita sa itaas ng viewport ang isang progress bar sa pag-load na may delayed na pagpapakita; ang default na delay ay 200 millisecond upang maiwasan ang pag-flash dulot ng mabilis na mga request. Ang maraming sabay-sabay na tawag ay awtomatikong pagsasamahin sa iisang progress bar.

## Mga Pangunahing Punto sa Pag-integrate

Ang isang asynchronous task ay maaaring direktang ipasa sa `barRun(fn)`. Titigil ang timer kapag natapos na ang execution o may nag-throw na error. Kapag manual ang pag-integrate, kailangang i-save ang sarili mong `done` sa bawat `barStart()`. Halimbawa, ipasa ang `() => barStart()` sa `setOnStart` ng [router](https://webc.site/zh/ui/router), at tatawagin ito ng router kapag natapos na ang kasalukuyang navigation.

## Halimbawa ng paggamit

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Mga parameter at export

- `barStart(delay_ms = 200, host = null)`：simulan ang isang pagbilang sa pag-load at ibalik ang idempotent na `done()` function upang tapusin ito; ligtas na ulitin ang tawag sa `done()`
- `barRun(fn, delay_ms = 200, host = null)`：i-wrap ang isang asynchronous na gawain upang awtomatikong simulan at itigil ang progress bar at ibalik ang resulta ng gawain
- `barDone(host)`：piliting tapusin at alisin ang progress bar sa tinukoy na host
- `delay_ms`：bilang ng millisecond para sa delayed na pagpapakita; ang `0` ay nangangahulugang agad na ipapakita
- `host`：container node kung saan ikakabit; ang default ay `document.body`
- Ang default export ay katulad ng `barStart`
