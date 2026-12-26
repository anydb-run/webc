# Aplis ar atpakaļskaitīšanu

Melnais loka segments saīsinās laika gaitā, un apla centrā tiek parādītas atlikušās sekundes. To var izmantot blakus pogas tekstam vai arī patstāvīgi.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` atgriež startēšanas funkciju un atinstalēšanas funkciju. Startēšanas brīdī tiek nekavējoties izsaukta atpakaļsaite, pēc tam tā tiek atjaunināta reizi sekundē, bet beigās tiek izsaukta ar `0`, un aplis tiek paslēpts.
- `init(seconds, end?)` pieņem kopējo sekunžu skaitu un opcionālu beigu laika atzīmi milisekundēs. Ja beigu laiks nav norādīts, atpakaļskaitīšana sākas no pašreizējā brīža. Atjaunojot jau sāktu atpakaļskaitīšanu, norādiet sākotnējo kopējo sekunžu skaitu un beigu laiku — loka pašreizējais progress tiks saglabāts.
- Atkārtota `init` izsaukšana aizstāj iepriekšējo atpakaļskaitīšanu. `init(0)` nekavējoties pabeidz atpakaļskaitīšanu, bet `unmount()` notīra taimeri un noņem apli.
