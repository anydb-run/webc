# Grundläggande material och design-tokens för flytande glas

Tillhandahåller enhetliga `:root`-CSS-tokens för visuell utformning och layout på hela webbplatsen samt ytklassen `.Lg` för halvtransparent flytande glas, med stöd för att värdsystemet skriver över variabler för att anpassa tema och sidbredd med ett klick.

## Viktiga punkter för anslutning

Importera `./ui/Lg/_.js` i den komponent där glasmaterialet används. Lägg till klassen `Lg` direkt på behållaren, eller referera till följande variabler i komponentens stil. Överskrivning av temat görs på motsvarande behållare; inga JavaScript-callbacks behöver registreras.

## Användningsexempel

```js
const panel = $div('Lg')
```

## Allmänna ikoner

Använd `mask-image` för att referera till `--ico-chevron` (vecklad pil), `--ico-check` (bock) eller `--ico-clear` (cirkulär rensning), och använd `currentColor` så att ikonen följer textfärgen. Den vecklade pilen pekar åt höger som standard. Ange `scale var(--ico-forward-x) 1` för framåt och `scale var(--ico-back-x) 1` för tillbaka. Riktningen följer den närmaste behållaren med `dir="rtl"` eller `dir="ltr"`.

## Inbyggda variabler och stilar

- Färgtokens: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Ytans övergångar och titlarnas textur: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head` samt de enhetligt definierade återanvändbara gradienterna `--bg-ctl` (glasliknande yta för knappar/väljare), `--bg-err` (varningsröd), `--bg-hint` (svag nyans av primärfärgen), `--bg-lift`/`--bg-lift-hot` (ljus upphöjd yta och hovringstillstånd) samt `--bg-code` (kodbakgrund); komponenterna refererar direkt till `var(--bg-*)` och skriver inte längre egna fallback-gradienter
- Layout- och rytmtokens: `--w-max` (global maximal behållarbredd, standard `1360px`), `--pad-x` (skrivbord `24px` / mobil `16px`), `--sp-sec` (övre marginal för avsnittstitlar `16px` / mobil `14px`), `--nav-top` (övre offset för fäst sidopanel `68px`, växlar automatiskt till `16px` i ihopfälld läge via `:root.NavHide`)
- `.Lg` ger en halvtransparent mattglasbakgrund, tunn ram och ljus höjdpunkt överst.
- `.LgPanel` ger ram, skugga och storleksbegränsning för nedrullningsöverlägget. `.LgOption` använder Flex för att justera optionens namn och hjälptext i separata kolumner.
- `.LgEllipsis` visar ensradig text som överskrider den tillgängliga bredden som en ellips. När den placeras i en nästlad Flex-behållare, ange `min-width: 0` på den föräldraledd som ska krympas.
