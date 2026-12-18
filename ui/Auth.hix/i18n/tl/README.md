# Awtomatikong pagbubukas ng login box kapag kailangan ng RPC na mag-log in

Patakbuhin ang `webc add Auth.hix` para i-install ang [Auth](https://webc.site/zh/ui/Auth) at ang RPC adapter. Kapag ang buong site ay tumawag na sa [api init(url)](https://webc.site/zh/ui/api), kailangan lang i-initialize ang account management at piliin ang paraan ng pag-log in; hindi na kailangang ulitin ang pag-bind sa popup.

## Hiwalay na pag-integrate

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Mga return value ng account interface

Direktang ginagamit ng adapter ang [account interface ng Auth](https://webc.site/zh/ui/Auth). Kapag nag-integrate ng na-generate na RPC, narito ang mga resulta pagkatapos magtagumpay ang bawat function.

- `accountLi()` ay nagre-return ng array na binubuo ng `[uid, name, state, method, account?, avatar?]`; kung walang laman ang listahan, `[]` ang ibabalik. Para sa third-party account, ang `method` ay ang platform ID, at isasalin ng frontend ang pangalan ng platform. Ang opsyonal na `avatar` ay ang address ng avatar.
- `loginEmail(email, password)` at `switchAccount(uid)` ay nagre-return ng `[uid, name]`. Ginagamit din ang format na ito para sa pag-log in gamit ang mobile password, SMS, at third-party.
- `signout(uid)`, `signoutAll()`, at `forget(uid)` ay nagre-return ng `ACCEPTED`（1）. Kung tinanggihan ang operasyon, `REJECTED`（0） ang ibabalik; kung hindi pa nakarehistro ang account sa oras ng pag-log in, `NOT_REGISTERED`（-1） ang ibabalik. Kung may exception sa request, direktang ito'y i-throw.

## Login popup at orihinal na request

- `authHix()` ay nagba-bind ng `authDialog` sa RPC. Kapag gumagamit ng custom na popup, tawagin ang `init(dialog)`; parehong paraan ay nagre-return ng deregistration function.
- `dialog()` ay nagre-return ng `[result, close]`. Kapag matagumpay ang pag-log in, makukuha sa `await result` ang `[uid, name]`; kapag isinara, `false` ang makukuha. Ang `close()` ay nagsasara lang ng interface; ipagpapatuloy pa rin ang pag-execute ng naisumite nang login.
- Kapag natanggap ang `NeedSignin`, iisang popup ang pagbabahaginan ng concurrent na request. Bawat request ay mabibigo pa rin ayon sa orihinal na estado; pagkatapos magtagumpay ang pag-log in, ang business logic ang magpapasya kung uulitin ang request. Hindi magpapakita ng popup kung hindi pa nai-initialize ang account management.
- Kapag nagpalit ng site, tawagin ang `offDialog()` para isara ang popup at alisin ang binding; pagkatapos, tawagin ang `offEmail()`, `offAccounts()`, at `offRpc()` para i-release ang iba pang configuration.
