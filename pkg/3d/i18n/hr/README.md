# @webc.site/3d

Komandni alat za kompresiju WGSL, Rspack loader i WebGPU validacijski benchmark za WebC 3D imovine. Nula runtime ovisnosti, pregledniku nije potrebno dekodiranje.

Komponentni pregled i izgradnja stranice koriste zajedničku logiku kompresije shadera. Ulaz za pregled generira se u memoriji, bez pisanja privremenih skripti. Skripta koristi kompresor putem zadane izvozne instrukcije `import pack from '@webc.site/3d'`.

## Instalacija i automatska kompresija

Instalira se kao opcionalna razvojna ovisnost:

```sh
bun i -D @webc.site/3d
```

Nakon instalacije `@webc.site/3d` u projektu, `@webc.site/rsbuild` u produkcijskom buildu automatski koristi `@webc.site/3d/loader.js` za kompresiju svih `*.wgsl.js` datoteka; mjesta koja taj paket nemaju instaliran potpuno su nepogođena.

## Komandna linija

- `webc-3d mesh <direktorij imovina...>`：provjera generiranih indeksa, granica segmenata i kompatibilnosti s Safarijem, bez otvaranja preglednika
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: komprimira shader i ispisuje veličine raw / gzip / Brotli te omjer kompresije
- `webc-3d check <shader.wgsl.js...>`: Odaberite preglednik pomoću `--browser chrome|webkit|safari|both|all` (zadano `chrome`, `both` znači bezglavi `chrome` i izvanzaslonski `webkit`), istovremeno kompajra razvijenu i stiskanu verziju, a u slučaju grešaka ili upozorenja završava s nenultim stanjem
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: Čita `bench.js` iz direktorija s resursima i mjeri veličinu shadera, vrijeme inicijalizacije, CPU te WebGPU trajanje
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: Izvodi snimke ekrana po fazama prema `bench.js`, a pri specificiranju `--diff` ispisuje statistiku pikselnih odstupanja
- `webc-3d preview <assetDir> [-p 3200]`: pokreće uslugu uživo pregleda s prebacivanjem svijetle i tamne pozadine te prikazom broja slika u sekundi
- `webc-3d audit <target>`: Provjerava direktorij builda ili URL; zadano koristi bezglavi `chrome`, dostupno je `--browser webkit` za izvanzaslonski WebKit na macOS te `--browser both` za bezglavi dvostruki engine; `--paths` odabire stranicu, `--viewports` odabire vidno polje, `--wait` određuje vrijeme čekanja u milisekundama nakon spremnosti; početna stranica s trodimenzionalnim naslovima nakon završetka crtanja obrisa provjerava kontrast glifova (URL način ne može uhvatiti greške pri ranoj fazi učitavanja)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` izravno provjerava komponentu, preskačući izgradnju stranice i audit stranica. Za zaseban pregled animacije pokrenite `webc-3d preview ui/Captcha3d` i kliknite zaslon za ponovno igranje. U komponenti se visina može zadati putem `cssHeight` u `bench.js`, a Bun može generirati primjerne bajtove pomoću `fixture()`, dok `poseMake(data)` u pregledniku prima taj primjer.
- `webc-3d verify <direktorij_builda> <direktoriji_resursa...> -o <izlazni_direktorij>`: Prije isporuke provjerava mreže, shadere, benchmark testove, ključne frameove i stvarne stranice; u istoj rundi ponovno koristi pojedinačni bezglavi preglednik ili Safari automatizacijski prozor te ga oslobađa pri završetku, grešci ili primanju signala prekida; zadano koristi bezglavi dvostruki engine `both` (`chrome` + izvanzaslonski `webkit`), stvarni Safari prozor pokreće se samo pri eksplicitnom specificiranju `--browser safari` ili `all`; podržava `WEBC_SAFARI_DRIVER=mcp` za pozivanje sustavnog MCP drajera i `WEBC_SAFARI_DRIVER=tp` za samostalnu provjeru tehničkog prijeloga, pri neuspjehu vraća nenulto stanje
- Izvor kod izvanzaslonskog `webkit` drajera nalazi se u `native/webkit/`; pri prvom pokretanju automatski koristi `zig cc` (rezervno `/usr/bin/clang`) za kompilaciju i pohranjuje u `.cache/webkit-runner`
- Ako Safari automatski nije ovlašten, alat pokušava samo neinteraktivno ovlaštavanje; kod nedovoljnih dopuštenja ili zahtjeva za unos lozinke odmah vraća pogrešku

## Ograničenja shadera

- Koriste se samo engleski identifikatori, decimalne konstante s pomičnim zarezom i redakni komentari; blok komentari uzrokuju neuspjeh kompresije
- Očuvajte nazive ulaza (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), nazive atributa i komponente vektora
- Nakon izmjene pravila kompresije, koristite `webc-3d check` i `webc-3d shot --diff` za provjeru ekvivalentnosti kompilacije i vizualnog prikaza
