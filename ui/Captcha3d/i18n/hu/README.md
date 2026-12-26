---
publish: false
---

# Kristály UFO-k és ívpályás harci repülők

Az önálló játék öt UFO-t mutat be. A harci repülő célzásához húzd, a lőéshez tartsd lenyomva. Minden találat egy energiaegységet von le, az UFO-k oldalirányban kikerülnek.

```js
const game = Captcha3d(stage, field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- A `field` a feladatgenerátor által létrehozott 5761 bájtos adat, amely a mozgás kezdeti fázisát és az átfésült mintafényerősséget tartalmazza. A komponens nem fér hozzá a helyes válaszhoz, a jelmagyarázathoz vagy a hálózathoz.
- Az `onBreak(commands, input, x, y)` a parancsnaplót, a bemenettípust és a sebzési pozíciót kapja meg. A koordinátarendszer 1000 × 1200. Időtúllépés esetén az `onExpire()` indul be. A két kimenetből csak az egyik válthat ki.
- A `setActive(false)` felszabadítja a billentyűket és leállítja a renderelést; az idő tovább folyik. A komponens eltávolításához a `drop()` hívandó.
- A WebGPU a csillagködöket, a kristályvisszaveredéseket és az UFO-burkolatokat kezeli. Dinamikus effektek csökkentése, eszközvesztés vagy WebGPU hiány esetén a lapos UFO-k, a minták és a meglévő műveletek megmaradnak.
- A szövegeket a komponens szójegyzéke biztosítja. A csúszka és a leírás közös vízszintes középpontot használ; nyelvváltás esetén a szöveget, a hozzáférhetőségi neveket és a visszeszámláló számait helyben frissíteni kell.
