# Menú d'icones amb distribució automàtica

Executeu `webc add DropGrid`. El botó circular amb triangle desplega el tauler d'icones, ideal per a barres d'eines i finestres emergents d'inici de sessió. El tauler determina el nombre de files i columnes segons l'amplada del contenidor, l'espai disponible a la finestra i l'etiqueta més llarga; l'última fila queda centrada. Si no hi ha prou alçada, es pot desplaçar verticalment.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Més accions', ['Copiar', 'Compartir'])
```

- `DropGrid(dom, item_li, cls?)` distribueix les icones segons l'amplada de `dom`. `cls` defineix l'estil del botó activador i, per defecte, és `BtnC`.
- Cada element és `[callback, nom_de_la_classe_de_l'icona]`, i les icones es configuren mitjançant `.CopyIcon > .Ico`. `init(title, label_li)` actualitza simultàniament el nom per a lectors de pantalla del botó i el text de les opcions; els taulers ja desplegats es tornen a mesurar.
- Les tecles de direcció permeten moure's entre files o lateralment; Enter executa l'acció i Esc tanca el tauler i torna el focus al botó. El component reutilitza la lògica de posicionament i tancament de [DropMenu](https://webc.site/zh/ui/DropMenu). Abans d'eliminar-lo, crigueu `unmount()`.
- Si voleu mostrar directament alguns botons a l'exterior, utilitzeu [DropBar](https://webc.site/zh/ui/DropBar).
