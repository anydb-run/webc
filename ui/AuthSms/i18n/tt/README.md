# Мобиль телефон һәм SMS аша керү plugin

[Auth](../Auth/) өчен бәйсез мобиль канал plugin: SMS аша керү, мобиль телефон паролле керү, тәстәү кодын җибәрү, парольне яңадан көйләү һәм регистрция callback'ын кирәк булганда өстәнә.

## Куллану

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Параметрлар урын буенча тапшырыла: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Мобиль телефон паролле керү һәм SMS аша керү бер үк вакытта активлаштырылганда, өске табырлар [DropChoice](../DropChoice/) ны кирәк булганда динамик рәвештә юклый — аскы ысуалар арасында алмашу өчен.
- Бары бер ысул гына активлаштырылганда, `DropChoice` юкләнми.
- [InputPhone](../InputPhone/) мобиль телефон формасы ачылганда гына динамик `import` аша кирәк булганда юкләнә.
