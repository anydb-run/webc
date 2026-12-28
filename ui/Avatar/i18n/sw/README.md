# Picha ya Kichwa Mzunguko

Rudhia `webc add Avatar`. Inaonyesha picha ya kichwa kwenye orodha ya akaunti au wasifu; picha huchipwa kutoka katikati kuwa duara.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` huunganisha picha na kurejesha kazi ya kuvunja. Ikiwa jina la kina tayari lipo kando ya picha, punguza maandishi ya kumbukumbu.
- Ikiwa hakuna anwani ya picha ya kichwa, hakuhitaji kuunganisha. Ikiwa picha haitoi, sehemu hutoa yenyewe; haionyeshi herufi ya kwanza, picha ya mahali, au picha iliyochemka.
- Picha ya kichwa tulivu inaweza kutumia export ya jina `avatarClass(dom, cls, alt?)`. Weka `background-image: url('./svg/sunset.svg')` kwenye `.Avatar.Sunset`, kisha tuma `avatarClass(host, 'Sunset', 'Mira')` tu. Thamani inayorudifika pia ni kazi ya kuvunja.
- Chaguo-msingi cha kipenyo ni pikseli 40; weka `--avatar-size` kwenye mnada ili kubadilisha ukubwa. Tuma `unmount()` unapotosha ukurasa.

[Auth](https://webc.site/zh/ui/Auth) inatumia anwani ya picha ya kichwa iliyo chaguo kwenye orodha ya akaunti. Picha ya kichwa iko mwishoni mwa mstari wa akaunti. Picha ya kichwa ya akaunti iliyotoka inatumia chujio ya rangi-mojawo, akaunti nyingine zinabaki na rangi ya asili.
