# Tab bar na may maikling underscore

Patakbuhin ang `webc add TabLine`. Angkop ito upang magpalit-palit ng ilang view sa isang area, halimbawa "Kamakailang Binasa" at "Mga Paborito Ko". Ang kasalukuyang tab ay sinasadyang may madilim na teksto at maikling underscore. Kapag kinakailangan ng sariling content panel o pag-iimbak ng napiling, maaaring gamitin ang [Tab](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Kasaysayan ng Pagbasa', ['Kamakailang Binasa', 'Mga Paborito Ko'])
```

- Ang `TabLine(dom, value_li, active_val, onChange)` ay nagmo-mount ng mga tab nang sunud-sunod; maaaring numero o string ang mga value. Ang page mismo ang magpapa-render ng paunang content.
- Ang `init(title, label_li)` ay nagtatakda nang isang beses ng accessible name at label ng bawat item sa tab bar. Kapag nagpalit ng wika, tawagin itong muli upang mapanatili ang napiling item at focus.
- Magpalit ng tab sa pamamagitan ng pag-click o pagpindot ng arrow key sa kaliwa't kanan; dalhin ng `Home` at `End` sa unang at huling tab. Kapag nagbago ang napiling value, tatawagin ang `onChange(value, keyboard)`; hindi kailangang magbalik ng value. Ipinapahiwatig ng `keyboard` na ang pagpapalit ay gamit ang arrow key o Home/End key, na kapaki-pakinabang upang maibalik ang focus matapos muling buoin ang form.
- Ang `setVal('saved')` ay aktibong nagpapalit; ang `setVal('saved', false)` ay nag-si-sync lamang ng napiling state. Tawagin ang `unmount()` bago umalis sa page.

Pinagsasama ng [Auth](https://webc.site/zh/ui/Auth) ang component na ito at ang [DropChoice](https://webc.site/zh/ui/DropChoice). Isang tag ay ginagamit para sa mobile password at SMS login, at minamarkahan ng dropdown ang kasalukuyang paraan.
