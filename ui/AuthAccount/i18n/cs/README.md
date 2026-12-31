# Plugin pro správu více účtů

Samostatný plugin pro seznam účtů a přepínání určený pro [Auth](../Auth/); pokud není zaregistrován, nenačítá [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) ani [Scroll](../Scroll/).

## Použití

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Volitelný parametr `renderAvatar(dom, avatar)` umožňuje přizpůsobit vykreslení avataru; pokud je vynechaný, výchozí je [Avatar](../Avatar/).
- Akci pro opětovné přihlášení odhlášených účtů v seznamu dynamicky určují aktuálně zaregistrované kanály a pluginy třetích stran.
- Pokud není tento plugin zaregistrován, `Auth` přejde přímo na přihlašovací formulář bez zobrazení seznamu účtů a tlačítka pro návrat do seznamu.
