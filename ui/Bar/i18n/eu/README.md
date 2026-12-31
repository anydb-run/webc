# Atzeratuta agertzen den goiko freskatzeko aurrerapen-barra (singleton-identempotentzia eta kontaketa konkurrentea onartzen du)

Leihatilaren goialdean atzeratuta agertzen den kargatzeko aurrerapen-barra erakusten du; lehenespena 200 milisegundoko atzerapena da eskaera azkarren distira saihesteko, eta behin eta berriz egindako deialdi konkurrenteak automatikoki barra berean bateratzen dira.

## Konexio-puntu nagusiak

Zeregin asinkrono bakarra zuzenean eman dakioke `barRun(fn)` funtzioari; exekuzioa amaitzean edo akats bat jaurtita, kronometroa geldituko da. Eskuz konektatzean, `barStart()` deialdi bakoitzean bere `done` adierazlea gordu behar da. Adibidez, `() => barStart()` funtzioa [bideratu](https://webc.site/zh/ui/router) moduluaren `setOnStart` propietateari ematen bada, bideratuak deialdia egingo du nabigazio-aldi hori amaitzean.

## Erabilera-adibidea

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parametroak eta esportazioak

- `barStart(delay_ms = 200, host = null)` :kargatzeko kontaketa bat abiarazten du eta `done()` amaiera-funtzio identempotentea itzultzen du; errepikak `done()` deitzea segurua da
- `barRun(fn, delay_ms = 200, host = null)` :asinkronoaren zeregin bat ontzen du, aurrerapen-barra automatikoki abiarazten eta geldiarazten du, eta zereginaren emaitza itzultzen du
- `barDone(host)` :adierazitako ostalariaren aurrerapen-barra behartuz amaitu eta garbitu
- `delay_ms` :agertzeko atzerapenaren milisegundak; `0` balioak berehala agertzea adierazten du
- `host` :muntatzeko kontainer-nodoa; lehenespena `document.body` da
- Lehenespeneko esportazioa `barStart`-ren berdina da
