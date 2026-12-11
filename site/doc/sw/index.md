# WebC

Vipengele vya Web vya kifunctionali kilichobanwa, mfumo wa lugha nyingi wa wakati wa kucompile usio na gharama za wakati wa utekelezaji, pamoja na injini ya tovuti nyingi za HTML tuli + visiwa vinavyobadilika.

## Muundo wa msingi

- Kutotegemea fremu yoyote wakati wa utekelezaji: vipengele huhamisha tu kitendakazi safi `(dom, ...args) => unmount`, na kuendesha DOM asilia moja kwa moja kupitia primitives laini za `$`
- Makro ya `$i18n` ya wakati wa kucompile: katika hatua ya kujenga, maandishi ya lugha nyingi hucompilewa moja kwa moja kuwa nafasi za nambari na vifurushi vya lugha vilivyogawanywa kwa mahitaji visivyo na gharama za closures zilizotawanyika
- Mnyororo wa usambazaji usio na utegemezi: `webc dl` na `webc pub` huzalisha msimbo chanzo wa vipengele ambao hauhitaji usakinishaji wa npm, unaweza kuingizwa moja kwa moja kupitia URL ya ESM ya kivinjari au kunakiliwa na kutumika kienyeji
- Tuli kwanza, visiwa vinavyobadilika (SSG + Islands): hati za msingi, urambazaji, orodha ya vipengele na MathML ya fomula hutolewa moja kwa moja kama HTML kamili yenye maana wakati wa kujenga; utafutaji, kubadilisha lugha, kunakili msimbo na sanduku la vipengele huimarishwa hatua kwa hatua na visiwa vyepesi

> [!TIP]
> Endesha `bun dev` kwenye terminal ili kuonyesha tovuti hii moja kwa moja kwenye `http://127.0.0.1:3000`; inasaidia uhuishaji wa papo hapo wa `.md`, `.pug` na `.nt`.

## Kuanza haraka

```sh
bun dev
bun site --ext .html --preview
```
