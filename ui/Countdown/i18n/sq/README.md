# Numërues rrethor zbritës

Harku i zi shkurtohet me kalimin e kohës, ndërsa në qendër shfaqet numri i sekondave të mbetura. Mund të vendoset pranë tekstit të një butoni ose të përdoret veçmas.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` kthen funksionin e nisjes dhe atë të çinstalimit. Te fillimi thërrlet menjëherë `onTick`, pastaj e përditëson një herë në sekondë; te fundi thërrret `0` dhe fshihet harku.
- `init(seconds, end?)` merr numrin total të sekondave dhe opsionalisht vulën kohore të fundit (në milisekonda). Nëse koha përfundim lëhet bosh, numërimi fillon nga koha aktuale. Për të rikthyer një numërim ekzistues, përcaktoni numrin total origjinal të sekondave dhe vulën kohore të fundit, ndërsa harku ruaj përparimin aktual.
- Thirrja e përsëritur e `init` e zëvendëson numërimin e mëparshëm. `init(0)` përfundon menjëherë, `unmount()` pastron timerin dhe heq harkun.
