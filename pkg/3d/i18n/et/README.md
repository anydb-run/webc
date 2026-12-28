# @webc.site/3d

WebC 3D assetide WGSL kompressor, Rspack laadija ja WebGPU valideerimise benchmarki käsurea tööriist. Nulli ajakomponenti sõltuvusi, brauseris dekodeerimist pole vaja.

Komponentide eelvaatlus ja saidi koostamine kasutavad ühist varjutajate tihendamise logikat. Eelvaatluse sisendpunkt luuakse mälus, ajutisi skripte ei kirjutata. Skript kasutab tihendajat läbi vaikimisi ekspordi `import pack from '@webc.site/3d'`.

## Paigaldus ja automaatne kompressioon

Paigaldage valikulise arendussõltuvusena:

```sh
bun i -D @webc.site/3d
```

Pärast `@webc.site/3d` paigaldamist kasutab `@webc.site/rsbuild` tootmisehiigel automaatselt `@webc.site/3d/loader.js` kõigi `*.wgsl.js` failide kompressimiseks; selle paketa paigaldamata saidid ei mõjuta mitte mingil moel.

## Käsurea

- `webc-3d mesh <ressurssikataloog...>`: Kontrollib genereeritud indeksit, sektsioonipiire ja Safari ühilduvust, ilma brauserit avamata
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: kompressib shaderi ja väljastab raw / gzip / Brotli suurused ja kompressioonisuhted
- `webc-3d check <shader.wgsl.js...>`: Valib brauseri argumendiga `--browser chrome|webkit|safari|both|all` (vaikimisi `chrome`, `both` on pilots `chrome` ja ekraaniväline `webkit`), koostab samaaegselt laiendatud ja kokkupressitud kujunde ning lõpetab nullist erineva väljumiseseisuga, kui esinevad vead või hoiatused
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: Loeb varade kaustas oleva `bench.js` faili ja mõõdab shaderi suurust, initialiseerimise, CPU ja WebGPU ajakulu
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: Eksportib `bench.js` järgi iga etapi ekraanipildid; `--diff` määramisel väljastab pikslikahjustu statistika
- `webc-3d preview <assetDir> [-p 3200]`: käivitab reaalaegse eelvaateteenuse, kus on heita ja tume tausta vahetus ning kaadrisageduse kuvamine
- `webc-3d audit <target>`: Kontrollib ehituskataloogi või veebiaadressi; vaikimisi kasutab pilots `chrome`, `--browser webkit` käivitab macOS-i ekraanivälise WebKiti, `--browser both` käivitab pilots kahe mootoriga; `--paths` määrab lehe, `--viewports` määrab vaatamisala, `--wait` määrab valmisoleku järgse oote millisekundites; algusleht, millel on ruumiline pealkiri, kontrollib glüüfide kontrasti pärast kontuurimist (veebiaadressi režiim ei tuvasta laadimise alguse veid)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` – komponenti otse vastuvõtt, ületamata saidi ehitust ega lehekülje auditit. Animatsiooni eraldi vaatamiseks käivitage `webc-3d preview ui/Captcha3d` ja klõpsake pilti taasesitamiseks. Komponenti `bench.js`-is määratakse kõrgus parameetriga `cssHeight`, `fixture()` genereerib Bunis näidisbaidid ning brauseri `poseMake(data)` vastuvõtab selle näidise.
- Kontrollib enne üleandmist võrgustikke, shaidereid, viimetest, võtme kaadreid ja pärislehti; sama jooksu käigus taaskasutab ühte pilots brauserit või Safari automatiseerimisakna ning vabastab selle lõpetamisel, vea korral või katkestussignaali saabumisel; vaikimisi kasutab pilots kahe mootoriga `both` (`chrome` + ekraaniväline `webkit`), avab pärisafari akna ainult selgelt määratud `--browser safari` või `all` korral; toetab `WEBC_SAFARI_DRIVER=mcp` süsteemi MCP draiveri käitamiseks ja `WEBC_SAFARI_DRIVER=tp` tehnoloogilise eelvaate eraldi kontrollimiseks; ebaõnnestumisel naudid nullist erineva väljumiseseisuga
- Ekraanivälise `webkit` draiveri allikas asub asukohas `native/webkit/`; esimesel käivitamisel kasutatakse automaatselt `zig cc` (tagavarsi `/usr/bin/clang`) koostamiseks ning tulemus salvestatakse vahemällu `.cache/webkit-runner`
- Kui Safari automatiseerimine pole lubatud, proovib tööriist ainult mittainteraktiivset autoriseerimist; õiguste puudumisel või parooli sisestamise vajadusel teatab vahetult veast

## Shaderi piirangud

- Kasuta ainult ingliskeelseid identifikaatoreid, kümnendkomakujulisi konstante ja reakommentaare; blokkkommentaarid põhjustavad kompressiooni ebaõnnestumist
- Säilita sisseseadmisenimesid (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), omadusnimesid ja vektorikomponente
- Pärast kompressioonireeglite muutmist kasuta `webc-3d check`-i ja `webc-3d shot --diff`-i, et valideerida kompileerimist ja kujundequivalentsust
