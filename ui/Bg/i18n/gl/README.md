# Fondo de lona de seda con luz suave e sen costuras

Ofrece un fondo de luz suave de seda en ton gris-blanco claro uniforme en todo o sitio e un reinicio básico da maquetación; pode reutilizarse mediante `.Bg` en contedores de lona independentes.

## Puntos clave de integración

Na entrada da aplicación, importa unha vez `import './ui/Bg/_.js'` para aplicar o fondo e as regras de tipo de letra a toda a páxina. Para contedores locais, usa a clase `Bg`. Non hai callbacks de montaxe nin manexadores de desmontaxe.

## Exemplo de uso

```js
const canvas = $div('Bg')
```

## Descrición dos estilos

- En `@layer base`, defínese de forma uniforme a fonte variable sans serif global `t` para `html, :host`, o desprazamento suave e o axuste fino da fonte, evitando sobrescribir a prioridade local dos compoñentes
- Establécese automaticamente o fondo fixo de viewport `svg/bg.svg` e a tinta principal `var(--c-ink, #111)` para `html, body`
- Configúrase de forma uniforme a fonte monoespaciada `c` para `code, kbd, samp, pre` e a clase utilitaria `.Mono` (incluídos `.Mono > input` / `.Mono > textarea`), e actívase `font-family: inherit` nos controis de formulario
- A clase de estilo `.Bg` pode empregarse directamente para o reche de fondo de bloques locais
