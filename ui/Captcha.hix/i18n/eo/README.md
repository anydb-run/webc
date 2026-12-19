# Integri kontrolkodon por hix-petoj

La Rust-fundamenta sistemo de [hix](https://crates.io/crates/hix) uzas [hix_captcha](https://crates.io/crates/hix_captcha) por trakti kontrolkodajn petojn kaj [captcha_verify](https://crates.io/crates/captcha_verify) por demando kaj verifiko. La antaŭflanko plenumas `webc add Captcha.hix`, kiu samtempe instalas la kontrolkodan komponanton kaj la retajn dependaĵojn.

## Loka demonstrado

En la katalogo `demo` de la Hix-repozitorio plenumu `./build.sh`, poste `PORT=18762 ./target/debug/hix_demo`. La interaga demonstrado ĉi tie akiras realan demandon per `POST /captcha` kaj montras la grandecon de la demanbobildo kaj la WebP-grandecon. Post kiam ĉiuj punktoj estas markitaj, ĝi vokas `todo.verify`, kiu estas kontrolata de Rust. Erara respondo donas novan demandon; la taskaj datumoj restas senŝanĝaj.

Se vi volas nur provi ĝin en retumilo, malfermu la senretan demonstradon de [Captcha](https://webc.site/zh/ui/Captcha).

## Defaŭlta agordo por la tuta retejo

Post kiam oni rulumas `webc add api`, oni alvokas [init(url)](https://webc.site/zh/ui/api). `ui/Captcha.hix/default.js` jam ligis la kaptĉifan pop-upon. Ĝi respondecas nur por agordi la demando-akiran funkcion; la adaptanto redonas la respondon al la originala RPC.

Postuloj, kiuj bezonas kontrolon, viciĝas sinsekve. Nur kiam venas la vico de la aktuala postulo, la pop-up malfermiĝas kaj la kaptĉifa komponanto ŝargiĝas; dum tio montriĝas `Load`. Post nuligo de la postulo aŭ post forlogiĝo de la retejo, ne plu montiĝas nevalida kaptĉifo.

## Indiue aktivigi kaptĉifon

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Personigi la demando-akiron

Redaktu `ui/Captcha.hix/default.js`. `init(fetchChallenge)` registras la demando-akiran funkcion kaj redonas nefunkcigan funkcion. La defaŭlta `load(signal)` ricevas `AbortSignal` kaj redonas `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Fluanta-luma punktoelekto

Defaŭlte ĉiu demando havas unu rondon. La komponanto rekte transdonas al la retumilo la animacian WebP-bildon resenditan de la servilo por ludi, kaj montras tri indikajn ikonojn sinsekve. Post kiam la uzanto elektis ĉiujn punktojn, la adaptanto kodas la demando-identigilon kaj la koordinatojn de la originala bildo kiel respondon, kaj provos denove la aktualan alvokon. Ŝanĝo de demando liberigas la provizorajn adresojn de la antaŭa animacio kaj indika bildo.

## Rezultoj de demando-akiro kaj sendado

- La respondkorpo de `POST /captcha` estas la binara demando en formato hix. La adaptanto malkodas ĝin al `[seed, round_li, width, height]` kaj transdonas ĝin al [Captcha](https://webc.site/zh/ui/Captcha). Eraro estas ĵetata, kiam la postulo malsukcesas.
- `send(answer)` provos denove la originalan RPC per la kodita respondo. Kiam kaptĉifo denove aperas, ĝi redonas la demando-bajtojn; vaka bajta vektoro indikas, ke necesas reakiri demandon. Redono de `true` signifas, ke la kaptĉifa fluo finiĝis; la komerca rezulto aŭ eraro de la originala RPC ankoraŭ riceviĝas de la originala alvokanto.
- Kiam la unua kadro de ordinara aŭ fluanta postulo ricevas `STATE_CAPTCHA`, pop-up aŭtomate aperas. Jam ekzistanta demando montriĝas rekte; postulo al `POST https://api.example.com/v1/captcha` faratas nur kiam demando mankas aŭ oni alklakas refreŝigon.
- La kliento aparte ripetas la originalan vokon kaj skribas la respondon en `extra_li` de la petokorpo, kun la tipo `EXTRA_CAPTCHA_ANSWER`. La respondo estas uzata rekte en binara formo; la aliaj etendaĵoj restas nesanĝitaj. Post erara respondo, la sama pop-upo prezentas novan demandon. Kiam necesas unue validigi antaŭ ol sendi la negoco-peton, voku `reqCap` aŭ `streamCap`.
- Pluraj petoj sinsekve malfermas pop-upojn, kaj ĉiu sendas sian respondon. Kiam pop-upo estas fermita, la korespondanta peto finiĝas per `AbortError`. Antaŭ ol ŝanĝi la retejon, voku `unset()` por fermi la pop-upon, nuligi la atendovicon kaj forigi la agordon.
