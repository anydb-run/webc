# Олон эх сурвалжийн команд солих самбар

`Tab`, `Select`, `Code` болон `store`-ыг нэгтгэсэн нийлмэл командуудыг харуулах самбар бөгөөд вкладкин гарчигт дотогш буулгах сонголтыг суулгах, командын гаралтыг бодит цагт уялдуулан харуулах, орон нутгийн тааруулгыг тогтвортой хадгалах боломжтой.

## Хэрэглээний жишээ

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Онлайн',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Орон нутаг',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## Параметрүүд ба буцаах утгууд

- `dom`: холбох эзэн зангилаа
- `tab_li`: tab-ын tuple жагсаалт `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, энд `opt_li` нь `[[value, label, meta?], ...]` tuple жагсаалт юм
- `active_val`: анхнаас идэвхжүүлэх вкладкин түлхүүр утга
- `store_key`: сонголтоор вкладкин сонголтыг тогтвортой хадгалах түлхүүрийн нэр
- буцаах утга `[setLabels, refresh, unmount]`: вкладкин гарчгийг динамик шинэчлэх, командын агуулгыг албадан шинэчлэх болон устган цэвэрлэх функцүүд
