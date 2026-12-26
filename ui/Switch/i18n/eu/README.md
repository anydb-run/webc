# Aldatu ezarpen bat

Testua edo etengailua sakatuta, edo fokuan jarri eta barra espazioa sakatuta, etengailua aldatu daiteke. Etengailuak jatorrizko kontrol-laukia erabiltzen du, eta inprimakien bidalketa, berrezarpena eta teklatu bidezko erabilera onartzen ditu.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Lehendik dagoen avatarra')
```

- `Switch(dom, checked, onChange)` lehenespenez itzalita dago. Erabiltzaileak aldatzen duenean, hautazkoa den `onChange(checked)` deitzen da, balio boolearra pasatuz.
- `init(text)`(e)k ikusgai dagoen etiketa eta irakurgailuaren izena ezartzen ditu. Hizkuntza aldatzean berriro dei daiteke; etengailuaren egoera ez da aldatzen.
- `input.checked` erabiliz irakurri edo ezar daiteke egoera. Kode bidezko esleipenak ez du atzerabiderik abiarazten. `input.disabled = true` ezarriz etengailua aldi baterako desgai dezakezu.
- `unmount()` dei eginez nodoa eta gertaera-entzuleak kentzen dira.
