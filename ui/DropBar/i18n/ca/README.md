# Barra de botons amb icones adaptatives

Executa `webc add DropBar`. La barra de botons mostra una fila d'icones circulars en ordre. Quan no hi ha prou espai, l'última posició mostra un botó triangular; en fer-hi clic, s'expandeix [DropGrid](https://webc.site/zh/ui/DropGrid). Quan el contenidor s'eixampla, més botons tornen a la fila.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Més opcions d'inici de sessió', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` rep un contenidor, una llista de `[callback, nom de classe de la icona]` i una classe opcional per a l'estil de la barra de botons. L'estil de la icona, com ara `.Google > .Ico`, s'aplica tant a la fila com al panell de desplegament.
- `init(title, label_li, aria_li?)` estableix el nom per a lectors de pantalla del botó d'expansió, el text del panell i, opcionalment, el text per a lectors de pantalla dels botons de la fila. Si s'omet el tercer paràmetre, es reutilitza el text del panell.
- `unmount()` deixa de supervisar la mida, tanca el panell emergent i elimina els botons.
