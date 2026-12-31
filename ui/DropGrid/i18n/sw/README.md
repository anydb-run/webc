# Menyu ya ikoni inayopangwa kiotomatiki

Endesha `webc add DropGrid`. Kitufe cha duaradufu chenye pembetatu hufungua paneli ya ikoni, inayofaa kwa upau wa zana na dirisha la pop-up la kuingia. Paneli huchagua idadi ya safu na nguzo kulingana na upana wa chombo, nafasi iliyosalia kwenye dirisha la kuangalia, na lebo ndefu zaidi; safu ya mwisho huwekwa katikati. Ikiwa urefu hautoshi, paneli inaweza kuzungushwa.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Matendo zaidi', ['Nakili', 'Shiriki'])
```

- `DropGrid(dom, item_li, cls?)` hupanga ikoni kwa kutumia upana wa `dom`. `cls` ni mtindo wa kitufe cha kufungua, chaguo-msingi ni `BtnC`.
- Kila kipengele ni `[kazi ya kurudisha, jina la darasa la ikoni]`, na ikoni huwekwa kupitia `.CopyIcon > .Ico`. `init(title, label_li)` husasisha kwa pamoja jina la sauti la kitufe na maandishi ya chaguo; paneli iliyofunguliwa tayari hupimwa upya.
- Vitufe vya mwelekeo huvuka safu au husogeza kushoto na kulia; Enter hutekeleza, huku Esc ikifunga paneli na kurudisha mkazo kwenye kitufe. Kipengele hiki hutumia tena mantiki ya uwekaji na kufunga ya [DropMenu](https://webc.site/zh/ui/DropMenu). Kunaite `unmount()` kabla ya kuondoa.
- Ikiwa unahitaji kuonyesha baadhi ya vitufe moja kwa moja nje, tumia [DropBar](https://webc.site/zh/ui/DropBar).
