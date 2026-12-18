# Kihiline kerge teatiste riba (toetab tavalist ja veaolekut)

Kuvab ekraani paremas ülanurgas üksteise peale kuhjatud teatesambaid, mida saab käsitsi sulgeda või mis kaovad automaatselt.

## Kasutusnäide

```js
toast('Muudatused salvestatud', 3)
toastRender((body, close) => {
  body.textContent = 'Kohandatud sisu'
  close()
})
toastErr('Võrgupäring ebaõnnestus')
```

## Parameetrid ja väljastused

- `toast(msg, timeout_s = 5, dom = null)`：näitab puhtatextilist teateriba ja tagastab `close()` sulgemisfunktsiooni; kui `timeout_s = 0`, ei suleta automaatselt
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` loob kohandatud sisu ja tagastab koristusfunktsiooni
- `toastErr(msg, timeout_s = 5, dom = null)`：kasutab ühist alusmehhanismi, näitab punase veastiiliga tekstiteatisriba
- Vaikimisi väljastus on sama mis `toast`
