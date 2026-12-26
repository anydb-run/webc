# Kusesha chini kuficha, kusesha juu kuonyesha

Kufuatilia mwelekeo wa chombo cha kusesha, na kuanzisha hali za kufunga au kuonyesha bara ya kuelekeza au bara ya zana inayoelea kwa kutumia kizingiti cha kuzuia matetemeko.

## Vipengele Muhimu vya Uunganisho

Vigezo lazima ni chombo cha kuteleza na `onChange(hidden, floated)`. `offset` huamua mahali ambapo upeo huanza, huku `delta` ikiamua kiasi cha kuteleza kabla ya kubadilisha hali ya kuonekana. Kauli ya kurudisha hutumiwa tu hali inapobadilika; unapotoka kwenye ukurasa, rudi fanksheni ya kutenganisha iliyorudishwa.

## Mfano wa matumizi

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Vigezo na thamani zinazorudishwa

- `scroll_view`: kipengele cha chombo cha kufuatilia kusesha
- `onChange(hide)`: kazi ya kurudisha maelezo inapohali badilika; kisesha chini kuficha hupeleka `true`, kisesha juu kuonyesha hupeleka `false`
- `offset = 48`: kizingiti cha usalama cha juu; ikiwa umbali wa kusesha haufikii thamani hii, huonyeshwa daima
- `delta = 6`: kizingiti cha hatua cha kuzuia matetemeko; huchuja matetemeko madogo ili kuepuka kung'aa mara kwa mara
- Hurudisha kazi ya kuondoa `unmount()`, inayotumiwa kuvunja uhusiano wa kufuatilia kusesha
