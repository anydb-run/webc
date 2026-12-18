# Vícekolový binární captcha s výběrem bodů

Komponenta pro výběrovou captcha založená na binárním kódovacím protokolu `@i18n.site/icode` s vestavěným načítáním výzvy přes `POST /captcha`, obnovováním na místě při selhání, reálným přepínáním jazyků a FIFO frontou sériových vyskakovacích oken. Kompatibilní se serverovým middlewarem pro captcha ve frameworku `hix` a s aktivním ověřováním `reqCap`.

- Připojení: `Captcha(dom, onSubmit, opt_li?)` vrací funkci pro odpojení. Pomocí požadavku `POST` na `CAP_PATH` (výchozí `/captcha`) se získá rámec `Challenge`; po dokončení kliknutí se zakóduje `(Seed, Vec<(u16, u16)>)` a zavolá se `onSubmit(frame, signal)`: při návratu `Uint8Array` se výzva obnoví na místě, při návratu `false` se výzva načte znovu, při návratu `true` nebo `undefined` se přejde do dokončeného stavu a spustí se `CAP_DONE`
- Vyskakovací okno: `captchaOpen(onSubmit, opt_li?)` spustí captcha ve skleněném vyskakovacím okně a předá `onSubmit` dál; po dokončení vrátí `true`, po zavření okna nebo přerušení externím `CAP_SIGNAL` vrátí `undefined`
- Integrace: `captchaSolver(opt_li?)` vrací `[handler, abort]` – FIFO procesor sériových vyskakovacích oken; `captchaSolve` je výchozí instance, kterou lze přímo předat do `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Při souběžném spuštění více požadavků na captcha se okna zobrazují postupně v pořadí FIFO; pokud je čekající volání ve frontě přerušeno pomocí `AbortSignal`, okamžitě se ukončí, aniž by narušilo aktuální okno. Přerušení aktuálního aktivního volání nebo zavření okna přepne na další čekající položku
- Kódování a dekódování: `js/codec.js` znovu využívá `@i18n.site/icode` a exportuje `challengeDecode` a `clickEncode`; souřadnice se předávají přímo jako pole čísel

## Konstanty možností (`[[klíč, hodnota], ...]`)

- `CAP_PATH`: Cesta nebo adresa pro získání rámce výzvy pomocí `POST`, výchozí `/captcha`
- `CAP_CHALLENGE`: Volitelný předem načtený binární rámec výzvy typu `Uint8Array`; při selhání analýzy se automaticky přepne na `CAP_PATH`
- `CAP_DOM`: Volitelný uzel kontejneru pro připojení vyskakovacího okna
- `CAP_SIGNAL`: Volitelný `AbortSignal`; při přerušení zavře vyskakovací okno a zruší probíhající požadavky
- `CAP_DONE`: Volitelný zpětný volací mechanismus pro dokončení, který se spustí po skončení zobrazení stavu úspěchu
- `SOLVER_FN` / `SOLVER_ABORT`: Konstanty indexů vracené tuple z `captchaSolver()`
