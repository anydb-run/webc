# Barra de navegação fixa no topo, transparente e flutuante

Barra de navegação transparente e sem bordas com slots em ambos os lados, que se recolhe automaticamente ao rolar o contêiner para baixo e aparece ao rolar para cima.

## Exemplo de uso

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parâmetros e valores de retorno

- `dom`: nó hospedeiro para montagem
- `scroll_view`: contêiner opcional para monitoramento de rolagem; quando fornecido, ativa o recolhimento ao rolar para baixo e a exibição ao rolar para cima
- Retorna `[left, right, unmount]`: contêineres dos slots esquerdo e direito e função de limpeza para desmontagem
