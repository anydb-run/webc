# Componte de botón de copia cun só clic (con indicador de estado de éxito e reinicio automático)

Contro de copia multiplataforma que funciona en Web e Lynx mediante o mesmo conxunto de primitivas funcionais.

## Exemplo de uso

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Descrición dos parámetros

- `dom`: nodo obxectivo de montaxe
- `textGet`: función para ler o texto a copiar ao facer clic en copiar `() => string`
- Valor de retorno: `unmount()` función de limpeza, destrúe os eventos e as subscricións de idioma
