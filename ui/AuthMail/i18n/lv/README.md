# E-pasta pieslēgšanās un reģistrācijas spraudnis

Neatkarīgs e-pasta kanāla spraudnis [Auth](../Auth/) sistēmai — pēc nepieciešamības injicē e-pasta un paroles pieslēgšanos, verifikācijas koda sūtīšanu, paroles atiestatīšanu un reģistrācijas atpakaļsaucīšanu.

## Lietošana

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Parametrus nosaka pēc pozīcijas: `(login, send?, reset?, signup?)`.
- Izlaižot `send` vai `signup`, reģistrācijas iespēja tiek paslēpta; izlaižot `login`, `send` vai `reset`, paroles atiestatīšanas iespēja tiek paslēpta.
- E-pasta ievades lauka komponents [Input](../Input/) tiek ielādēts ar dinamisko `import` tikai tad, kad atver e-pasta formu.
- Izsaukot `off()`, šo spraudni var atcelt jebkurā laikā — Auth saskarne reāllaikā atjauno navigācijas joslu un reģistrācijas/atiestatīšanas ieejas.
