# Itxura pertsonalizatzeko aukera duten etiketako nabigazioa

[Tab](https://webc.site/zh/ui/Tab) eta [TabLine](https://webc.site/zh/ui/TabLine) moduek hautatutako egoera eta teklatuko eragiketa hauek partekatzen dituzte. Etiketen nabigazioa besterik ez behar bada, zuzenean erabil daitezke.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Eguna'], ['week', 'Astea']],
  'day',
  (value, keyboard) => show(value)
)
```

- Elementu bakoitzak, ordenan, balioa, etiketa eta aukerako `render(button, label)` funtzioa dauzka. Errendatze-kontsultak garbitze-funtzio bat itzul dezake.
- Ezkerreko eta eskuineko norabide-teklek ziklikoki aldatzen dute hautaketa; `Home` eta `End` teklek lehen eta azken elementua hautatzen dute. Etiketako botoiek `.TabBtn` klasea erabiltzen dute, eta hautatuta daudenean `.A` klasea gehitzen zaie.
- `setVal(value, false)` aldatzean ez da laugarren parametroa den `onChange(value, keyboard)` abiarazten. Bosgarren parametroa, `onSelect(value, index, previous)`, kanpoko ikuspegia sinkronizatzeko erabiltzen da; hasieratzean eta isilean aldatzean ere exekutatzen da. Lehen deialdian aurreko elementuaren indizea -1 da.
- `setLabels(labels)` erabiliz eguneratu daitezke etiketak bere lekuan; desinstalatzeko, deitu `unmount()` funtzioari.

## Parametroak eta esportazioak

- `TabBase(dom, item_li, active_val, onChange, onSelect)` funtzioak honako hau itzultzen du: `{ nav, setVal, setLabels, unmount }`. `item_li`-ko elementu bakoitza `[value, label = '', render?]` da; `render(button, label)` funtzioak garbitze-funtzio bat itzul dezake. `active_val` ez badago, lehen elementua hautatzen da.
- `onChange(value, keyboard)` funtzioa erabiltzaileak aldatzean abiarazten da; `keyboard` parametroak teklatuaren bidez egindako aldaketa adierazten du. `onSelect(value, index, previous)` funtzioa hasieratzean, erabiltzaileak aldatzean eta isilean aldatu ondoren abiarazten da; hasieratzean aurreko elementuaren indizea -1 da.
- `setVal(value, notify = true, keyboard = false)` funtzioak hautatutako balioa eguneratzen du; `notify` faltsua bada, ez du `onChange` deitzen. `setLabels(label_li)` funtzioak etiketen testua indizearen arabera eguneratzen du; ematen ez diren elementuak beren jatorrizko balioan geratzen dira.
