# Išskleiskite slenkantį langą šalia suveikimo mygtuko ir valdykite jo uždarymo momentą

Skirta naudoti kartu su Select, SelectSearch, DropMenu ir InputDate. Derinant su Lg LgPanel stiliais, suvienodinami apvadai, apvalūs kampai, fonas ir šešėliai. Slenkantysis langas veikia viršutiniame naršyklės sluoksnyje, kad jo nenukirptų slenkamasis konteineris. Kviečiantysis komponentas atsako už turinį, vaidmenį, suveikimo įvykį ir fokusą po atidarymo.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` apima suveikimo mygtuką `trigger` ir slenkantįjį langą `menu`. Ketvirtuoju parametru galima nurodyti pozicionavimo elementą; pagal nutylėjimą naudojamas mygtukas.
- Penktasis parametras `fit(menu, width, height)` leidžia pritaikyti tinklelio dydį pagal išorinio eilutės plotį ir prieinamą aukštį, pirmiausia bandant jį rodyti viršuje.
- `isOpen()` tikrina būseną. Suveikimo elemento `aria-expanded` nurodo išplėstos būsenos statusą, o slenkamojo lango stilius galima pasirenkti naudojant `:popover-open`. `position()` iš naujo pozicionuoja langą pasikeitus turiniui.
- `close()` suskleidžia langą, o `dismiss()` kartu grąžina fokusą mygtukui. Klavišas Esc veikia taip pat kaip `dismiss()`. Langas suskleidžiamas spustelėjus išorėje, fokusui pasitraukus, išoriniam konteineriui slenkant arba pakeitus lango dydį.
- `unmount()` suskleidžia langą ir pašalina stebėtojus; mazgą pašalina kviečiantysis komponentas.
