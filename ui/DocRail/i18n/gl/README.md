# Barra lateral fixa que axusta posición e altura segundo a navegación superior

Engade `.DocRail` á barra lateral para colocala xunto ao contido principal. Ao desprazar a páxina, a barra lateral queda fixa por debaixo da navegación e, se o contido é demasiado longo, pode desprazarse de forma independente.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- Para a navegación de documentos, o índice de artigos e a liña temporal de blogs, utilice a lista con desprazamento [Scroll](https://webc.site/zh/ui/Scroll); o título e a barra de filtrado permanecen na parte superior. Cando a lista supere a altura dispoñible, desprácese ou mova o punteiro á zona do deslizador para ver a barra de desprazamento. Ao cambiar de artigo, o elemento actual desprázase ata quedar visible.
- `--nav-top` controla a posición de fixación; por defecto, reserva 82 px.
- `--rail-gap` controla o baleiro inferior; por defecto, reserva 20 px. A altura máxima resta estas dúas distancias de `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) e [Timeline](https://webc.site/zh/ui/Timeline) xa inclúen o estilo da barra lateral. Os deseños de varias columnas podense combinar con [DocGrid](https://webc.site/zh/ui/DocGrid).
