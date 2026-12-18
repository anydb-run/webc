# Fereastră modală pop-up (acceptă overlay, buton de închidere și închidere prin tasta Esc)

Strat modal cu efect de sticlă mată, centrat, care permite personalizarea conținutului cardului, închiderea prin clic pe fundal și prin scurtătura de tastatură `Esc`.

## Exemplu de utilizare

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Conținut de notificare')
  $add(card, title)
  return () => {}
})
```

## Descrierea parametrilor

- `render(card, boxClose)`：Atârnă conținutul ferestrei pop-up și poate returna o funcție de curățare
- `dom`：Containerul țintă pentru atașare, implicit se folosește `$root()`
- `cls`：Clasă suplimentară adăugată nodului rădăcină `.Box` (de exemplu, `Wide` pentru o fereastră pop-up lată)
- `onClose`：Funcția de apelare pentru notificare după închiderea ferestrei pop-up
- `closable`: indică dacă se permite închiderea prin fundal, buton de închidere și tasta `Esc`; implicit `true`
