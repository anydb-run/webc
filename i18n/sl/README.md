# WebC · Okvir spletnih komponent

Minimalistični, brezokvirni funkcionalni sistem spletnih komponent in orodna veriga za večjezično gradnjo statičnih spletišč.

Vsak modul ima lasten imenik z izvorno kodo, slogi, večjezičnimi izrazi in vstopno točko za predogled; iz njega se zgradi nativni ESM izdelek brez odvisnosti npm, ki ga je mogoče neposredno prenesti in spremeniti ali pa uvoziti prek spletnega naslova.

Na podlagi [oxc-parser](https://www.npmjs.com/package/oxc-parser) se v fazi prevoja preoblikujejo klici `$i18n`: med razvojem se izrazi jemljejo po imenu ključa, ob objavi po indeksu, preklop jezika pa na mestu osveži besedilo vmesnika.

## Hiter začetek

Namestite globalno orodje ukazne vrstice (pred tem namestite [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Inicializacija spletišča, ustvarjanje komponent, lokalni predogled, uvoz skupnih komponent po potrebi in gradnja statičnega spletišča:

```sh
# V delovnem prostoru inicializiraj novo spletno mesto (sočasno kloniraj/posodobi webc in skill ter samodejno ustvari relativne mehke povezave)
webc init my-site

# Ustvarjanje ogrodja za novo komponento
webc new Alert

# Zaženi predstavitveno spletišče ali predogled posamezne komponente (obisk http://127.0.0.1:3000)
webc dev
webc dev Copy

# Prenesi skupne komponente in njihove odvisnosti v ext/webc (package.json ostane nespremenjen)
webc add Copy Toast

# Gradnja samostojnega paketa komponent v dveh korakih (dist/dl za prenos izvorne kode, dist/pub za spletni uvoz in paket npm)
webc dl
webc pub

# Gradnja in predogled statičnega spletišča
webc site --preview
```

Izdelek gradnje drugega koraka lahko neposredno uvozite tudi v brskalniku ali sprednji kodi (komponente s čisto obliko se uvozijo izključno zaradi stranskih učinkov):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Ob razvoju v skladišču izvorne kode WebC:

```sh
bun i
bun dev
bun test
```

## Navigacija po dokumentaciji

Hitri začetek:

- [Ustvarjanje in razvoj spletišča](./start/init.md): namestitev orodij, inicializacija spletišča, naloge imenikov in lokalni razvojni ukazi
- [Nastavitev in ureditev dokumentacije spletišča](./start/site.md): usmerjanje v `site.nt`, razdelki v `index.nt` in `name.md` ter prepisovanje predlog
- [Ponovna uporaba komponent in upravljanje simboličnih povezav](./start/add.md): ponovna uporaba skupnih komponent in transitivnih odvisnosti prek simbolične povezave s `webc add`

Razvoj komponent:

- [Tok razvoja komponent](./guide/dev.md): štirinivojska arhitektura ponovne uporabe, ustvarjanje opore, pisanje logike in postopek sprejema
- [Slog in specifikacija brezšavnih komponent](./guide/styl.md): osnovni sistem `Lg`/`Bg`/`Btn`, preprečevanje konfliktov imen razredov in specifikacija tekočega stekla
- [Ustvarjanje predstav in odpravljanje napak](./guide/demo.md): predogled brez strežnika, večjezičnost po potrebi, tople posodobitve in kontrolni seznam v brskalniku
- [Večjezičnost v fazi prevoja in specifikacija dokumentacije](./guide/i18n.md): format izrazov, makro `$i18n`, posodabljanje dinamičnih virov podatkov in samodejni prevod s `webc tran`
- [Stran komponent](../../ui/): brskanje po vseh objavljenih modulih in interaktivnih predstavah v živo

Gradnja in sodelava:

- [Distribucija komponent v dveh korakih in spletni uvoz](./ship/pack.md): `webc dl`, `webc pub`, uvoz prek spletnega naslova in samostojni preizvod izrazov
- [Gradnja in razporejanje statičnega spletišča](./ship/deploy.md): trije načini `page`, `s3`, `app`, ustvarjanje indeksa in kontrolna točka pred poslatjem
- [Sodelovanje z umetno inteligenco in specifikacija Skill](./ship/skill.md): samodejni priključek `webc.skill`, seznam specifikacij in zaprta zanka sodelovanja

## Struktura paketov in imeniki

- [@webc.site/3d](../../pkg/3d/): stiskalec WGSL shaderjev, nalagalnik Rspack in orodje za validacijo WebGPU, podrobnejši opis glej [dokumentacijo orodij za 3D](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): opora, razhroščevanje, prevajanje, distribucija v dveh korakih, prenos komponent in ukazna vrstica za gradnjo spletišč, podrobnejši opis glej [dokumentacijo ukazne vrstice](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/): prevajalnik za sintaksno drevo `$i18n`, analizator odvisnosti in validator jezikovnih paketov `.nt`
- [@webc.site/pugc](../../pkg/pugc/): izomorfen prevajalnik Pug predlog, ki ustvarja HTML na strani strežnika in postopne DOM module na strani brskalnika
- [@webc.site/rsbuild](../../pkg/rsbuild/): vtičnik [Rsbuild](https://rsbuild.dev/) z integrirano validacijo Stylusa, generatorjem za bootstrap in preoblikovanjem `$i18n` ob prevoju
- [@webc.site/site](../../pkg/site/): pogon za statična spletišča in večjezično paketiranje na podlagi Pug in Markdown, podrobnejši opis glej [vmesnik za gradnjo spletišča](../../pkg/site/i18n/zh/README.md)

Naloge imenikov:

- `ui/<ime_modula>/`: vse prvorazredne module, ki jih je mogoče samostojno sklicati in prenesti; razdeljeni so v čista JS orodja (imenovanje lower camelCase), osnovni slogi (upper camelCase, vstopna točka za stranske učinke čisto slogovno) in interaktivne/odmerni/tridimenzionalne komponente (upper camelCase, z `demo/` in `i18n/<jezik>/`). Celoten seznam glej [stran komponent](../../ui/).
- `site/`: sestavna plast za predstavitveno spletišče; na podlagi [site.nt](../../site/site.nt) in Pug predlog sestavi okostje celotnega spletišča in interaktivne otoke.

## Specifikacija Skill za umetno inteligenco

Skupni standardizirani repozitorij `webc.skill` vsebuje prečiščena pravila za programske agente; izvedba `webc init my-site` ali zagon `bun i` v podrejenem spletnem mestu (kar sproži `webc hook install`) bo sočasno kloniral/posodobil nadrejene direktorije `../webc` in `../skill` ter samodejno ustvaril relativne mehke povezave. Celoten seznam standardov in postopkov sodelovanja je na voljo v [Sodelovanje z umetno inteligenco in standardi za Skill](./ship/skill.md), pred razvojem pa si lahko neposredno ogledate tudi [Hitri pregled vgrajenih komponent](../../skill/ls.md).

## Testiranje in preverjanje

V korenskem imeniku skladišča zaženite `bun test` in `bun run check`, ki pokrivajo preoblikovanje `$i18n` v fazi prevoja, ločitev meja odvisnosti, poganjalnik komponent brez glave, razlagalnik Markdown/MathML, gradnjo distribucije v dveh korakih in gradnjo statičnih spletišč. Podrobnosti o uporabi prevajanja in razporejanja glej [večjezičnost v fazi prevoja in specifikacija dokumentacije](./guide/i18n.md), [gradnjo in razporejanje statičnega spletišča](./ship/deploy.md) in [dokumentacijo ukazne vrstice](../../pkg/cli/i18n/zh/README.md).
