# Kopiatzeko botoiaren osagaia (arrakasta-egoeraren abisua eta berrezarpen automatikoa ditu)

Plataforma anitzeko kopiatze-kontrola, Web-n eta Lynx-en funtzio-primitibo multzo bera erabiliz exekutatzen dena.

## Erabilera-adibidea

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Parametroen azalpena

- `dom`: muntatzeko helmuga-nodoa
- `textGet`：klikatzean kopiatu beharreko testua irakurtzen duen funtzioa `() => string`
- Balio itzulia: `unmount()` garbitze-funtzioa, gertaerak eta hizkuntza-harpidetza suntsitzeko
