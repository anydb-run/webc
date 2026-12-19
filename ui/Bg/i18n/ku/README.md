# Paşxaneya Canvasê ya Hevrîşimî ya Nerm û Ronahî

Paşxaneyeke hevrîşimî ya nerm û spî-xwêçî ya li seranserê malperê yekgirtî, bi sazkirina bingehîn a rêzkirinê pêşkêş dike; bi `.Bg` dikare ji bo konteynerên canvasê yên serbixwe were bikaranîn.

## Xalên girêdanê

Di cihê destpêka sepanê de tenê carekê `import './ui/Bg/_.js'` împor bikin da ku paşxaneya tevahiya rûpelê û rêzikên tîpê bên sepandin. Ji bo konteynerên herêmî pola `Bg` bi kar bînin. Ne fonksiyonek paşveçûna montajê heye, ne jî bisekirtina rakirinê.

## Mînaka Bikaranînê

```js
const canvas = $div('Bg')
```

## Şîroveya Şêwazê

- Di nav `@layer base` de ji bo `html, :host` bi awayekî yekgirtî fonta global a bê-serif a guherbar `t`, skola nerm û rasterastkirina fontan saz bike, da ku pêşengiya herêmî ya pêkhateyan neqere
- Bi awayekî xweber ji bo `html, body` paşxaneya sabît a viewportê `svg/bg.svg` û renga sereke ya mîrê `var(--c-ink, #111)` saz bike
- Ji bo `code, kbd, samp, pre` û polê amûrî ya `.Mono` (tevî `.Mono > input` / `.Mono > textarea`) bi awayekî yekgirtî fonta bi firehiya wekhev `c` saz bike, û ji bo kontrolên formê `font-family: inherit` çalak bike
- Klaseya şêwazê `.Bg` dikare rasterast ji bo tijêkirina paşxaneya beşên herêmî were bikaranîn
