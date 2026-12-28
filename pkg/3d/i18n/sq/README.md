# @webc.site/3d

Një kompresor WGSL, loader Rspack dhe mjet CLI për verifikim dhe benchmark WebGPU për asetet WebC 3D. Zero varësi në kohën e ekzekutimit, shfletuesi nuk ka nevojë për dekodim.

Parapamendimi i komponentëve dhe ndërtimi i faqes përdorin të njëjtën logjikë kompresimi të shader-ëve. Pikëhyrja e parapamendimit krijohet në memorie, pa shkruar skriptë të përkohshëm. Skripti përdor kompresuesin përmes eksportimit parazgjedhor `import pack from '@webc.site/3d'`.

## Instalimi dhe kompresimi automatik

Instalohet si varësi opsionale zhvillimi:

```sh
bun i -D @webc.site/3d
```

Pasi projekti të ketë instaluar `@webc.site/3d`, `@webc.site/rsbuild` gjatë ndërtimit për prodhim do të përdorë automatikisht `@webc.site/3d/loader.js` për të kompresuar të gjithë skedarët `*.wgsl.js`; sajtet që nuk e kanë instaluar këtë paketë nuk preken fare.

## Rreshti i komandave

- `webc-3d mesh <direktoritë e aseteve...>`: kontrollon indeksin e gjeneruar, kufijtë e segmenteve dhe përputhshmërinë me Safari, pa pasur nevojë të hapet shfletuesi
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: kompreson shader-in dhe shfaq madhësitë raw / gzip / Brotli dhe raportin e kompresimit
- `webc-3d check <shader.wgsl.js...>`：përdor `--browser chrome|webkit|safari|both|all` për të zgjedhur shfletuesin (parazgjedhur `chrome`, `both` = headless `chrome` + offscreen `webkit`), kompilon paralelisht formën e zgjatur dhe formën e ngjeshur, mbyll me kod daljeje jo-zero nëse ka gabime ose paralajmërime
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: lexon `bench.js` brenda drektorit të asseteve, mat madhësinë e shader-ave, kohën e inicializimit, kohën e CPU-së dhe WebGPU-së
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: eksporton screenshot-e për çdo fazë sipas `bench.js`, kur përcaktohet `--diff` shkon statistikat e devijimit pikselash
- `webc-3d preview <assetDir> [-p 3200]`: nis një shërbim parapamjeje në kohë reale me ndërrim mes sfondit të çelët dhe të errët dhe shfaqje të shpejtësisë së kuadrove
- `webc-3d audit <target>`: kontrollon drektorin e ndërtimit ose URL-n; parazgjedhur përdor headless `chrome`, me `--browser webkit` ekzekton WebKit offscreen në macOS, me `--browser both` ekzekton dy motorë headless; `--paths` përcakton faqet, `--viewports` përcakton portat e pamjes, `--wait` përcakton milisekondat e pritjes pas gatishmërisë; faqja kryesore me tituj 3D do të verifikojë kontrastin e shkriveshme pas përfundimit të konturimit (mënyra e URL-ve nuk mund të kapë gabimet e ngarkimit fillestar)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` pranon komponentin direkt, duke e kaluar ndërtimin e faqes dhe auditimin e faqes. Për të parë vetëm animacionin, mund të ekzekutoni `webc-3d preview ui/Captcha3d`, klikoni ekranin për riprodhim. `bench.js` i komponentit mund të përcaktojë lartësinë përmes `cssHeight` dhe të gjenerojë bajte shembull në Bun përmes `fixture()`; `poseMake(data)` i shfletuesit e pranon atë shembull.
- `webc-3d verify <drektori i ndërtimit> <drektorët e asseteve...> -o <drektori i daljes>`: verifikim para dorëzimit: mesh-et, shader-et, testet benchmark, keyframe-at dhe faqja reale; rezyton të njëjtën dritare headless ose automjet Safari brenda të njëjtes seance dhe e liron në përfundim, gabim ose sinjal ndërprerjeje; parazgjedhur përdor headless `both` (`chrome` + offscreen `webkit`), dritara e vërtetë Safari niset vetëm kur përcaktohet eksplicitisht `--browser safari` ose `all`, mbështet `WEBC_SAFARI_DRIVER=mcp` për të thirrur driver-in MCP të sistemit, `WEBC_SAFARI_DRIVER=tp` për verifikim të veçantë të versionit parashikues teknologjik, kthen kod daljeje jo-zero në dështim
- Kodi burimor i driver-it offscreen `webkit` ndodhet në `native/webkit/`; në ekzekutimin e parë kompilon automatikisht me `zig cc` (rikthim te `/usr/bin/clang`) dhe e kastron në `.cache/webkit-runner`
- Kur automatizimi i Safari-t nuk është i autorizuar, mjeti përpiqet vetëm për autorizim pa ndërveprim; kur mungon leja ose kërkohet fjalëkalim, raporton gabim menjëherë

## Kufizimet e shader-ve

- Përdorni vetëm identifikues në anglisht, konstante dhjetore me pikë lundruese dhe komente rreshti; komentet bllok e bëjnë kompresimin të dështojë
- Ruani emrat e pikave hyrëse (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), emrat e atributeve dhe komponentët e vektorit
- Pasi të ndryshoni rregullat e kompresimit, përdorni `webc-3d check` dhe `webc-3d shot --diff` për të verifikuar kompilimin dhe ekuivalencën vizuale
