# @webc.site/3d

WGSL-kompresseerder, Rspack-laaierder en WebGPU-verifikasie-benchmark-kommandoregeltoepassing vir WebC 3D-bates. Nul uitvoeringstydafhanklikhede, geen dekoding in die blaaier benodig nie.

Komponentvoorskou en die webwerfkonstruksie deel dieselfde logika vir skaduwers-kompressie. Die voorskou-insetpunt word in die geheue gegenereer sonder om tydelike skripte te skryf. Die skrip gebruik die kompressor deur die standaarduitvoer `import pack from '@webc.site/3d'` te gebruik.

## Installasie en outomatiese kompressie

Installeer as 'n fakultatiewe ontwikkelingsafhanklikheid:

```sh
bun i -D @webc.site/3d
```

Nadat `@webc.site/3d` in die projek geïnstalleer is, sal `@webc.site/rsbuild` tydens produksiebou outomaties `@webc.site/3d/loader.js` gebruik om alle `*.wgsl.js`-lêers te komprimeer; webwerwe sonder hierdie pak is heeltemal onbeïnvloed.

## Kommandoregel

- `webc-3d mesh <asset-direktorie...>`: Inspekteer die opgewekte indeks, segmentgrense en Safari-kompatibiliteit, sonder om 'n blaaier oop te maak
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: komprimeer die skader en druk raw / gzip / Brotli-grootte en kompresieverhouding uit
- `webc-3d check <shader.wgsl.js...>`：Gebruik `--browser chrome|webkit|safari|both|all` om die blaaier te kies (standaard `chrome`; `both` is kopelose `chrome` en buitenskerm `webkit`); kompyleer gelyktydig die ontvoue en gecomprimeerde vorme en sluit met 'n nie-nul-status af as foute of waarsku'sings voorkom
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`：Lees `bench.js` binne die bedjagte-map en meet shader-grootte, inisialisasie, CPU- en WebGPU-duur
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`：Eksporteer skermopnames per fase volgens `bench.js`; as `--diff` gespesifiseer word, word pikselfout-statistiek uitgespreek
- `webc-3d preview <assetDir> [-p 3200]`: begin 'n lewendevoorvertoningsdiens met lig/donker-agtergrondwisseling en raamtempo-aanwysing
- `webc-3d audit <target>`：Inspecteer 'n boumap of webadres; standaard gebruik kopelose `chrome`, `--browser webkit` kan macOS-buitenskerm WebKit uitvoer, `--browser both` kan kopelose dubbel-enjin uitvoer; gebruik `--paths` om bladsye te spesifiseer, `--viewports` om sigvelders te spesifiseer, `--wait` om wagsmillisekondes na gereedskap te spesifiseer; 'n hoofblad met driedimensionele titels sal na beëindiging van omskreëling glif-kontras verifieer (webadres-modus kan vroeë laaifoute nie vang nie)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` verifieer die komponent direk en sla die webwerfbou en bladaudits uit. Om slegs die animasie te sien, kan jy `webc-3d preview ui/Captcha3d` loop en op die beeld klik om dit te herhaal. Die komponent se `bench.js` kan die hoogte via `cssHeight` spesifiseer; met `fixture()` word voorbeeldbyte in Bun gegenereer, wat die blaaier se `poseMake(data)` ontvang.
- `webc-3d verify <boumap> <bedjagte-mappe...> -o <uitvoe-mapa>`：Inspecteer voor lewering rooster, shader, koppeltoetse, sleutelfraai en werklike bladsye; 'n enkele kopelose blaaier of Safari-outomaseringvenster word binne dieselfde loop hergebruik en vrygestel by beëindiging, fout of onderbreeksein; standaard gebruik kopelose dubbel-enjin `both` (`chrome` + buitenskerm `webkit`), slegs as `--browser safari` of `all` uitdruklik gespesifiseer word, word 'n werklike Safari-venster gestig; ondersteun `WEBC_SAFARI_DRIVER=mcp` om die stelsel-MCP-stuurprogramma aan te roep en `WEBC_SAFARI_DRIVER=tp` om die tegnoem-voorproef alleen te verifieer; terugkeer 'n nie-nul-status by mislukking
- Die bronkode van die buitenskerm `webkit`-stuurprogramma is geleë in `native/webkit/`; by die eerste uitvoering word outomaties `zig cc` gebruik (terugval na `/usr/bin/clang`) om te kompyleer en te kas in `.cache/webkit-runner`
- Wanneer Safari-outomatisering nie geoutoriseer is nie, probeer die tool slegs nie-interaktiewe outorisering; as toestemming ontbreek of 'n wagwoord vereis word, word reguit 'n fout teruggegee

## Skaderbeperkings

- Gebruik slegs Engelse identifikators, desimale swarigelegetal-konstantes en lynkommentaar; blok-kommentaar sal kompressie laat misluk
- Bewaar insetnames (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), eienskapsnames en vektor-komponente
- Nadat kompressiereëls gewysig is, gebruik `webc-3d check` en `webc-3d shot --diff` om kompilering en beeldeweivalentie te verifieer
