# Stekinė lengva pranešimų juosta (palaiko įprastą ir klaidos būsenas)

Ekranos viršutiniame dešiniajame kampe stekuoja pranešimų juostas, kurias galima rankiniu būdu uždaryti arba kurios išnyksta automatiškai.

## Integravimo punktai

Vienam teksto pranešimui naudokite `toast(msg)` arba `toastErr(msg)`. Jei reikia įterpti veiksmą, naudokite `toastRender(render)`; `render(body, close)` gali grąžinti valymo funkciją. Nuolatiniam pranešimui nustatykite pertraukos laiką 0 ir išsaugokite grąžinamą uždarymo funkciją, kad ją iškvietumėte baigiant užduotį.

## Naudojimo pavyzdys

```js
toast('Pakeitimai išsaugoti', 3)
toastRender((body, close) => {
  body.textContent = 'Pasirinktinis turinys'
  close()
})
toastErr('Nepavyko atlikti tinklo užklausos')
```

## Parametrai ir eksportavimas

- `toast(msg, timeout_s = 5, dom = null)`：rodo grynojo teksto pranešimo juostą ir grąžina `close()` uždarymo funkciją; kai `timeout_s = 0`, ji automatiškai neužsidaro
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` leidžia pasirinktinai apibrėžti turinį ir grąžina valymo funkciją
- `toastErr(msg, timeout_s = 5, dom = null)`：naudoja bendrą pagrindinį mechanizmą ir rodo raudono stiliaus klaidos teksto pranešimo juostą
- numatytasis eksportas yra toks pat kaip `toast`
