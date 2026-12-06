# Materiales base y tokens de diseño para vidrio líquido

Proporciona tokens de variables de diseño CSS unificados para todo el sitio en `:root` y la clase `.Lg` para superficies semitransparentes de vidrio líquido, permitiendo que el anfitrión sobrescriba las variables para personalizar el tema.

## Ejemplos de uso

```js
const panel = $div('Lg')
```

## Variables y estilos integrados

- Tokens de color: `--c-ink`, `--c-title`, `--c-txt`, `--c-sub`, `--c-muted`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`, `--c-line-h`
- Degradado de superficie: `--bg-glass`, `--bg-card`, `--bg-card-h`, `--bg-pop`, `--bg-code`, `--bg-main`, `--bg-err`
- Sombras y fuentes: `--sh-in`, `--sh-card`, `--sh-pop`, `--font-mono`
- Clase de estilo `.Lg`: fondo de cristal esmerilado semitransparente, borde fino y resalte superior interior
