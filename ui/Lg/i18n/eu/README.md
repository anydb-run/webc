# Beira likidoaren oinarrizko materiala eta diseinu-tokens

Eskaintzen ditu gune oso baterako `:root` CSS-ko ikusmen- eta diseinu-aldagaien tokenak, baita `.Lg` beira likido gardenaren gainazal-klasea ere; ostalariak aldagaiak gainidaztuz gaia eta orrialdearen zabalera modu errazean pertsonalizatu dezake.

## Erabilera-adibideak

```js
const panel = $div('Lg')
```

## Barneko aldagaiak eta estiloak

- Kolore-tokenak: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Gainazaleko gradienteak eta izenburuen testura: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Diseinu- eta erritmo-tokenak: `--w-max` (kontainerraren gehieneko zabalera globala, lehenetsita `1360px`), `--inset-x` (kapsulen eta alboko menuaren barne-hutsune optikoa, `21px`), `--pad-x` (mahaigainean `24px` / mugikorrean `16px`), `--sp-sec` (kapitulu-izenburuen goiko hutsunea, `16px` / mugikorrean `14px`), `--nav-top` (goian itsatsitako alboko menuaren goiko desplazamendua, `68px`; `:root.NavHide` tolestuta dagoenean automatikoki `16px`-ra aldatzen da)
- Estilo-klasea `.Lg`: beira matte erdi-iragazkorren atzealdea, ertz mehea eta goiko barruko distira
