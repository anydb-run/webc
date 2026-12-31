# Leitura e gravação de pares chave-valor com persistência local

Encapsulamento seguro da leitura e gravação de strings no `localStorage` do navegador, compatível com SSR ou ambientes sem permissão de armazenamento.

## Pontos-chave de integração

Transmita uma chave de armazenamento não nula e uma string de valor. `storeRead(key)` retorna uma string vazia quando não há registros ou quando o armazenamento não está disponível. Ao salvar dados estruturados, o chamador deve escolher o método de codificação. Componentes diferentes devem usar chaves independentes para evitar a sobrescrita das preferências uns dos outros.

## Exemplo de uso

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Interfaces exportadas

- `storeRead(key)`: lê um valor de string a partir de uma chave; em ambientes sem armazenamento ou quando o valor é nulo, retorna uma string vazia
- `storeWrite(key, val)`: grava um valor de string em uma chave; se `key` estiver vazia ou o ambiente não for compatível, a operação é ignorada silenciosamente
