# Lühike alljoonega sildiriba

Käivitage `webc add TabLine`. Sobib mitme vaate vahetamiseks samas piirkonnas, näiteks „Viimati loetud" ja „Minu lemmikud". Aktiivset silti tähistatakse tumeda teksti ja lühikese alljoonega. Vajaduse korral, kui on vaja sisupaneeli või valiku salvestamist, kasutage [Tab](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Lugemisajalugu', ['Viimati loetud', 'Minu lemmikud'])
```

- `TabLine(dom, value_li, active_val, onChange)` kinnitab sildid järjest, väärtusteks võivad olla numbrid või stringid. Leht ise vastutab algse sisu kuvamise eest.
- `init(title, label_li)` seadistab korraga sildiriba juurdepääsetavuse nime ja iga elemendi teksti. Keele vahetamisel kutsuge seda uuesti, et säilitada valitud element ja fookus.
- Vahetage sildide vahetamiseks klõpsuga või vasaku/parema nooleklahviga; `Home` ja `End` viivad valiku vastavalt algusesse või lõppu. Valitud väärtuse muutumisel kutsutakse funktsiooni `onChange(value, keyboard)`, mis ei pea tagastama väärtust. `keyboard` näitab, et vahetamine toimus noole- või alguse/lõpuklahvidega, mis sobib vormi uuesti loomisel fookuse taastamiseks.
- `setVal('saved')` vahetab valikut aktiivselt; `setVal('saved', false)` sünkroonib ainult valiku oleku. Lehelt lahkudes kutsuge `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) ühendab selle komponendi koos [DropChoice](https://webc.site/zh/ui/DropChoice) komponentiga. Telefoni parooli- ja SMS-sisselogimise jaoks kasutatakse ühist silti ning rippmenüü tähistab praegust sisselogimisviisi.
