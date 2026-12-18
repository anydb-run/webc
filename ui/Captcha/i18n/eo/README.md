# Plurĉefa binara punktoselekta konfirmilo

Alklaka captcha-komponanto bazita sur la duuma kodada protokolo de `@i18n.site/icode`, kun enkonstruita elpreno de defioj per `POST /captcha`, samloka refreŝigo post malsukceso, tujŝanĝo inter lingvoj kaj FIFO seria atendovico de ŝprucfenestroj, adaptita al la servilflanka captcha-interprogramaro de la framo `hix` kaj al proaktiva kontrolado per `reqCap`.

- Muntado: `Captcha(dom, onSubmit, opt_li?)` redonas demuntan funkcion. Ĝi akiras `Challenge`-kadron per `POST`-peto al `CAP_PATH` (defaŭlte `/captcha`); post fino de la alklakado, ĝi kodas `(Seed, Vec<(u16, u16)>)` kaj vokas `onSubmit(frame, signal)`: ĉe redono de `Uint8Array` ĝi refreŝigas la defion samloke, ĉe `false` ĝi reelprenas la defion, kaj ĉe `true` aŭ `undefined` ĝi eniras finitan staton kaj ekigas `CAP_DONE`
- Ŝprucfenestro: `captchaOpen(onSubmit, opt_li?)` rulas captcha-n en vitreca ŝprucfenestro kaj pasigas `onSubmit`; ĝi redonas `true` post fino, kaj `undefined` ĉe fermo de la ŝprucfenestro aŭ ĉesigo per ekstera `CAP_SIGNAL`
- Integriĝo: `captchaSolver(opt_li?)` redonas `[handler, abort]` — FIFO-n serian ŝprucfenestran traktilon; `captchaSolve` estas la defaŭlta instanco, rekte transdonebla al `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Kiam pluraj CAPTCHA-petoj estas samtempe ekigitaj, la ŝprucfenestroj aperas unu post la alia laŭ la principo «unue veninta, unue servata»; voko atendanta en la vico, ĉesigita de `AbortSignal`, tuj eliras sen interrompi la nunan ŝprucfenestron; ĉesigi la nunan aktivan vokon aŭ fermi la ŝprucfenestron tuj transirigas al la sekva atendanta ero
- Kodado kaj malkodado: `js/codec.js` reuzas `@i18n.site/icode` kaj eksportas `challengeDecode` kaj `clickEncode`; koordinatoj estas transdonataj rekte kiel nombraj tabeloj

## Konstantoj de opcioj (`[[ŝlosilo, valoro], ...]`)

- `CAP_PATH`：la `POST`-vojo aŭ adreso por akiri la defian kadron, defaŭlte `/captcha`
- `CAP_CHALLENGE`：opcia antaŭŝarĝita binara defia kadro de tipo `Uint8Array`; se analizado malsukcesas, aŭtomate reveniĝas al `CAP_PATH`
- `CAP_DOM`：opcia inga DOM-nodo por muntado de la ŝprucfenestro
- `CAP_SIGNAL`：opcia `AbortSignal`; ĉe interrompo ĝi fermas la ŝprucfenestron kaj nuligas la daŭrantajn petojn
- `CAP_DONE`：opcia fina revokfunkcio, lanĉata post finiĝo de la montro de la sukcesa stato
- `SOLVER_FN` / `SOLVER_ABORT`：indeksaj konstantoj por la tuplo redonata de `captchaSolver()`
