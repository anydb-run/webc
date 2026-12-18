# Beira likidoaren oinarrizko materiala eta diseinu-tokens

Eskaintzen ditu gune oso baterako `:root` CSS-ko ikusmen- eta diseinu-aldagaien tokenak, baita `.Lg` beira likido gardenaren gainazal-klasea ere; ostalariak aldagaiak gainidaztuz gaia eta orrialdearen zabalera modu errazean pertsonalizatu dezake.

## Erabilera-adibideak

```js
const panel = $div('Lg')
```

## Barneko aldagaiak eta estiloak

- Kolore-tokenak: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Gainazaleko gradienteak eta izenburuen testura: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, eta berdin definitutako gradiente berrerabilgarriak: `--bg-ctl` (botoien/aukeratzaileen beira-gainazala), `--bg-err` (larrialdiko gorria), `--bg-hint` (gaiaren kolorearen tonu arina), `--bg-lift`/`--bg-lift-hot` (kolore argiko gainazal altxatua eta gainean egonda), `--bg-code` (kodearen atzealdea); osagaiek zuzenean erabiltzen dute `var(--bg-*)`, eta ez dute bakoitzak bere lehenesteko gradientea idatzi behar.
- Diseinuaren eta erritmoaren tokenak: `--w-max` (globalki edukiontzirik zabalena, lehenetsita `1360px`), `--pad-x` (mahaigainean `24px` / mugikorrean `16px`), `--sp-sec` (kapituluen izenburuen goiko hutsunea `16px` / mugikorrean `14px`), `--nav-top` (goian finkatutako alboko menuaren goiko desplazamendua `68px`; `:root.NavHide` egoera itxian automatikoki `16px`-ra aldatzen da).
- Estilo-klasea `.Lg`: beira matte erdi-iragazkorren atzealdea, ertz mehea eta goiko barruko distira
