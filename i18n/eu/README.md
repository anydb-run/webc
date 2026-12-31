# WebC · Webgune osagaien markoa

Markorik gabeko, funtzionala eta oso sinplea den web osagaien sistema, eta hainbat hizkuntzako webgune estatikoak eraikitzeko tresna katea.

Modulu bakoitzak bere direktorio independentean gordetzen ditu kode iturria, estiloak, hizkuntza anitzeko sarrerak eta aurrebistarako sarbideak; npm mendekotasunik gabeko, zuzenean deskargatu eta alda daitekeen edo helbide online baten bidez inportatu daitekeen ESM produktu natiboak eraiki daitezke.

[oxc-parser](https://www.npmjs.com/package/oxc-parser) oinarritu eta konpilazio-fasean `$i18n` deiei berridazten zaie: garapenean, gakoaren izenaren arabera hartzen dira hitzak; argitalpenean, indizearen arabera; eta hizkuntza aldatzean, interfaziaren testua bere tokitan freskatzen da.

## Abian jartzeko azkar

Instalatu komando-lerroko tresna globala (lehenik [Bun](https://bun.sh/) instalatu behar da):

```sh
bun i -g @webc.site/cli
```

Hasiberri egin webgunea, sortu osagaiak, egin aurrebista lokala, sartu behar diren osagai partekatuak eta eraiki webgune estatikoa:

```sh
# Lan-espazioko direktorioan gune berria hasi (webc eta skill aldi berean klonatu/eguneratu, eta automatikoki esteka sinbolikoak sortu)
webc init my-site

# Sortu osagai berri baten hasierako egitura
webc new Alert

# Abiarazi erakusketa-webgunea edo osagai bakar baten aurrebista (bisitatu http://127.0.0.1:3000)
webc dev
webc dev Copy

# Deskargatu osagai partekatuak eta haien mendekotasunak ext/webc-ra (package.json aldatu gabe)
webc add Copy Toast

# Bi urratsean eraiki osagai-pakete independentea (dist/dl-n kode iturria deskargatu daiteke, dist/pub-n linean inportatu eta npm pakete gisa erabili daiteke)
webc dl
webc pub

# Eraiki eta aurrebista egin webgune estatikoa
webc site --preview
```

Bigarren urratsean eraikitako produktua zuzenean inportatu daiteke nabigatzailean edo aurrealdera kodetan ere (estilo hutseko osagaiak efektu sekundario gisa soilik inportatzen dira):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

WebC-ren kode iturriaren biltegian garatzean:

```sh
bun i
bun dev
bun test
```

## Dokumentazioaren nabigazioa

Abian jartzea azkar:

- [Webgunea sortzea eta garatzea](./start/init.md): tresnak instalatzea, webgunea hasiberri egitea, direktorioen erantzukizunak eta garapen lokalerako komandoak
- [Webguneko konfigurazioa eta dokumentazioaren antolamendua](./start/site.md): `site.nt`-ko bideratzea, `index.nt` eta `name.md` bidezko taldekatzea eta ereduen gainidaztea
- [Osagaiak berrerabiltzea eta esteka sinbolikoen kudeaketa](./start/add.md): `webc add` bidez osagai partekatuak esteka sinboliko gisa berrerabiltzea eta mendekotasunak transmititzea

Osagaien garapena:

- [Osagaien garapen-prozesua](./guide/dev.md): lau mailako berrerabilera-arkitektura, hasieratze-tresnaren bidezko sorrera, logikaren idazketa eta onarpen-prozesua
- [Estiloak eta diseinu-arauen zehaztapenak](./guide/styl.md): `Lg`/`Bg`/`Btn` oinarrizko sistema, klase-izenen talkak saihestea eta beira likidoaren zehaztapena
- [Erakustapenak idazteko eta debugatzeko gida](./guide/demo.md): backendik gabeko aurrebista, behar adina hizkuntza, eguneratze beroa eta nabigatzaileko onarpen-zerrenda
- [Konpilazioan hizkuntza anitzeko kudeaketa eta dokumentazioaren zehaztapenak](./guide/i18n.md): sarreren formatua, `$i18n` makroa, datu-iturrien eguneratze dinamikoa eta `webc tran` bidezko itzulpen automatikoa
- [Osagaien orrialdea](../../ui/): ikusi argitaratutako modulu guztiak eta erakustapen interaktiboak denbora errealean

Eraikuntza eta lankidetza:

- [Osagaien bi urratseko banaketa eta lineako inportazioa](./ship/pack.md): `webc dl`, `webc pub`, lineako URL bidezko inportazioa eta hizkuntza-sarreren konpilazio independentea
- [Webgune estatikoen eraikuntza eta hedapena](./ship/deploy.md): `page`, `s3` eta `app` moduak, edukiontzia sortzea eta bidalketa aurreko kontrolak
- [Adimen artifizialarekin lankidetza eta Skill zehaztapenak](./ship/skill.md): `webc.skill` automatikoko integrazioa, zehaztapen-zerrenda eta lankidetza-ziklo itxia

## Paketeen egitura eta direktorioak

- [@webc.site/3d](../../pkg/3d/): WGSL shaderren konpresorea, Rspack kargatzailea eta WebGPU egiaztapen-tresna; xehetasunak [tresna tridimensionaletako dokumentazioan](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): hasieratze-tresna, debug-a, itzulpena, bi urratseko banaketa, osagaien deskarga eta webguneak sortzeko komando-lerroa; xehetasunak [komando-lerroko dokumentazioan](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/): `$i18n` sintaxi-zuhaitzaren konpilatzailea, mendekotasunen eskaneatzailea eta `.nt` hizkuntza-paketeen egiaztapen-tresna
- [@webc.site/pugc](../../pkg/pugc/): Pug ereduen konpilatzaile isomorfoa, zerbitzari-aldako HTMLa eta nabigatzaile-aldako DOM moduluen handitzeak sortzen dituena
- [@webc.site/rsbuild](../../pkg/rsbuild/): Stylus egiaztapena, abiarazle sortzailea eta `$i18n` konpilazio-eraldaketa integratzen dituen [Rsbuild](https://rsbuild.dev/) plugin-a
- [@webc.site/site](../../pkg/site/): Pug eta Markdown oinarritutako webgune estatikoen eta hizkuntza anitzeko azpipaketeen motorra; xehetasunak [webguneen eraikuntzako interfazean](../../pkg/site/i18n/zh/README.md)

Direktorioen erantzukizunak:

- `ui/<modulu-izena>/`: bereizita erreferentzia eta deskarga daitezkeen lehen mailako modulu guztiak; hiru taldera banatuta: JS hutsako tresnak (camelCase), oinarrizko estiloak (PascalCase, estilo hutseko efektu sekundarioetarako sarbidea) eta osagai interaktiboak, antolamendukoak eta tridimensionaleak (PascalCase, `demo/` eta `i18n/<hizkuntza>/` direktorioekin). Zerrenda osoa [osagaien orrialdean](../../ui/) ikus daiteke.
- `site/`: erakusketa-webguneko muntaketa-geruza; [site.nt](../../site/site.nt) eta Pug ereduetan oinarrituta, webgune osoaren hezurdura eta uharte interaktiboak osatzen ditu.

## Adimen artifizialerako Skill zehaztapenak

Espezifikazio-biltegi partekatua `webc.skill`-ek programazio-agenteentzako arau zehatzak jasoten ditu; `webc init my-site` exekutatzeak edo beherko gunetan `bun i` exekutatzeak (honek `webc hook install` abiarazten duena) `../webc` eta `../skill` guraso-direktorioak aldi berean klonatu/eguneratuko ditu, eta esteka sinboliko erlatiboak automatikoki sortuko ditu. Espezifikazioen zerrenda osoa eta lankidetza-fluxua [Artifizialeko adimenaren lankidetza eta Skill espezifikazioak](./ship/skill.md) dokumentuan ikus daitezke; garatzen hasi aurretik, zuzenean kontsulta egin daiteke [Barruko osagaien azkar-kontsulta](../../skill/ls.md).

## Proba eta egiaztapena

Biltegiaren erro-direktorioan exekutatu `bun test` eta `bun run check`; hauek `$i18n`-ren konpilazio-faseko berridaztea, mendekotasunen mugen isolamendua, bururik gabeko osagaien exekuzio-denborako funtzionamendua, Markdown/MathML analisatzaileak, bi urratseko banaketaren eraikuntza eta webgune estatikoen eraikuntza estaltzen dute. Itzulpenaren eta hedapenaren erabilera zehatzak [konpilazioan hizkuntza anitzeko kudeaketa eta dokumentazioaren zehaztapenak](./guide/i18n.md), [webgune estatikoen eraikuntza eta hedapena](./ship/deploy.md) eta [komando-lerroko dokumentazioa](../../pkg/cli/i18n/zh/README.md) ataletan azaltzen dira.
