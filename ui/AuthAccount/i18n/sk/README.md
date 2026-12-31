# Doplnok na správu viacerých účtov

Samostatný doplnok pre [Auth](../Auth/), ktorý zobrazuje zoznam účtov a umožňuje ich prepínanie. Ak nie je žiadny účet zaregistrovaný, nenačítava [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) ani [Scroll](../Scroll/).

## Použitie

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Voliteľný parameter `renderAvatar(dom, avatar)` slúži na prispôsobenie vykreslenia avatara; ak sa vynechá, predvolene sa použije [Avatar](../Avatar/).
- Akcia opätovného prihlásenia do odhlásených účtov v zozname sa dynamicky určuje podľa aktuálne zaregistrovaného kanála a doplnkov tretích strán.
- Ak tento doplnok nie je zaregistrovaný, `Auth` prejde priamo na prihlasovací formulár a nezobrazí zoznam účtov ani tlačidlo návratu do zoznamu.
