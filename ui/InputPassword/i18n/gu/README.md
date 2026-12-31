# પાસવર્ડ દેખી શકાય તેવું ઇનપુટ બોક્સ

`webc add InputPassword` ચલાવો. કમ્પોનંટ [Input](https://webc.site/zh/ui/Input) ના ફ્લોટિંગ લેબલ અને નેટિવ ઇનપુટ બોક્સનું પુનઃઉપયોગ કરે છે. જમણી બાજુના આંખના આઇકન પર ક્લિક કરીને દેખાડવા અને છુપાવવા વચ્ચે સ્વિચ કરો, ઇનપુટ મૂલ્ય અને કર્સર પોઝિશન જાળવવામાં આવે છે.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('નવો પાસવર્ડ', 'કૃપા કરીને નવો પાસવર્ડ દાખલ કરો')
```

- `InputPassword(dom, value?, cls?)` ડિફૉલ્ટ રીતે પાસવર્ડ છુપાવે છે, પ્રારંભિક મૂલ્ય ખાલી હોય છે. `cls` માટે `Sm`, `Err` જેવા [Input સ્ટાઇલ્સ](https://webc.site/zh/ui/Input) સપોર્ટ થાય છે.
- લૉગિન માટે ડિફૉલ્ટ `current-password` વપરાય છે. રજિસ્ટ્રેશન અથવા પાસવર્ડ રીસેટ કરતી વખતે `input.autocomplete` ને `new-password` પર સેટ કરો.
- `init(label, hint?)` એક જ વખતમાં લેબલ અને ફોકસ હિંટ અપડેટ કરે છે; હિંટ ચોથી દેવામાં આવે તો જૂની હિંટ સાફ થાય છે. `$i18n` કૉલબૅકમાં કૉલ કરી શકાય છે. જોવાના બટનનો સ્ક્રીન-રીડર ટેક્સ્ટ કમ્પોનંટ પોતે અપડેટ કરે છે.
- `input.disabled = true` સેટ કરવાથી જોવાનું બટન છુપાય છે. `unmount()` કૉલ કરવાથી પાસવર્ડ સાફ થાય છે, નોડ અને લિસનર્સ દૂર થાય છે.
