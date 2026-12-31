# @webc.site/3d

WebC 3D ištekliams skirtas WGSL kompresorius, Rspack įkėlimo modulis ir WebGPU patikrinimo ir bazinių palyginimų komandinės eilutės įrankis. Vykdomojo laikotarpio priklausomybių nėra, naršyklei dekodavimo nereikia.

Komponentų peržiūrai ir svetainės kūrimui naudojama bendra šešėlininkų suglaudimo logika. Peržiūros įėjimas generuojamas atmintyje, nerašant laikinų scenarijų. Scenarijus naudoja sugrąžintuvą per numatytąjį eksportą `import pack from '@webc.site/3d'`.

## Įdiegimas ir automatinis suspaudimas

Įdiegti kaip pasirinktiną išsivystymo priklausomybę:

```sh
bun i -D @webc.site/3d
```

Projekto įdiegus `@webc.site/3d`, `@webc.site/rsbuild` gamybinio surinkimo metu automatiškai naudojasi `@webc.site/3d/loader.js` suspausti visus `*.wgsl.js` failus; svetainės, kuriuose šis paketas neįdiegtas, nepajuda.

## Komandinė eilutė

- `webc-3d mesh <turinio katalogas...>`: tikrinti sugeneruotus indeksus, segmentų ribas ir suderinamumą su Safari, nereikia atidaryti naršyklės
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: suspausti šešėliuotuvą ir išvesti raw / gzip / Brotli dydžius bei suspaudimo koeficientus
- `webc-3d check <shader.wgsl.js...>`: naršyklė parenkama per `--browser chrome|webkit|safari|both|all` (numatytasis – `chrome`, `both` – beinterfasis `chrome` ir beekranis `webkit`), vienu metu kompiliuojamos išskleista ir suspausta formos, esant klaidų ar įspėjimų išėjimo būsena ne nulinė
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: perskaitoma `bench.js` iš assetų katalogo, matuojami šezerys dydis, inicializacijos, CPU ir WebGPU trukmė
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: pagal `bench.js` eksportuojamos kiekvieno etapo ekrano nuotraukos, nurodžius `--diff` – rodoma pikselių paklaidos statistika
- `webc-3d preview <assetDir> [-p 3200]`: paleisti realaus laiko peržiūros servisą su tamsios/šviesios fono perjungimu ir kadro dažnio rodymu
- `webc-3d audit <target>`: tikrinamas suradymo katalogas ar internetinis adresas; numatytai – beinterfasis `chrome`, `--browser webkit` – macOS beekranis WebKit, `--browser both` – beinterfasis dviejų variklis; `--paths` – nurodomi puslapiai, `--viewports` – nurodomos peržiūros langai, `--wait` – laukimo milisekundžių skaičius po paruošties; pagrindiniame puslapyje su stereoskopiniais pavadinimais, baigus kontūrų apdorojimą, tikrinamas rašmenų kontrastas (URL režime neįmanoma sugauti pradinio pakrovimo klaidų)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` – komponentą priimkite tiesiogiai, praleidę svetainės statymą ir puslapio auditą. Animaciją norint peržiūrėti atskirai, paleiskite `webc-3d preview ui/Captcha3d`; paspaudus ekrane ji pakartosis. Komponento `bench.js` aukštį galima nurodyti per `cssHeight`, pavyzdinius bajtus – sugeneruoti per `fixture()` Bun aplinkoje; naršyklės `poseMake(data)` priima šį pavyzdį.
- `webc-3d verify <suradymo katalogas> <assetų katalogas...> -o <išėjimo katalogas>`: prieš pristatant – tikrinami tinkleliai, šezerys, benchmarkas, raktiniai kadrai ir tikros puslapys, viename cikle viena beinterfais naršyklė arba vienas Safari automatinis langas, išleidžiamas baigus, klaidos ar priėmus signalą; numatytai – beinterfasis dviejų variklis `both` (`chrome` + beekranis `webkit`), tiksliai Safari langas paleidžiamas tik nurodžius `--browser safari` arba `all`, palaikomas `WEBC_SAFARI_DRIVER=mcp` – sisteminio MCP valdiklio kvietimas, `WEBC_SAFARI_DRIVER=tp` – techninių peržiūrų versijos individualus patikinimas, nesėkmės atveju – išėjimo būsena ne nulinė
- Beekranis `webkit` variklio šaltiniai yra `native/webkit/`, pirmojo paleidimo metu automatiškai kompiliuojama per `zig cc` (atsarginis variantas – `/usr/bin/clang`), rezultatas kešuojamas į `.cache/webkit-runner`
- Kai Safari automatizavimas neautoruotas, įrankis tik bando neinteraktyvų autorizavimą; trūkstant leidimo ar reikalaujant įvesti slaptažodį tiesiogiai grąžinama klaida

## Šešėliuotuvų apribojimai

- Naudojami tik angliškieji identifikatoriai, dešimtainės plūdmenies konstantos ir eilės komentarai; blokų komentarai sukelia suspaudimo nesėkmę
- Išsaugoti įėjimo pavadinimus (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), savybių pavadinimus ir vektoriaus komponenetas
- Pakeitus suspaudimo taisykles, naudoti `webc-3d check` ir `webc-3d shot --diff`, kad patikrintumėte kompiliacijos ir vaizdo ekvivalentiškumą
