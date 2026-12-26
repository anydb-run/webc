# Kitanda cha vitufe vya ikoni zinazozoeleka

Endesha `webc add DropBar`. Kitanda cha vitufe huonyesha safu ya ikoni za mviringo kwa mpangilio. Nafasi inapotosheleka, nafasi ya mwisho huonyesha kitufe cha pembetatu; ukikibofya, [DropGrid](https://webc.site/zh/ui/DropGrid) hufunguka. Kiolesura kinapopanuka, vitufe zaidi hurudi kwenye safu.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Njia zaidi za kuingia', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` hupokea kiolesura, orodha ya `[kialiko, jina la darasa la ikoni]` na darasa la hiari la mtindo wa kitanda cha vitufe. Mitindo ya ikoni kama `.Google > .Ico` hufanya kazi kwenye safu na paneli kwa wakati mmoja.
- `init(title, label_li, aria_li?)` haweka jina la kusomwa na programu za kusoma skrini kwa kitufe cha kufungua, maandishi ya paneli na, kwa hiari, maandishi ya kusomwa na programu za kusoma skrini kwa vitufe vya kwenye safu. Ikiwa kipengele cha tatu hakijawekwa, maandishi ya paneli hutumiwa tena.
- `unmount()` hukata ufuatiliaji wa ukubwa, hufunga tabaka linalotoka na kuondoa vitufe.
