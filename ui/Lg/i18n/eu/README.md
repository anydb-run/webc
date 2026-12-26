# Beira likidoaren oinarrizko materiala eta diseinu-tokens

Eskaintzen ditu gune oso baterako `:root` CSS-ko ikusmen- eta diseinu-aldagaien tokenak, baita `.Lg` beira likido gardenaren gainazal-klasea ere; ostalariak aldagaiak gainidaztuz gaia eta orrialdearen zabalera modu errazean pertsonalizatu dezake.

## Sarrera-puntu nagusiak

Beira-materiala duten osagaien sarrerako fitxategian, inportatu `./ui/Lg/_.js`. Edukiontzia zuzenean `Lg` klasera gehitu, edo osagaiaren estiloetan beheko aldagaiak aipatu. Gaiaren gainidazketa dagokion edukiontzian kokatu; ez da JavaScripteko itzulerak erregistratu behar.

## Erabilera-adibideak

```js
const panel = $div('Lg')
```

## Ikono orokorrak

Erabili `mask-image` bidez `--ico-chevron` (gezi kurbatua), `--ico-check` (egia-marka) edo `--ico-clear` (biribil garbitzailea) ikonoak, eta `currentColor` erabili testuaren kolorearekin bat etortzeko. Gezi kurbatuak eskuinerantz begira dago lehenetsita. `scale var(--ico-forward-x) 1` ezarriz gero, aurrera esan nahi du; `scale var(--ico-back-x) 1` ezarriz gero, atzera esan nahi du. Norabidea hurbileko `dir="rtl"` edo `dir="ltr"` edukiontzia jarraitzen du.

## Barneko aldagaiak eta estiloak

- Kolore-tokenak: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Gainazaleko gradienteak eta izenburuen testura: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, eta berdin definitutako gradiente berrerabilgarriak: `--bg-ctl` (botoien/aukeratzaileen beira-gainazala), `--bg-err` (larrialdiko gorria), `--bg-hint` (gaiaren kolorearen tonu arina), `--bg-lift`/`--bg-lift-hot` (kolore argiko gainazal altxatua eta gainean egonda), `--bg-code` (kodearen atzealdea); osagaiek zuzenean erabiltzen dute `var(--bg-*)`, eta ez dute bakoitzak bere lehenesteko gradientea idatzi behar.
- Diseinuaren eta erritmoaren tokenak: `--w-max` (globalki edukiontzirik zabalena, lehenetsita `1360px`), `--pad-x` (mahaigainean `24px` / mugikorrean `16px`), `--sp-sec` (kapituluen izenburuen goiko hutsunea `16px` / mugikorrean `14px`), `--nav-top` (goian finkatutako alboko menuaren goiko desplazamendua `68px`; `:root.NavHide` egoera itxian automatikoki `16px`-ra aldatzen da).
- `.Lg`-k beira lausoaren itxurako atzealde garden-ilerikoa, ertz mehea eta goiko distira eskaintzen ditu.
- `.LgPanel`-k beheranzko panel flotantearen ertzak, itzalak eta ikus-eremuaren tamaina-mugak eskaintzen ditu. `.LgOption`-ek Flex erabiltzen ditu aukeren izenak eta testu osagarria zutabetan lerrokatzeko.
- `.LgEllipsis`-k erabilgarri dagoen zabalera gainditzen duen lerro bakarreko testua puntuekin erakusten du. Flex edukiontzian barrututa badago, uzkurtu behar duen gurasoari `min-width: 0` ezarri.
