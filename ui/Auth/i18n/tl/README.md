# Pluggable na Pag-login at Account Shell

Ang `Auth` ang naghahalaga sa pag-login, pag-rehistro, password reset dialog, at pagsasagawa ng mga embedded flow; hindi nito kinakabanghang ang anumang partikular na channel, third-party platform, o account list implementation. Ang state management, broadcast, at protocol constants ay matatagpuan sa pure script module na [user](../user/), at ang mga capability ay naka-register sa pamamagitan ng `use(...)` ayon sa pangangailangan:

- [AuthAccount](../AuthAccount/): List ng multiple account, switching, logout, at pag-aaalaw
- [AuthMail](../AuthMail/): Email-password login, pag-rehistro, at password reset
- [AuthSms](../AuthSms/): Phone-password login, SMS verification code login, pag-rehistro, at password reset
- [AuthOauth](../AuthOauth/): Third-party account authorization login

## Pagoload at Pagpapalit

- Kapag binuksan, sabay na binabasa ang account at nilo-load ang interface. Kung mayroon nang account snapshot, direktang pupunta sa kaukulang hakbang.
- Ang tab bar, submenu, at input box ng kasalukuyang hakbang ay sabay-sabay na nilo-load gamit ang iisang [Load](../Load/). Kapag nagpapalit ng paraan ng pag-log in, maaari pa ring gamitin ang naka-load nang tab bar; pagkaalis sa hakbang, babalewalain ang mga resultang huli nang dumating.
- Kapag pinagana ang third-party login, sabay na nilo-load ang authorization button at login form. Kapag handa na ang form, maaari nang mag-input; kung mabigo ang pag-load ng authorization button, maaaring subukang muli nang hiwalay. Kapag third-party login lang ang magagamit, ito ang magpapakita ng loading prompt.
- Ang country code ng telepono, verification code, at nilalaman ng kasunduan ay nilo-load ayon sa pangangailangan. Kapag paulit-ulit na pinapalitan ang naka-load nang paraan ng pag-log in, direktang gagamitin ang nasa cache.

## Batayang Paggamit

```js
import { init, onAuth, use } from './ui/user/_.js'
import { authOpen } from './ui/Auth/_.js'
import authAccount from './ui/AuthAccount/_.js'
import authMail from './ui/AuthMail/_.js'

init(accountLi, switchAccount, signout, signoutAll, forget, settings, agreementUrl)
use(
  authAccount(),
  authMail(loginEmail, sendEmail, resetEmail, signupEmail)
)
const off = onAuth((uid, rows) => {
  console.log(uid, rows)
})
```

- Kapag iisa lamang ang naka-enable na paraan ng login (halimbawa, `AuthMail` lang ang naka-register), hindi ipapakita ang `TabLine` switching bar sa itaas.
- Kapag isang available channel lamang ang mayroon para sa pag-rehistro o password reset, pag-click ay diretso na sa corresponding na form, na lalampasan ang channel selection page; kung dalawa o higit na channel, ipakita ang dynamic selection page; kung walang available na channel, itago ang entry point.
- Kapag hindi naka-register ang `AuthAccount`, pagbukas ay diretso na sa login form, at walang back button papunta sa account list.
- Para sa independent na isolated instance, gamitin ang `authBind()`, na binabalik ang `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Demo at mga Capability Toggle

Ang demo page ay naglalaan-lima na toggle: "Account Management", "Email", "Phone Password", "SMS", at "Third-party Login", na real-time na pinagagamitan ang `use(...)` upang palitan ang mga naka-register na plugin, upang i-verify ang pagbabago sa navigation bar, registration/reset channel selection page, at account list.
