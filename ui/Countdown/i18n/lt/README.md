# Žiedinis atgalinis skaičiavimas

Juodas lankas trumpėja laikui bėgant, o jo centre rodomas likusių sekundžių skaičius. Jį galima pateikti šalia mygtuko teksto arba naudoti savarankiškai.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` grąžina paleidimo ir pašalinimo funkcijas. Paleidus atšaukiojinė funkcija iškviečiama iškart, toliau atnaujinama kas sekundę, o skaičiavimui pasibaigus iškviečiama su `0` ir žiedas paslepiamas.
- `init(seconds, end?)` priima bendrą sekundžių skaičių ir neprivalomą pabaigos žymą (milisekundėmis). Jei pabaigos žyma nenurodyta, skaičiavimas pradedamas nuo dabartinio laiko momento. Atkuriant esamą atgalinį skaičiavimą perduodami iš pradžių nurodytas bendras sekundžių skaičius ir pabaigos žyma, o lankas išlaiko dabartinę pažangą.
- Pakartotinis `init` iškvietimas pakeičia ankstesnį skaičiavimą. `init(0)` nedelsiant baigia skaičiavimą, o `unmount()` išvalo laikmatį ir pašalina žiedą.
