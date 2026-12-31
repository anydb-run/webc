# Plugin de login com autorização de terceiros

Plugin independente para login com contas de terceiros voltado para o [Auth](../Auth/), que injeta callbacks de autorização e uma lista de plataformas conforme necessário, além de carregar dinamicamente o [DropBar](../DropBar/) ao abrir o formulário de login.

## Uso

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Os parâmetros são passados por posição: `(authorize, provider_li)`.
- Cada item deve seguir o formato `[Nome exibido, classe CSS, ID numérico da plataforma]`. O ID não pode ser um número entre `1` e `8`.
- O `provider_li.js` inclui nove plataformas comuns e seus estilos de ícone correspondentes; ao personalizar as plataformas, é possível não importar este arquivo.
