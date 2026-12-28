# Navigacija z zavihki, ki ji je mogoče prilagoditi videz

[Tab](https://webc.site/zh/ui/Tab) in [TabLine](https://webc.site/zh/ui/TabLine) skupno uporabljata stanje izbranosti in upravljanje s tipkovnico. Če potrebujete samo navigacijo z zavihki, ju lahko uporabite neposredno.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'dan'], ['week', 'teden']],
  'day',
  (value, keyboard) => show(value)
)
```

- Vsak element vsebuje zaporedoma vrednost, oznako in neobvezno funkcijo `render(button, label)`. Povratna klicna funkcija za izris lahko vrne funkcijo za čiščenje.
- S tipkama za levo in desno se med elementi prehaja v krogu; s tipkama `Home` in `End` se izbere prvi oziroma zadnji element. Gumbi zavihkov uporabljajo razred `.TabBtn`, ob izbrani stanji pa se doda še razred `.A`.
- Ob preklopu s `setVal(value, false)` se ne sproži četrti parameter `onChange(value, keyboard)`. Peti parameter `onSelect(value, index, previous)` služi za sinhronizacijo zunanje predstavitve in se izvede tudi ob inicializaciji ter tihih preklopih. Pri prvem klicu je indeks prejšnjega elementa -1.
- Z `setLabels(labels)` se oznake posodobijo na mestu; ob odstranitvi komponente se pokliče `unmount()`.

## Parametri in izvozi

- `TabBase(dom, item_li, active_val, onChange, onSelect)` vrne `{ nav, setVal, setLabels, unmount }`. Vsak element v `item_li` je oblike `[value, label = '', render?]`, pri čemer lahko `render(button, label)` vrne funkcijo za čiščenje. Če `active_val` ni podan, se izbere prvi element.
- `onChange(value, keyboard)` se sproži ob uporabnikovem preklopu, `keyboard` pa označuje, da je preklop potekal s tipkovnico. `onSelect(value, index, previous)` se sproži po inicializaciji, uporabnikovem preklopu in tihih preklopih; ob inicializaciji je indeks prejšnjega elementa -1.
- `setVal(value, notify = true, keyboard = false)` posodobi izbrano vrednost; če je `notify` lažem, se `onChange` ne pokliče. `setLabels(label_li)` posodobi besedilo oznak po indeksu, pri čemer se elementi, ki niso podani, ohranijo nespremenjeni.
