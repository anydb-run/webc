# Prozirna lebdeća navigacijska traka pričvršćena na vrh

Prozirna navigacijska traka bez obruba s utorima s obje strane; podržava automatsko skupljanje pri pomicanju prema dolje i ponovno pojavljivanje pri pomicanju prema gore u spremniku za pomicanje.

## Primjer upotrebe

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parametri i povratne vrijednosti

- `dom`: čvor domaćin za montažu
- `scroll_view`: neobavezni spremnik za praćenje pomicanja; kada se proslijedi, omogućuje skupljanje pri pomicanju prema dolje i prikazivanje pri pomicanju prema gore
- Vraća `[left, right, unmount]`: spremnike lijevog i desnog utora te funkciju čišćenja pri demontaži
