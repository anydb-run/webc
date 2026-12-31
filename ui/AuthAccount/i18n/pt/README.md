# Plugin de Gestão de Multi-Contas

Plugin independente de lista e alternância de contas para [Auth](../Auth/); quando não registrado, não carrega [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) nem [Scroll](../Scroll/).

## Uso

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- O parâmetro opcional `renderAvatar(dom, avatar)` personaliza a renderização do avatar; quando omitido, usa [Avatar](../Avatar/) por padrão.
- A ação de relogin de contas desconectadas na lista é determinada dinamicamente pelos canais atualmente registrados e por plugins de terceiros.
- Quando este plugin não está registrado, o `Auth` vai diretamente para o formulário de login, sem exibir a lista de contas nem o botão de retorno à lista.
