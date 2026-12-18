# Ladda ordboken vid behov och uppdatera komponenten på plats vid språkbyte

Komponenter prenumererar på texter via `$i18n`. Flera komponenter delar det aktuella språket, och flikar från samma ursprung synkroniseras via `BroadcastChannel`. Om en språkvalsknapp behövs, använd den tillsammans med [I18n](../../../I18n/i18n/zh/README.md).

## Byt språk

WebC-webbplatser och fristående förhandsvisningar initieras automatiskt. När du bygger en applikation själv, ställ in språklistan och ursprungsspråket innan komponenter monteras. Om den tredje parametern utelämnas detekterar `init` automatiskt det initiala språket.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- När applikationen avslutas, anropa först `un()` för att avbryta din prenumeration, därefter `unLang()` för att stänga kanalen mellan flikar, rensa cachen och stoppa ordboksbindningen. Vid upprepad initiering stänger inte den gamla rensningsfunktionen den nya instansen.
- `init(lang_li, source, initial?)`: Ställer in listan över tillgängliga språk och ursprungsspråket. Om `initial` utelämnas detekteras den automatiskt. Returnerar en rensningsfunktion. Anrop utan parametrar stoppar avlyssningen, stänger kanalen och rensar cachen.
- `LANG` och `LANG_LI` är respektive det aktuella språket och listan över tillgängliga språk.
- `langDetect(lang_li, source, candidate?)` matchar i tur och ordning det angivna språket, lokal lagring och webbläsarens inställningar, och faller till sist tillbaka på ursprungsspråket eller det första språket i listan.
- `onLang(fn)` anropas omedelbart en gång om ett språk redan är tillgängligt. Vid avregistrering anropas den returnerade `un()`.
- `setLang(code)` uppdaterar det aktuella språket och meddelar prenumeranterna. Att ställa in samma språk igen orsakar ingen uppdatering.

## Komponenttexter

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` måste bearbetas av WebC-kompilatorn. Callbackens parametrar motsvarar nycklarna i komponentens ursprungsspråksfil `_.nt`. Vid avregistrering anropas `un()`. Under körning ignoreras gamla anrop som returneras före språkbyte eller efter avregistrering. Om det aktuella anropet misslyckas behålls den visade texten, felet skrivs till konsolen och den misslyckade cachen rensas. Vid nästa laddning av språket kan anropet göras på nytt. Komponenter som installeras direkt eller importeras från CDN är redan kompilerade.

## Laddningsmetoder

- För hela webbplatsen används `setPacks(prefix, hash_li)`, där `hash_li` följer samma ordning som språklistan. `setProdLoad(load)` registrerar en anpassad laddare; `load(code)` returnerar ett Promise som upplöses till en tvådimensionell array ordnad efter komponentnummer, där varje komponents termer följer kompilationsordningen. Ny registrering rensar webbplatsens cache för språkpaket.
- `langWait(code)` förhandsladdar webbplatsens språkpaket. Den läser cachen baserat på språkmatchningen och kastar ett fel vid misslyckad laddning. I utvecklingsläge importeras `devWait(comp_key, code)` från `$i18n/dev.js` för att förhandsladda en enskild komponents ordbok.
- `i18nReg(comp_id, apply)` prenumererar på webbplatsens ordbok, `i18nComp(meta_url, source, lang_li, base_rel, apply)` prenumererar på en fristående komponents ordbok, och `i18nDemo(source, lang_li, prefix, hash_li, apply)` prenumererar på en online-demos ordbok. Alla tre returnerar en rensningsfunktion, och `apply` tar emot en array eller ett objekt med termer för den aktuella komponenten.
- `@webc.site/ui/$i18n/dev.js` exporterar även `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` och `devWatch(path, refresh = i18nDevDrop)`. `devWatch` returnerar en stoppfunktion som automatiskt stänger händelseflödet när sidan döljs. Komponentkällkoden använder enhetligt `$i18n`; utvecklingskompilatorn väljer automatiskt utvecklingsingången, medan nedladdnings- och CDN-versionerna inte innehåller logik för hetuppdatering.
