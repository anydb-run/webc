# Pêveka Têketin û Qeydkirina E-nameyê

Pêveka serbixwe ya kanala e-nameyê ji bo [Auth](../Auth/) ye; li gorî pêdiviyê têketina bi şîfrê ya e-nameyê, şandina koda piştrastkirinê, ji nû ve danîna şîfreyê û paşxetana qeydkirinê navberê de tîne.

## Awayê Bikaranînê

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Parametreyan li gorî cihê xwe tê derxistin: `(login, send?, reset?, signup?)`.
- Dema `send` an `signup` neyê dayîn, deriyê qeydkirinê tê veşartin; dema `login`, `send` an `reset` neyê dayîn, deriyê ji nû ve danîna şîfreyê tê veşartin.
- Pêkhateya qutiya têketina e-nameyê [Input](../Input/) tenê dema forma e-nameyê tê vekirin, bi `import`ê dînamîk li gorî pêdiviyê tê barkirin.
- Bi bangkirina `off()` ev pêvek di her dem de dikare were betalkirin; rûpela Auth navbera navigasyonê û deriyên qeydkirinê/ji nû ve danîna şîfreyê bi rast dem nûve dike.
