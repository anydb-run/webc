# Plugin sa Pag-log In at Pagrehistro gamit ang Email

Isang hiwalay na email channel plugin para sa [Auth](../Auth/), na nag-a-inject ng email password login, pagpapadala ng verification code, pag-reset ng password, at signup callback ayon sa pangangailangan.

## Paggamit

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Ang mga parameter ay ipasa ayon sa posisyon: `(login, send?, reset?, signup?)`.
- Kapag hindi isinama ang `send` o `signup`, itatago ang entry point para sa pagrehistro; kapag hindi isinama ang `login`, `send`, o `reset`, itatago ang entry point para sa pag-reset ng password.
- Ang [Input](../Input/) component para sa email input field ay i-load lamang ayon sa pangangailangan gamit ang dynamic `import` kapag binuksan ang email form.
- Ang pagtawag sa `off()` ay maaaring i-unregister ang plugin anumang oras; ang Auth interface ay agad na ia-update ang navigation bar at ang mga entry point para sa pagrehistro at pag-reset.
