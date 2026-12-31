# Forhleðslueining – fyrirframhleðsla

`preload(loader)` skilar `[load, peek]`. Hleðslan hefst ekki fyrr en `load()` er kallað í fyrsta sinn. Samhliða köll á sömu einingu deila sama Promise. Ef hleðslan mistekst er henni endurtekið næstu ferlið. `peek()` skilar hlaðnu einingunni samstundis en skilar `undefined` ef hleðslan er ekki lokið.

`onIntent(button, load)` framkvæmir fyrirframhleðslu þegar bendill fer yfir, hnappurinn er ýttur niður eða lyklaborðsfókus verður virkjaður og skilar falli sem afmáir hlustanirnar. Mælt er með að fyrirframhleða aðeins eininguna og bíða þar til notandi smellir á hana áður en sækir viðskiptagögn; notað skal `lazyView` eða `lazyDialog` til að sýna bið og endurtilraun.

## Stikar og útflutningur

- `loadCached(loader)` skilar innlestrarfall. Fyrsta kall og samtímis kall deila sama loforði; eftir árangur skila þau skráðu gildið samstillt, en við mistök má reyna aftur. Hentar vel í aðstæðum þar sem þarf að festa innlestraðan íhlut samstillt.
- `loadOnce(loader)` skilar aðeins hleðslufallinu og hentar fyrir hnappa og sprettiglugga sem þurfa ekki að lesa niðurstöðuna samstundis. Samhliða köll deila sama Promise og hægt er að reyna aftur ef hleðslan mistekst.
- `preload(loader)`: `loader()` skilar Promise eða niðurstöðu eininguhleðslu sem hægt er að bíða eftir. `load()` skilar sameiginlegum hleðslu-Promise; ef hleðslan mistekst er skiljafylkið hreinsað svo hægt sé að reyna aftur næstu ferlið, og `peek()` skilar einingunni sem hleðslu hennar hefur verið lokið.
- `onIntent(el, load)`: Hlustar á atburðina `pointerenter`, `pointerdown` og `focus` á `el` og kallar `load()`; skilar falli sem afmáir hlustanirnar. Ef hleðslumistök koma upp við atburðinn eru þau hunsað, en hægt er enn að kalla `load()` aftur við formlega hleðslu og meðhöndla mistökin.
