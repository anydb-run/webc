# @webc.site/cli

Orodje za ukazno vrstico `webc`, za generiranje skeleta komponent, razhroščevanje s toplim osveževanjem, dvakoračno gradnjo samostojnih Web komponent, sinhronizacijo komponent prek simbojskih povezav na podlagi Git in relativnih poti, kompilacijo večjezičnih prevodov ter gradnjo statičnih predstavitev spletnih mest.

Skript za izdelavo prek `@webc.site/site` uporablja vmesnik spletnega mesta. Nastavitve pregleda projekta se uvozijo iz `@webc.site/cli/knip.js`.

## Namestitev

Namestitev globalnega orodja za ukazno vrstico (predhodno namestitev [Bun](https://bun.sh/) je obvezna):

```sh
bun i -g @webc.site/cli
```

## Uporaba

Ustvarjanje in predogled posamezne komponente ali celotne prikazne strani:

```sh
# Generira komponento, sloge, termine in predloge za demontro v mapi ui/Alert
webc new Alert

# Zagon razvojnega strežnika celotne prikazne strani
webc dev

# Zaženi strežnik za odpravljanje napak ene komponente
webc dev Copy
```

Dvakoračno gradnjo samostojnih komponent ali sinhronizacijo komponent s simbojsko povezavo iz skladišča `webc` v nadrejenem direktoriju.

```sh
# Prvi korak: prevedite ui/ v prenosljive komponente, ki so berljive, uporabljajo relativne poti in ohranjajo potrebne zunanje odvisnosti (dist/dl)
webc dl

# Druga stopnja: Generiranje stisnjenih in za spletni URL uvoz pripravljenih izdelkov za objavo na CDN/npm iz dist/dl (dist/pub)
webc pub

# Kloniraj ali posodobi ../webc v nadrejenem direktoriju, preglej sklicevanja projekta in ustvari simbojske povezave za komponente ter njihove transitive odvisnosti v ext/webc
webc add

# Eksplicitno ustvari simbojsko povezavo za določeno komponento ali preskoči git pull in ponovno uporabi lokalno skladišče
webc add Copy --no-pull
```

Prevodi in zgradi razstavno stran ali jezikovni paket:

```sh
# Preverjanje sintakse .nt in izvajanje inkrementalnega prevoda prek @i18n.site/sdk
webc tran

# Prevedi izključno jezikovne pakete v dist/i18n
webc i18n

# Izdelajte in predogledajte statično spletno mesto
webc site --preview
```

## Parametri ukazne vrstice

### Ustvarite spletno mesto

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Z `--local /path/to/webc` povežete lokalni paket orodij. Komponente so prek mehkih povezav povezane z isto izvorno kodo; v načinu brez povezave izvedite `bun run add --no-pull`. Če potrebujete seznam komponent in podrobnostne strani, dodajte `ui` v `--pages`. Nove komponente so privzeto osnutki, ki jih lahko najprej odpravljate z `webc dev Alert`.

### `new <name>`

Prva črka določi vrsto ogrodja. Obstoječi imeniki se ne prepišejo.

- `webc new motionCurve` uporablja imenovanje v obliki malega camelCase in generira čisti skriptni vnos `_.js` ter odloženo objavo `i18n/<from>/README.md`.
- `webc new Alert` uporablja imenovanje v obliki velikega camelCase in generira vnos komponente, slog, dokumentacijo, glosarni vnos komponente in samostojno demonstracijo.

- `<name>`: Obvezni prostorski parameter, ime komponente
- `--ui-dir`: Koren mape knjižnice komponent, privzeto `ui`
- `--from`：izvorni jezik; privzeto se uporabi `from` spletnega mesta, če ni konfiguriran, pa `zh`
- `--cat`：Napiše ime kategorije v `site/compGroup.js`. Privzeto se orodja v obliki camelCase uvrstijo v `cat_js`, komponente v obliki PascalCase pa v `cat_ui`. Adapterji `.api` sledijo komponenti z enakim imenom.

### `check`

`webc check` in hook za oddajo skupaj uporabljata preverjanje enot sloga, pravil kodiranja, odvisnosti komponent, mehkih povezav in Knip. Predstavitveno spletno mesto komponent preverja, ali javne komponente in njihovi prikazi odvisujejo od osnutkov. Pri ustvarjanju in preverjanju komponent se v obeh primerih bere polje `GROUP_LI` v `site/compGroup.js`; imena v pripombah se ne štejejo za registrirana.

- `import-cycle` izpiše zanke, ki nastanejo zaradi statičnih uvozov in ponovnih izvozov. Dinamični uvozi, klici `require` ter viri, ki se berejo po prvotnem besedilu ali naslovu, se pri presoji ne upoštevajo.
- `import-layer` označuje reference med plasti. Komponente ne smejo sklicevati na spletno mesto, zaledni sistem ali orodja za gradnjo; spletno mesto ne sme neposredno sklicevati na zaledni sistem; knjižnice orodij pa ne smejo sklicevati na projekte spletnega mesta ali zaledni sistem. Te meje veljajo tudi za dinamične uvoze.

`knip.config.js` v korenskem imeniku projekta uvaža skupno konfiguracijo iz `@webc.site/cli/knip.js`. `siteKnip(import.meta.dirname)` registrira dejansko obstoječe vhodne točke gradnje in poglede, ki jih omogočajo poti. Knip prepozna teste prek `bun test` v `package.json`. Šele ko je prikaz komponent omogočen, se komponente in vhodne točke predstavitev uvrstijo med samostojne module. Pomožne funkcije morajo še vedno imeti dejanske klicatelje.

### `dev [comp]`

Zaženite izolirani način odpravljanja napak za posamezno komponento ali razvojni strežnik mesta za prikaz. Če ni podan `--from`, se uporabi izvorni jezik spletnega mesta; za samostojno knjižnico komponent je privzeti jezik `zh`.

- `[comp]`: Neobvezno ime komponente, če je izpuščeno, se zažene prikazna storitev celotne strani
- `--ui-dir`: Koren mape knjižnice komponent, privzeto `ui`
- `--site-dir`: Mapa izvorne kode prikazne strani, privzeto `site`
- `--conf, -c`: pot do konfiguračne datoteke spletne strani, privzeto išče v `<site-dir>/site.nt`
- `--from`：izvorni jezik; privzeto se uporabi `from` spletnega mesta, če ni konfiguriran, pa `zh`
- `--port`: vrata za spletno odpravljanje napak, privzeto `3000`
- `--host`: Naslov poslušajočega gostitelja, privzeto `127.0.0.1`

### `dl`

Status objave se določi na podlagi `i18n/<from>/README.md` v izvornem jeziku. Komponente z `publish: false` niso vključene v prenosni paket. Če javna komponenta neposredno ali posredno odvisuje od osnutka, ukaz pred čiščenjem izhodne mape izpiše napako in seznam verige odvisnosti.

Objavljive komponente prevedite v berljive, samostojne imenike ESM, ki ohranjajo potrebne zunanje odvisnosti (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, skupni poganjalnik `_/` in `manifest.json`).

- `--ui-dir`: Koren mape knjižnice komponent, privzeto `ui`
- `--from`：izvorni jezik; privzeto se uporabi `from` spletnega mesta, če ni konfiguriran, pa `zh`
- `--out`: Izhodna mapa, privzeto `dist/dl`
- `--tran`: Pred gradnjo izvajanje inkrementalnega prevoda `tran`, privzeto `false`

### `pub`

Prenosni paket se bere po imenih datotek in povzetkih iz `dl/manifest.json`, pri čemer se datoteke zunaj seznama prezrejo. Če datoteka manjka, je pot neveljavna ali se povzetek ne ujema, postopek se prekine. Ustvari se dvonivojski paket za objavo z root direktorijem, ki vsebuje stisnjeni `<Comp>.js` (z vstavljeno CSS, odstranjenimi podvojenki in razdeljenimi `svg/<hash>.js` ter direktorijem za posamezno komponento `i18n/<Comp>/<lang>.js`), ter poddirektorij `dl/`.

- `--dl`: Izhodna mapa gradnje prve stopnje, privzeto `dist/dl`
- `--out`: Izhodna mapa publikacijskega paketa, privzeto `dist/pub`
- `--name`: Ime paketa v generiranem `package.json`, privzeto `@webc.site/ui`
- `--ver`: Določitev verzije paketa, če je izpuščeno, se prebere iz `package.json` v tekoči delovni mapi ali se uporabi `0.1.0`

### `add [comp..]`

V nadrejenem imeniku gostiteljskega projekta samodejno klonira ali hitro napreduje pri pridobivanju repozitorija `webc` (privzeto `../webc`), pregleda izvorno kodo projekta, konfigurirane sloge in omogočene vgrajene poglede ter potrebne komponente in njihove prenesene odvisnosti z relativnimi potmi mehko poveže v imenik `ext` v `site.nt`. Pri čiščenju mehkih povezav se uporabi isti nabor vhodnih točk. Če so v delovnem območju neposlane spremembe, se pridobivanje preskoči. Neuspešno pridobivanje prijavi napako; z `--no-pull` lahko izrecno izberete lokalno kopijo.

- `[comp..]`: izbirni parameter položaja; ko je izpuščen, se sklicevanja projekta samodejno pregledajo, ko je naveden, se simbojske povezave ustvarijo za določeno komponento in njene transitive odvisnosti
- `--ext, --out`：ciljni imenik, ki nadomesti `ext` spletnega mesta; če ni konfiguriran, se uporabi `ext/webc`
- `--from`: neposredno določi lokalni `ui` direktorij, preskoči `git clone` in `git pull`
- `--repo`: Git naslov skladišča `webc` za kloniranje, privzeto `https://atomgit.com/anydb/webc.git`
- `--site-dir`: direktorij konfiguracije spletnega mesta in vstopne točke za pregledovanje omogočenih vgrajenih pogledov, privzeto `site`
- `--pull` / `--no-pull`: ali izvesti `git pull`, kadar skladišče `webc` že obstaja v nadrejenem direktoriju, privzeto `true`
- `--list`: izpiše simbojsko povezane komponente in njihov status
- `--check`: preveri, ali obstajajo viseče, napačne ali konfliktne simbojske povezave; ob nepravilnosti konča z neničelnim izstopnim statusom
- `--prune`: očisti simbojske povezave, ki jih izvorne kode projekta ali transitive odvisnosti ne sklicujejo več

Komponente z večjezično podporo prek relativnega uvoza odvisujejo od `$i18n/_.js`. `webc dl` kompilira vhodno točko komponente, pomožne JS module, sklicovane iz vhodne točke, ter makro `$i18n` v `default.js`. `webc add` samodejno poveže ta modul in njegove transitive odvisnosti; za samostojno povezavo uporabite `webc add '$i18n'`; po objavi na CDN ustreza `$i18n.js`.

### `site [mode]`

Za izbiro načina gradnje uporabite `webc site app`, `webc site page` ali `webc site s3`. Če je izpuščeno, se gradi `page`. V skladišču namesto `webc site` lahko uporabite `bun site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- `app` je primeren za mobilni WebView. Vstopna točka uporablja rute v obliki `#/zh/doc/dev`. Podatki strani, demonstracije, termini in odvisnosti kode so vključeni v en JS. Slogi so vgrajeni v paket in uporabljajo sistemsko pisavo. Poslovni vmesniki zagotavlja še vedno aplikacija.
- `page` celotno mapo `page/` namesti v korenski direktorij spletišča. Strežnik mora `/zh/doc/dev` preslikati v `/zh/doc/dev.html`. Notranje povezave na spletišču po potrebi naložijo JSON. Ohranijo se strani 404, RSS, zemljevid spletišča in ikone. Paket komponent `/c/` se ustvari le, če so omogočene komponente in obstajajo komponente, ki jih je mogoče objaviti.
- `s3` se ustvarja samo v pomnilniku. Domena virov zagotavlja vire z hashi in vsebino datotek `<hash>.md`, glavno spletno mesto pa zagotavlja spletne strani, kazalo in zemljevid spletnega mesta. Domena virov mora omogočati dostop z glavnega spletnega mesta prek protokola CORS. Za začetno stran se uporablja `index.html`, za druge strani pa neposredno ključi objektov, kot so `zh` in `zh/doc/dev`. Stara povezava `/zh/` se s 301 preusmeri na `/zh`, pri čemer se ohranijo parametri poizvedbe.

Oba spletna načina v korenski imenik spletnega mesta objavita [llms.txt](https://llmstxt.org/) in `sitemap.xml`. Model iz `/llms.txt` izbere jezik, nato pa v `/zh/llms.txt` poišče ustrezno vsebino Markdown. Iskalnikom je treba posredovati le `/sitemap.xml`, ki vsebuje seznam gzip razdelkov za posamezne jezike. Naslov vsebine za `page` ima obliko `/zh/doc/dev.md`, naslov vsebine za `s3` pa sestavljata `s3.prefix` in ime datoteke. Poskrbite, da bo vsebina javno dostopna.

Nastavitve za objavo zapišite v `site/site.nt`, kjer `url` služi za generiranje normativnih naslovov in absolutnih povezav v indeksu.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` določa korensko mapo izhoda za `page` in `app`. `from` določa izvorni jezik, ki se uporablja pri iskanju strani in prevajanju.
- `lang.default` je jezik, ki se uporabi, ko jezik obiskovalca ni ujet, privzeto `en`, mora biti jezik, ki ga podpira stran; `lang.order` določi prednostni vrstni red jezikovnega menija.
- Če je za objavljeno stran prevod manjkajoč, prazen ali označen kot osnutek, gradnja enkrat našteje vse manjkajoče postavke in ohrani prejšnji katalog za objavo.
- `page.prefix` določa pot do virov, privzeto `/a/`. Če se spremeni v `/static/`, se viri zapišejo tudi v `page/static/`.
- V `s3.prefix` vpišite samostojno domeno virov in pot. Pred objavo zamenjajte primerjalno domeno. `s3.extensionless` nastavite na `false`, da ohranite prvotne končnice različnih datotek.
- `page` lahko z `cdn_out` določi ločeno direktorijo za izhodne vire. Izhodna direktorija se razčleni glede na delovno direktorijo. Uporabite posebno direktorijo, saj bo po uspešni izdelavi v celoti nadomeščena.
- Nastavitev `tran: true` na najvišji ravni omogoči izvedbo inkrementalnega prevajanja pred lokalno gradnjo. Način S3 bere samo že obstoječe prevode.

`publish.js` in `site.nt` sta v isti imenik in se naložita med gradnjo. Spodnji primer Page-u omogoči, da vključi odvisnosti, S3 pa naj z jsDelivr naloži določeno različico `lang`. Če tudi Page uporablja isto preslikavo, izvoženemu objektu dodajte `page: { importmap }`.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Ključ v `importmap` lahko natančno ujema modul ali pa s predpono paketa, ki se konča s `/`, ujema podpote. Vrednost predponaste preslikave se mora prav tako končati s `/`. Če je preslikava izpuščena, se uporabijo lokalno pakirane odvisnosti. App vedno pakira odvisnosti.
- V `publish.js` konfigurirajte `s3.publish(assets, pages)`. Graditelj v pomnilniku zbere celoten seznam in počaka, da se konča povratni klic objave. Obe skupini objektov uporabljata pot kot ključ in `[Buffer, MIME tip]` kot vrednost. Če povratni klic ni konfiguriran, se izvede samo gradnja.
- S3 za vsak jezik ustvari in stisne HTML. Strani prek nespremenljivega `/B.js` naložijo slog, preslikave uvozov in poslovne skripte. Večjezične povezave se zapišejo v zemljevid spletnega mesta.
- Ob objavi nastavite `Content-Type` glede na vrsto predmeta. Najprej naložite vir z heširanim imenom. Ob prvem vključevanju najprej zapišite `B.js`, nato navadne strani in domačo stran. Ob nadaljših objavah prepnite `B.js` po domači strani. Za `/B.js` nastavite `Cache-Control: no-store` in omogočite, da CDN in delavec servisa preskaka predpomnjenje.
- `webc site s3 --preview` neposredno iz pomnilnika streže strani in statične vire ter prezre povratni klic objave. Razen korenske poti se naslovi s poševnico na koncu s 301 preusmerijo na naslov brez končne poševnice, pri čemer se ohranijo poizvedbeni parametri.
- Ime izvira iz hasha končne vsebine. Gradnik najprej obdeluje referirane datoteke, nato prerese reference in izračuna hash višje stopnje datotek. Če bloki tvorijo zanko, gradnja ne uspe in se izpiše veriga referenc.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` ali `-c` določa konfiguracijsko datoteko spletnega mesta; privzeto se prebere `site/site.nt`.
- `--preview` po gradnji zažene predogledni strežnik; naslov za poslušanje določata `preview.host` in `preview.port`.

### `i18n`

Končna gradnja filtrira lokalne in zunanje komponente glede na navodila o izvornem jeziku; tudi pri pregledovanju korenskega imenika projekta so osnutki izključeni. Izrecna navedba imenika z osnutki prijavi napako. Razvojni slovar lahko vsebuje osnutke, vendar jih ni mogoče naložiti. Izpiše preslikavo med jezikom izpisa ukaza in imeni datotek.

- `--dir`: Polje map za iskanje, privzeto `['ui']`
- `--from`：izvorni jezik; privzeto se uporabi `from` spletnega mesta, če ni konfiguriran, pa `zh`
- `--mode`：način prevajanja; podpira `prod`, `comp` in `dev`, privzeto `prod`
- `--suffix`: Pripona imena datoteke produkcijskega paketa, ob nastavitvi na prazno nizo se izpiše goli imenovani povzetek, privzeto `.js`
- `--out`: lokalna izhodna direktorija; privzeto je `.cache/i18n` v razvojnem načinu in `dist/i18n` v drugih načinih.
- `--s3`: Nalaganje produkcijskih jezikovnih paketov v objektovno skladišče in vnos vrnjenih povezav v `lang_map`, privzeto `false`
- `--tran`: Pred kompilacijo klic `tran` za prevod vnosov, privzeto `false`
- `--include-demo`: Ali vključiti vnose v mapi `demo`, privzeto `false`

### `tran`

Najprej z [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) preverjanje enoslojne sintakse `.nt` in spremenljivk za interpolacijo, nato klic [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) za prevod vnosov in dokumentacije.

- `--dir`: Polje map za prevod, če je prazno in obstaja `i18n.nt`, se izvede po pravilih nastavitvene datoteke
- `-c, --conf`: Določitev poti do nastavitvene datoteke naloge
- `--from`: Koda izvornega jezika, privzeto `zh`
- `-t, --to`: Določitev polja kod ciljnega jezika, podpira ločevanje z vejico ali ponovljene parametre
- `--api-conf`: Pot do nastavitvene datoteke za vmesnik modela (privzeto prebere `I18N_API_CONF` ali sistemsko konfiguracijsko mapo `i18n.site/api.nt`)
- `-j, --jobs`: Omejitev za globalno sočasnost prevodov
- `--theirs`: Ob zaznanih Git oznakah konflikta prednost strani združitve, privzeto `false`
- `--purge`: Izbris predpomnilnika prevodov v ciljni mapi in izhod, brez zahtevka prevodnemu vmesniku, privzeto `false`
- `--check`: Preverjanje strukture `.nt` pred prevajanjem, lahko se preskoči s `--no-check`, privzeto `true`
- `--plain`: Prisilno vrstično izpisovanje napredka prevoda, privzeto samodejno osveževanje vrstice napredka v terminalu, privzeto `false`
- `--quiet`: Izklop izpisa napredka prevoda v živo, privzeto `false`
- `--retry`: število krogov samodejnih ponovnih poskusov dopolnilnega prevajanja, če prevod nekaterih datotek ne uspe; privzeto `3`

## Konfiguracijske datoteke

### Nastavitev prevodne naloge `i18n.nt`

Ob zagonu `webc tran` brez določenega `--dir` se v delovni mapi išče `i18n.nt`:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Pot ali viljniški vzorec do mape `i18n` za iskanje
- `from`: Koda izvornega jezika
- `to`: Seznam kod ciljnega jezika, če je izpuščeno, se prevede v vse podprte jezike

Nastavitve vmesnika modela `api.nt`, terminološki seznam `i18n.term.nt` in mehanizem predpomnilnika prevodov so združeni v [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Okoljske spremenljivke za nalaganje v objektovno skladišče

Ob zagonu `webc i18n --s3` se jezikovni paketi naložijo prek [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) glede na hash vsebine; `--suffix` določi, ali se zapiše objekt s končnico ali brez.
