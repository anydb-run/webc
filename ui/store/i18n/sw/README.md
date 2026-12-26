# Kusoma na kuandika ufunguo na thamani za uhifadhi wa kudumu wa ndani

Ufungaji salama wa kusoma na kuandika mifuatano katika `localStorage` ya kivinjari, unaoendana na SSR au mazingira yasiyo na idhini ya uhifadhi.

## Nuano muhimu za kiunganishi

Ingiza ufunguo wa uhifadhi usio tupu pamoja na mfuatano wa thamani. `storeRead(key)` hurudisha mfuatano tupu ikiwa hakuna rekodi au uhifadhi hautapatikani. Unapohitaji kuhifadhi data iliyopangwa, upande anayeita ndiye anayechagua mbinu ya unakodi. Vitengo tofauti vitumie ufunguo tofauti ili kuepuka kufichua mipangilio ya kila mmoja.

## Mifano ya matumizi

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Viingilio vilivyotolewa

- `storeRead(key)`：Kusoma thamani ya mfuatano kwa ufunguo; mazingira yasiyo na uhifadhi au thamani tupu hurejesha mfuatano tupu
- `storeWrite(key, val)`：Kuandika thamani ya mfuatano kwa ufunguo; ikiwa `key` ni tupu au mazingira hayaiendani, hupita kimya
