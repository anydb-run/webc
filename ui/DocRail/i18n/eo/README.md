# Flanka panelo, kies pozicio kaj alto adaptiĝas laŭ la supra navigilo

Aldonu `.DocRail` al la flanka panelo por ke ĝi estu metata apud la ĉefa teksto. Dum la paĝo ruliĝas, la panelo restas sub la navigilo, kaj se la enhavo estas tro longa, ĝi povas ruliĝi sendepende.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- `--nav-top` regas la fiksan pozicion, defaŭle rezerve 82px.
- `--rail-gap` regas la malsupran blankon, defaŭle rezerve 20px. La maksimuma alteco estas malpliigita je tiuj du distancoj el `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) kaj [Timeline](https://webc.site/zh/ui/Timeline) jam enhavas la stilojn por la flanka panelo. Por plurkolumna aranĝo, oni povas uzi ĝin kune kun [DocGrid](https://webc.site/zh/ui/DocGrid).
