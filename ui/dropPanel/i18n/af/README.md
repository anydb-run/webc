# Ontplooi 'n zwevende paneel naby die aktiveerknoppie en bestuur die sluitingstyd

Kan hergebruik word deur Select, SelectSearch, DropMenu en InputDate. In kombinasie met Lg se LgPanel-styl word die rand, afgeronde hoeke, agtergrond en skaduwee gestandaardiseer. Die zwevende paneel gebruik die blaaier se boonste vlak om te voorkom dat dit deur 'n rolbare houer afgesny word. Die aanroeper is verantwoordelik vir die inhoud, rol, aktiveergebeurtenis en fokus nadat dit oopgemaak is.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` bevat die aktiveerknoppie `trigger` en die zwevende paneel `menu`. Die vierde parameter kan die posisioneringselement spesifiseer, met die knoppie as standaard.
- Die vyfde parameter `fit(menu, width, height)` kan die roostergrootte aanpas volgens die breedte van die buitenste ry en die beskikbare hoogte, met voorkeur om dit bo-aan te vertoon.
- `isOpen()` vra die status op. Die `aria-expanded` van die aktiveerelement dui die uitgevoue status aan; die zwevende paneel se styl kan met `:popover-open` geselekteer word. `position()` herposisioneer nadat die inhoud verander het.
- `close()` klap dit toe; `dismiss()` gee terselfdertyd die fokus aan die knoppie terug. Druk op Esc is gelykstaande aan `dismiss()`. Dit klap toe wanneer daar buite geklik word, die fokus na buite beweeg, die buitenste element gerol word of die venstergrootte verander word.
- `unmount()` klap dit toe en verwyder die aanhoorlys; die nodus word deur die aanroeper verwyder.
