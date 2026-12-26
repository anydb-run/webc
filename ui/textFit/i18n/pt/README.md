# Adaptação do Tamanho da Fonte do Texto

Utiliza medição em canvas fora da tela e quebra de linhas por programação dinâmica para calcular automaticamente o tamanho de fonte mais equilibrado e ajustado à largura do contêiner, sem nenhum reflow do DOM.

## Pontos de Integração

Exportação padrão `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Retorna `[sync, stop]`. Ao passar `prop`, grava na variável CSS especificada (por exemplo `'--hero-size'`); quando omitido, grava diretamente em `fontSize`.

O componente é calculado imediatamente uma vez na montagem e reutiliza o `watchLayout` de `dom/resize.js` para monitorar simultaneamente o `ResizeObserver`, o `document.fonts.ready` e o `loadingdone`; após a troca de texto ou idioma, `sync()` é chamado para atualizar. Se o conteúdo estiver vazio ou a largura do contêiner for `0`, a atualização é ignorada. A chamada de `stop()` desconecta os ouvintes e remove os estilos inline ou variáveis já aplicados.

A entrada de algoritmo puro `ui/textFit/fit.js` não depende do DOM e pode ser importada isoladamente para reutilização em testes ou no pipeline de build.

## Exemplo de Uso

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Disparo manual após mudança no texto
sync()
// Limpeza no desmonte
stop()
```

## Parâmetros e Valores de Retorno

- `el`: elemento de texto que precisa de adaptação do tamanho de fonte
- `min_size = 16`: tamanho mínimo da fonte (px)
- `max_size = 26`: tamanho máximo da fonte (px)
- `prop = ''`: nome da variável CSS de destino; se vazio, grava em `el.style.fontSize`
- `max_lines = 4`: número máximo de linhas permitido
- Retorna `[sync, stop]`: função de recálculo manual e função de limpeza idempotente
