# Componente de botão de cópia com um clique (com indicação de sucesso e redefinição automática)

Controle de cópia multiplataforma, executado sob a mesma suíte de primitivas funcionais tanto na Web quanto no Lynx.

## Exemplo de uso

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Descrição dos parâmetros

- `dom`: nó de destino para montagem
- `textGet`: função `() => string` para ler o texto a ser copiado ao clicar
- Retorno: função de limpeza `unmount()`, que destrói os eventos e a assinatura de idioma
