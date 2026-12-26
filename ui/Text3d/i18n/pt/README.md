# Texto 3D multilíngue

O contorno da tradução e da etiqueta do glifo é traçado em sincronia: primeiro aplica-se hachura diagonal ao rascunho-base, em seguida eleva-se o espaçador de menor altura e a estrutura oca mais elevada da camada superior, e injeta-se cor sólida de baixo para cima. No fecho, o rascunho-base desvanece; a hachura surge apenas no interior dos traços do rascunho-base, e a cavidade do glifo permanece transparente. O navegador é responsável pela tipografia, pelas ligaturas e pela quebra de linha; em texto de várias linhas, a altura da elevação é limitada pela borda superior efetiva do glifo.

Basta colocar um `.Brief` contendo apenas texto ao lado do [wordmark 3D](../../../Word3d/i18n/zh/README.md). Quando usado isoladamente, o host fornece o dispositivo, os [parâmetros do wordmark](../../../wgpu/draft/letter.js) e o loop de frames.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Antes da inicialização, escreva em `pose` as três cores do degradê da face e a cor da parede lateral. A cada quadro, atualize os parâmetros e chame `draw(progress, force)`; o progresso de escrita varia de 0 a 1. Alterações em tamanho, fonte ou tradução acionam o host para reorganizar a composição.
- Após o envio do canvas, ele assume o nó de texto original, sem necessidade de sobrepor uma segunda camada de texto. Quando o host fica invisível ou os efeitos dinâmicos são reduzidos, chame `hide()`; ao descarregar, chame `dispose()`. Textos vazios, conteúdo de múltiplos nós e ambientes em que não é possível criar um canvas mantêm a composição original.
- Os [traços do chinês](../../js/han.js) controlam apenas a ordem de aparecimento. Cada par de dígitos hexadecimais representa as coordenadas x e y em sequência; o espaço indica a elevação da pena. Caracteres não configurados se expandem ao longo do glifo na ordem de leitura; ligaturas e marcas de composição mantêm a composição da linha inteira.
