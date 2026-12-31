# Plugin para sa pamamahala ng maraming account

Isang hiwalay na plugin para sa listahan at pagpapalit ng account na nakatuon sa [Auth](../Auth/). Kapag hindi nakarehistro, hindi iilo-load ang [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/), at [Scroll](../Scroll/).

## Paggamit

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Opsyonal na parameter na `renderAvatar(dom, avatar)` para i-customize ang pag-render ng avatar; kung hindi isasama, default na gagamitin ang [Avatar](../Avatar/).
- Ang aksyon para muling mag-log in sa mga account na na-logout na sa listahan ay dinamikong tinutukoy ng kasalukuyang nakarehistrong channel at mga third-party na plugin.
- Kapag hindi nakarehistro ang plugin na ito, direktang pupunta ang `Auth` sa login form at hindi ipapakita ang listahan ng account o ang button para bumalik sa listahan.
