# Conta atrás circular

O arco negro acúrta co paso do tempo, e no centro móstranse os segundos restantes. Pódese colocar xunto ao texto dun botón ou usalo de forma independente.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` devolve a función de inicio e a función de desmontaxe. Ao iniciar, execútase a retrochamada inmediatamente; despois, actualízase unha vez por segundo. Ao rematar, execútase a retrochamada con `0` e ocúltaa o anel.
- `init(seconds, end?)` recibe o total de segundos e unha marca de tempo de finalización opcional (en milisegundos). Se se omite a marca de tempo, a conta atrás comeza desde agora. Para reanudar unha conta atrás existente, pásanse o total orixinal de segundos e a marca de tempo de finalización; o arco conserva o progreso actual.
- Volver chamar a `init` substitúe a conta anterior. `init(0)` remata de inmediato; `unmount()` elimina o temporizador e remove o anel.
