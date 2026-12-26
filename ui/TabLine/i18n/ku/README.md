# Panela etîketan a xetên kurt

Ji bo destpêkirinê `webc add TabLine` bimeşînin. Ji bo guherandina çend dîtinan di heman herêmê de guncaw e, wekî «Xwendinên dawî» û «Hebên min». Etîketa niha bi nivîsa tarî û xetên kurt tê nîşandan. Heke panela naverokê an hilbijartina hilanînê hewce be, [Tab](https://webc.site/zh/ui/Tab) bikar bînin.

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Têbîniyên xwendinê', ['Xwendinên dawî', 'Hebên min'])
```

- `TabLine(dom, value_li, active_val, onChange)` etîketan bi rêzê ve girêdide; nirx dikarin hejmar an jî zincîr bin. Rûpel naveroka destpêkê bi xwe dide nîşandan.
- `init(title, label_li)` navê aksesîbîlîteyê û nivîsên hemû hêmanên panela etîketan carekê saz dike. Dema ziman tê guherandin, dîsa bêje; hilbijartina niha û fokûsê diparêze.
- Bi tikandinê an bi klavyeya aliyên çep û rast etîketan biguherînin; `Home` û `End` li serê û dawiyê diçin. Dema nirxa hilbijartî diguhere, `onChange(value, keyboard)` tê gazîkirin; vegerandina nirxê ne pêwîst e. `keyboard` nîşan dide ku guherandin bi klavyeya aliyê an bi `Home`/`End` hatiye kirin; ji bo vegerandina fokûsê piştî ji nû ve avakirina formê guncaw e.
- `setVal('saved')` bi awayekî çalak etîketan diguherîne; `setVal('saved', false)` tenê rewşa hilbijartî hevaheng dike. Dema ji rûpelê derdikevin, `unmount()` gazî bikin.

[Auth](https://webc.site/zh/ui/Auth) vê pêkhateyê bi [DropChoice](https://webc.site/zh/ui/DropChoice) re digihîne hev. Şîfreya mobîlê û têketina bi peyama kurt etîketeke hevpar bi kar tînin; menûya daxistinê awayê niha nîşan dide.
