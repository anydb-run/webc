# Pārslēgt vienu iestatījumu

Var noklikšķināt uz teksta, pārslēdzēja vai, fokusējoties, nospiedt atstarpes taustiņu. Pārslēdzējs izmanto vietējo izvēles rūtiņu un atbalsta veidlapas nosūtīšanu, atiestatīšanu un vadību ar tastatūru.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Jau ir profila attēls')
```

- `Switch(dom, checked, onChange)` pēc noklusējuma ir izslēgts. Kad lietotājs to pārslēdz, tiek izsaukts opcionālais `onChange(checked)`, kuram tiek pārraidīta booles vērtība.
- `init(text)` iestata redzamo etiķeti un ekrāna lasītāja nosaukumu. Mainot valodu, funkciju var izsaukt atkārtoti, saglabājot pārslēdzēja stāvokli nemainīgu.
- Stāvokli var nolasīt vai iestatīt, izmantojot `input.checked`. Piešķiršana kodā neizraisa atgriezenisko saiti. Lai īslaicīgi atspējotu pārslēdzēju, iestatiet `input.disabled = true`.
- Izsaucot `unmount()`, tiek noņemts mezgls un notikumu klausītāji.
