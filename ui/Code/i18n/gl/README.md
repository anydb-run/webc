# Contedor de presentación de código en tons claros e copia cun só clic

Blocos de código e caixas de comandos dunha soa liña, con aspecto de vidro e delicado degradado claro, e botón de copia integrado co icono `Copy`.

## Exemplos de uso

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parámetros e valores de retorno

- `dom`: nodo anfitrión no que se monta
- `text`：Cadea de código inicial, que posteriormente se actualiza no seu lugar mediante `setText(text)`
- `lang`: identificador de idioma opcional
- `inline`: se se activa o modo compacto de comandos dunha soa liña, valor por defecto `false`
- Devolve `[setText, unmount]`: función para actualizar o contido e función de limpeza para desmontar
