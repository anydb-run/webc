# Bară de butoane cu pictograme adaptive

Rulați `webc add DropBar`. Bara de butoane afișează o linie de pictograme circulare în ordinea lor. Când spațiul este insuficient, ultima poziție afișează un buton triunghiular; la click, se extinde [DropGrid](https://webc.site/zh/ui/DropGrid). După ce containerul se lărgește, mai multe butoane revin pe linie.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Mai multe metode de autentificare', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` primește un container, o listă de `[callback, nume_clasă_pictogramă]` și, opțional, o clasă de stil pentru bara de butoane. Stilurile pictogramelor, cum ar fi `.Google > .Ico`, se aplică atât pe linie, cât și în panou.
- `init(title, label_li, aria_li?)` setează eticheta ARIA a butonului de extindere, textul panoului și, opțional, etichetele ARIA ale butoanelor de pe linie. Dacă al treilea parametru este omis, se reutilizează textul panoului.
- `unmount()` oprește ascultarea modificărilor de dimensiune, închide panoul extins și elimină butoanele.
