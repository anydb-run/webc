---
publish: false
---

# Ufo di cristallo e intercettore a traiettoria d'arco

Gioco indie: mostra cinque Ufo. Trascina l'aereo per mirare, tieni premuto per sparare. Ogni colpo a segno sottrae una cella di energia; gli Ufo schivano lateralmente.

```js
const game = Captcha3d(stage, field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- `field` è un dato di 5761 byte generato dal lato che crea i livelli, contenente la fase iniziale del moto e la luminosità dei pattern memorizzata in modo intercalato. Il componente non accede alla risposta corretta, alla legenda né alla rete.
- `onBreak(commands, input, x, y)` riceve il registro delle operazioni, il tipo di input e la posizione dell'impatto. Il sistema di coordinate è 1000 × 1200. Il timeout attiva `onExpire()`. Tra i due esiti ne viene attivato solo uno.
- `setActive(false)` rilascia i tasti e arresta il rendering; il tempo continua a scorrere. Per lo smontaggio si usa `drop()`.
- WebGPU gestisce nebulose, riflessi cristallini e gusci degli Ufo. In caso di riduzione degli effetti dinamici, perdita del dispositivo o assenza di WebGPU, si mantengono Ufo piani, pattern e le stesse operazioni.
- I testi sono forniti dal dizionario del componente. Slider e descrizione condividono il punto medio orizzontale; al cambio di lingua, testo, nomi di accessibilità e numeri del countdown vengono aggiornati in loco.
