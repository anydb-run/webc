# Kiungio cha kuingia na kujisajili kwa barua pepe

Kiungio huru cha njia ya barua pepe kinacholenga [Auth](../Auth/), kinachong'oa kuingia kwa nenosiri la barua pepe, kutuma msimbo uthibitishaji, kurejesha nenosiri na kuita tena kwa ajili ya kujisajili kulingana na mahitaji.

## Matumizi

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Parameta hupitishwa kwa mpangilio: `(login, send?, reset?, signup?)`.
- Ukikosa `send` au `signup`, kituo cha kujisajili hufichwa; ukikosa `login`, `send` au `reset`, kituo cha kurejesha nenosiri hufichwa.
- Kipengele cha kisanduku cha kuingiza barua pepe [Input](../Input/) hupakuliwa kwa mahitaji kupitia `import` ya kigeu tu wakati fomu ya barua pepe inapofunguliwa.
- Kuita `off()` kunaweza kufuta usajili wa kiungio hiki wakati wowote; kiolesura cha Auth kitaandika upya safu ya mwongozo pamoja na vituo vya kujisajili/kurejesha mara moja.
