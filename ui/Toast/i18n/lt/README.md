# Stekinė lengva pranešimų juosta (palaiko įprastą ir klaidos būsenas)

Ekranos viršutiniame dešiniajame kampe stekuoja pranešimų juostas, kurias galima rankiniu būdu uždaryti arba kurios išnyksta automatiškai.

## Naudojimo pavyzdys

```js
toast('Pakeitimai išsaugoti', 3)
toastErr('Nepavyko atlikti tinklo užklausos')
```

## Parametrai ir eksportavimas

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: rodo pranešimo juostą ir grąžina `close()` uždarymo funkciją; kai `timeout_s = 0`, automatiškai neužsidaro
- `toastErr(msg_or_render, timeout_s = 5, dom)`: rodo raudono stiliaus klaidos pranešimo juostą
- numatytasis eksportas yra toks pat kaip `toast`
