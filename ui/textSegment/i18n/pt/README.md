# Segmentar texto por palavra e por grafema

A composição tipográfica e a animação caractere a caractere compartilham as mesmas regras de segmentação, preservando espaços, pontuação e posição do texto original. Palavras de escrita contínua são adequadas para exibição por palavra; fonemas combinados e emojis são adequados para exibição por grafema.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Ambas as funções recebem o texto original e um rótulo de idioma opcional, retornando um resultado de segmentação iterável. O `segment` de cada unidade é um fragmento do texto original; `index` é a posição inicial. `index + segment.length` fornece a posição final, que pode ser passada diretamente ao `Range` de um nó de texto. Na segmentação por palavra, também é possível ler `isWordLike` para verificar se se trata de uma palavra.

Uma string vazia produz zero segmentos. Quando o rótulo de idioma está vazio ou é inválido, usa-se o idioma padrão do ambiente de execução. Se o ambiente não tiver `Intl.Segmenter`, retorna `undefined`, cabendo ao chamador definir o comportamento de reserva. Por exemplo, o ajuste de tamanho de fonte quebra linhas por ponto de código, e a animação palavra a palavra segmenta por espaços, a fim de não separar palavras de escrita contínua.

Cada granularidade reutiliza apenas o segmentador da linguagem mais recentemente utilizada. Alterar a linguagem não modifica os resultados já retornados. O componente não retém o texto original; não há limpeza necessária.
