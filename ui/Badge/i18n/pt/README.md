# Estilos para emblemas de contagem e pílulas de status

Badge de pílula em vidro com estilo puro (`.Badge`), que compartilha a superfície de vidro (`--bg-ctl`), a borda de fio e a sombra suave com `.BtnC`/`.BtnP`; tipografia numérica monoespaçada por padrão, com variantes semânticas embutidas de padrão, principal, sucesso e alerta。

## Exemplos de uso

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Descrição das classes de estilo

- `.Badge`: pílula de contagem em vidro básica (altura de `20px`), com numeração monoespaçada `tabular-nums` ativada
- `.Badge.Main`: rótulo de texto com contorno na cor principal
- `.Badge.Ok`: rótulo de texto com contorno verde
- `.Badge.Err`: rótulo de texto com contorno vermelho
