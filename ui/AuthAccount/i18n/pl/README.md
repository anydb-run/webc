# Wtyczka zarządzania wieloma kontami

Niezależna wtyczka listy i przełączania kont dla [Auth](../Auth/). W przypadku braku rejestracji nie ładuje [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) ani [Scroll](../Scroll/).

## Użycie

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Opcjonalny parametr `renderAvatar(dom, avatar)` pozwala na niestandardowe renderowanie awatarów; w przypadku pominięcia domyślnie stosowany jest [Avatar](../Avatar/).
- Akcja ponownego logowania dla wylogowanych kont na liście jest dynamicznie określana przez aktualnie zarejestrowane kanały oraz wtyczki firm trzecich.
- Gdy ta wtyczka nie jest zarejestrowana, `Auth` przechodzi bezpośrednio do formularza logowania, nie wyświetlając listy kont ani przycisku powrotu do listy.
