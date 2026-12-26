---
publish: false
---

# Discuri zburătoare de cristal și luptătoare pe traiectorii în arc

Joc indie: cinci discuri zburătoare. Trageți luptătoarea pentru a ținti, țineți apăsat pentru a trage. Fiecare impact scade o celulă de energie; discul zburător se evită lateral.

```js
const game = Captcha3d(stage, field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- `field` este o structură de date de 5761 de octeți generată de partea de creare a problemelor; conține faza inițială a mișcării și luminozitatea desenului stocată intercalat. Componenta nu accesează răspunsul corect, legenda sau rețeaua.
- `onBreak(commands, input, x, y)` primește jurnalul operațiunilor, tipul de intrare și poziția de distrugere. Sistemul de coordonate este 1000 × 1200. Expirarea timpului declanșează `onExpire()`. Se declanșează doar unul dintre cele două rezultate.
- `setActive(false)` eliberează tasta și oprește renderizarea; timpul continuă să curgă. Dezasamblarea folosește `drop()`.
- WebGPU gestionează nebuloasele, reflexiile pe cristale și carapasa discului zburător. La reducerea efectelor dinamice, pierderea dispozitivului sau absența WebGPU, se păstrează discul zburător plan, desenele și aceleași operații.
- Textele sunt furnizate de dicționarul componentei. Cursorul și descrierea împart punctul mediu orizontal; la schimbarea limbii, textul, numele de accesibilitate și cifrele numărătoarei inverse se actualizează pe loc.
