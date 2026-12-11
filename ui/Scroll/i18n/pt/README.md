# Contêiner leve para sobreposição de barras de rolagem virtuais

Oculta as barras de rolagem nativas e desenha controles deslizantes flutuantes e arrastáveis nos eixos horizontal e vertical.

## Exemplo de uso

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parâmetros e valores de retorno

- `dom`: Nó hospedeiro com altura ou largura fixa no nível externo
- `axis`: Direção da rolagem, `'v'` (vertical) ou `'h'` (horizontal)
- cls: classe de estilo adicional
- Retorna `[inner, sync, unmount]`: contêiner de conteúdo, função de recálculo de dimensões e função de destruição
