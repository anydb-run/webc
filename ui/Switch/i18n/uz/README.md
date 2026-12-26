# Бирор созламани алмаштириш

Матнни босиш, аналтни босиш ёки фокус қилиб бўшайтиш тугмасини босиш орқали алмаштириш мумкин. Аналт асл чекбоксдан фойдаланади ва формани юбориш, тиклаш ҳамда клавиатура орқали бошқаришни қўллаб-қувватлайди.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Аввалдан аватар мавжуд')
```

- `Switch(dom, checked, onChange)` дастлаб ўчирилган ҳолатда бўлади. Фойдаланувчи алмаштирганда ихтиёрий `onChange(checked)` функцияси чақирилади ва унга мантиқий қиймат юборилади.
- `init(text)` кўринадиган ёрлиқни ва экран
- `input.checked` orqali holatni o‘qish yoki sozlash mumkin. Koddagi qiymatni topshirish qaytaruvchi funksiyani ishga tushirmaydi. `input.disabled = true` deb sozlash kalitni vaqtincha o‘chirib qo‘yadi.
- `unmount()` funksiyasini chaqirib, tugun va voqealar tinglovchisini olib tashlang.
