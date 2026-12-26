# Augšdaļas ārējo saišu izvēlne

Koda hostēšanas platformas, sociālo tīklu kontus un citas ārējās saites var ievietot vienā un tajā pašā pogā. Katru saiti atver jaunā cilpā, un adresi var kopēt, izmantojot pārlūka labā peluses klikšķa izvēlni.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` rāda saites tādā secībā, kādā tās tiek pārsniegtas. Katrs elements ir `[atslēgas nosaukums, adrese]`, lūdzu, pārsniedziet uzticamu HTTP vai HTTPS adresi.
- Tukšs saraksts pogu nerāda. Ja ir tikai viens elements, ikonai uzklikšķinot, saite tiek atvērta tieši. Ja elementu ir vairāki, pogai uzklikšķinot vai nospiežot augšup/lejup bultiņas, izvēlne tiek atvērta, ar bultiņām var izvēlēties un atslēgu Enter atvērt. Nospiežot Esc, izvēlne tiek aizvērta, un fokuss atgriežas pie pogas.
- `github` un `atomgit` ir iebūvētas ikonas un platformas nosaukumi. Citiem atslēgu nosaukumiem pēc noklusējuma tiek rādīta saites ikona un atslēgas nosaukums. Atslēgas nosaukums ir arī saites CSS klases nosaukums, ar `:is(.LinkMenu.bsky, .LinkMenu .bsky)` var iestatīt `--link-icon: url('./svg/bsky.svg')`.
- `$i18n` atpakaļsaucienā var izsaukt `init(izvēlnes nosaukums, saites nosaukumu saraksts)`, nosaukumi tiek atjaunoti sākotnējā secībā, saglabājot fokusu. Ja nosaukumu saraksts tiek laists iz slīdē, tiek izmantoti noklusētie nosaukumi. Viena saite kā pogas nosaukums izmanto saraksta pirmo elementu.
- `unmount()` aizver izvēlni, noņem mezglu un skatītājus; var izsaukt atkārtoti.
