# Skaidri plaukiojanti prie viršaus prilimpanti naršymo juosta

Skaidri naršymo juosta be rėmelio su lizdais abiejose pusėse, kuri slenkant konteinerį žemyn automatiškai pasislepia, o slenkant aukštyn išnyra.

## Naudojimo pavyzdys

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parametrai ir grąžinamos reikšmės

- `dom`: montavimo prieglobos mazgas
- `scroll_view`: neprivalomas slinkimą stebintis konteineris; jį perdavus įjungiamas pasislėpimas slenkant žemyn ir rodymas slenkant aukštyn
- Grąžina `[left, right, unmount]`: kairiojo ir dešiniojo lizdų konteinerius bei atmontavimo ir valymo funkciją
