---
publish: false
---

# Dîska Krîstal û Bargeya Şerê ya Qusîmê

Lîstoka serbixwe pênc dîska uçan nîşan dide. Bargeya şerê bikişîne da ku nîşanê xwe diyar bikî, paşê bigire û teqînê. Di her lêkçûnê de yek pênaseya enerjî tê derxistin û dîska uçan alîkî dijî.

```js
const game = Captcha3d(stage, field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- `field` daneyên 5761 bayt in ku ji aliyê pirs-çêker ve tên çêkirin, faza destpêkê ya tevgerê û rastiya nexşeyan a bi awayê veqetandî tomarkirî dihewînin. Modûl bi bersiva rast, nexşe an torê re têkilî nake.
- `onBreak(commands, input, x, y)` tomarê kiryarîyê, cûreya danînê û cihê şikandinê digire. Sîstema koordînatan 1000 × 1200 e. Dema dem derbas dibe `onExpire()` dixe dest. Tenê yek ji du encaman pêk tê.
- `setActive(false)` tîpkan berdide û xêzkirinê rawestînin, dem berdewam dike. Ji bo derxistinê `drop()` tê bikaranîn.
- WebGPU ji stêrkexane, refleksa krîstal û gehê dîska uçan berpirs e. Dema bandorên dînamîk tên kêmkirin, amûr tê windahîkirin an WebGPU tune be, dîska uçan a rûvî, nexşe û kiryarîyên wekhev tên parastin.
- Nivîs ji ferhengê modûlê tê peyda kirin. Şûmend û ravekirin navenda asîmîtrîkê bi hev parve dikin. Dema ziman diguherîne, nivîs, navên erişîbarbûnê û hejmarên demjimêra paşve di cihê xwe de nûvî têne kirin.
