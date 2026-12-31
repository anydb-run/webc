# Biribilkiko atzerako kontaketa

Arku beltza denborarekin laburtzen da, eta zentroan gainerako segundoak erakusten dira. Boton baten testuaren ondoan jar daiteke, edo bereizita erabil daiteke.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` funtzioak abiarazteko funtzioa eta desinstalatzeko funtzioa itzultzen ditu. Abiaraztean berehala deitzen da; ondoren, segundoz segundu eguneratzen da, eta amaitzean `0` balioarekin deitzen da eta biribilkua ezkutatzen da.
- `init(seconds, end?)` funtzioak segundo guztiak eta, aukeran, amaierako uneko markatzailea (milisegundotan) hartzen ditu. Amaierako markatzailea utzita badago, kontaketa une honetatik hasten da. Dagoeneko abiarazitako kontaketa berreskuratzeko, eman aurreko segundo kopurua eta amaierako markatzailea; arkuak uneko aurrerapena mantenduko du.
- `init` berriro deiteak aurreko kontaketa ordezten du. `init(0)` deitek berehala amaitzen du kontaketa, eta `unmount()` funtzioak denboragailua garbitzen du eta biribilkua kentzen du.
