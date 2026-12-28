# Barra lateral adherente que ajusta su posición y altura según la navegación superior

Añade `.DocRail` a la barra lateral para colocarla junto al contenido principal. Al desplazarse por la página, la barra lateral se mantiene debajo de la navegación; si el contenido es demasiado largo, puede desplazarse de forma independiente.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- `--nav-top` controla la posición de adherencia; por defecto, reserva 82px.
- `--rail-gap` controla el margen inferior; por defecto, reserva 20px. La altura máxima se calcula restando estas dos distancias de `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) y [Timeline](https://webc.site/zh/ui/Timeline) ya incluyen los estilos de la barra lateral. Para diseños de varias columnas, puede combinarse con [DocGrid](https://webc.site/zh/ui/DocGrid).
