# Aghaidh air adhart agus air ais taobh a-staigh an aon choinneamh

Gach turas a thèid an duilleag a leanas fhosgladh, glan na nódan agus na cluasan bhon duilleag roimhe. Nuair a thèid air ais, cuir an gnìomh a chaidh ainmeachadh an gnìomh gus an duilleag ath-thogail; cha tèid susbaint foirm leithid facal-fairean no còdan dearbhaidh a chumail san tasglann.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Mion-fhiosrachadh' : 'Liosta', 'Air ais chun na liosta')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Sùil air mion-fhiosrachadh')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` a' ceangal duilleag ùr, a' tilleadh `[header, un_li]`. Cuir gnìomh glanaidh na duilleige seo ri `un_li`.
- Nuair a bhios tiotal a dhìth, cuir `header()` an gnìomh aon turas. Cleachd `init(title, backLabel)` gus an teacsa ùrachadh, no cuir an clàr-taibhse a-steach do `head`. Cuir `setBack(fn)` an gnìomh gus an gnìomh tilleadh atharrachadh; cuir `undefined` a-steach gus am putan tilleadh a chur à sealladh.
- `nav.back()` a' dèanamh an aon rud ri bhith a' briogadh air a' phutan tilleadh. Nuair a dh'fhàgas tu an coinneamh, cuir `nav.unmount()` an gnìomh.
