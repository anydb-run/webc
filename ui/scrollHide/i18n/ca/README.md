# Amaga en desplaçar cap avall i mostra en desplaçar cap amunt

Escolta la direcció del contenidor de desplaçament i, amb un llindar d'anti-soscavament, activa l'amagament o la mostra de la barra de navegació o de la barra d'eines flotant.

## Punts clau de la integració

Els paràmetres obligatoris són el contenidor de desplaçament i `onChange(hidden, floated)`. `offset` determina la posició on comença l'efecte flotant, `delta` determina quant cal desplaçar perquè canviï l'estat d'aparició. El callback només es dispara quan canvia l'estat; en sortir de la pàgina, es crida la funció de desvinculació retornada.

## Exemple d'ús

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Paràmetres i valors de retorn

- `scroll_view`: element del contenidor on s'escolta el desplaçament
- `onChange(hide)`: callback de canvi d'estat; en desplaçar cap avall s'envia `true`, i en desplaçar cap amunt s'envia `false`
- `offset = 48`: llindar superior de seguretat; si la distància de desplaçament no el supera, l'element es manté sempre visible
- `delta = 6`: llindar de pas per a l'anti-soscavament; filtra petites vibracions per evitar parpelleigs freqüents
- Retorna la funció de neteja `unmount()`, destinada a desvincular l'escolta del desplaçament
