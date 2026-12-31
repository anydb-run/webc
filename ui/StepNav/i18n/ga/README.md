# Dul ar aghaidh agus filleadh laistigh den choimeádán céanna

Gach uair a osclaítear an chéad leathanach eile, glantar nóid agus éisteoirí an leathanaigh roimhe seo ar dtús. Ar fhilleadh, glaoitear ar an bhfeidhm shonraithe chun an leathanach a atógáil; ní choinnítear ábhar foirme ar nós pasfhocail ná cóid fíoraithe i dtaisce.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Sonraí' : 'Liosta', 'Filleadh ar an liosta')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Féach ar na sonraí')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- Greamaíonn `nav.open(body, onBack?)` leathanach nua agus filleann sé `[header, un_li]`. Cuir feidhm ghlanta an leathanaigh seo le `un_li`.
- Nuair a bhíonn teideal de dhíth, glaoigh ar `header()` uair amháin. Bain úsáid as `init(title, backLabel)` chun an téacs a nuashonrú, nó cuir an barra cluaisíní isteach in `head`. Glaoigh ar `setBack(fn)` chun an gníomh fillte a athrú; cuir `undefined` isteach chun an cnaipe fillte a cheilt.
- Bíonn an éifeacht chéanna ag `nav.back()` agus ag cliceáil ar an gcnaipe fillte. Nuair a fhágann tú an coimeádán, glaoigh ar `nav.unmount()`.
