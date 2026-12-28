# @webc.site/3d

Klijska alata za kompresiju WGSL, Rspack učitavač i WebGPU validacioni benchmark za WebC 3D assete. Bez runtime zavisnosti, pregledač ne zahteva dekodovanje.

Компонентна преглед и изградња сајта деле исту логику за компресију шейдера. Улазна тачка за преглед генерише се у меморији, без писања привремених скрипти. Скрипта користи компресор преко подразумеваног извоза `import pack from '@webc.site/3d'`.

## Instalacija i automatska kompresija

Instalira se kao opcionala razvojna zavisnost:

```sh
bun i -D @webc.site/3d
```

Kada projekat instalira `@webc.site/3d`, `@webc.site/rsbuild` u produkcijskom buildu automatski koristi `@webc.site/3d/loader.js` za kompresiju svih `*.wgsl.js` datoteka; sajtovi na kojima taj paket nije instaliran ostaju potpuno netaknuti.

## Komandna linija

- `webc-3d mesh <директорија_ресурса...>`: провера генерисаног индекса, граница сегмената и сагласности са Safariјем, без отварања претраживача
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: kompresuje shader i prikazuje veličine u raw / gzip / Brotli formatu i omer kompresije
- `webc-3d check <shader.wgsl.js...>`: користи `--browser chrome|webkit|safari|both|all` за избор прегледача (подразумевано `chrome`, `both` означава headless `chrome` и off-screen `webkit`); истовремено компилира проширени и минификовани облик; код грешке или упозорења излази са ненулти статусним кодом
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: чита `bench.js` из директоријума имовине и мере величину шејдера, време иницијализације, ЦПУ и WebGPU трајање
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: извози снимке екрана за сваку фазу према `bench.js`; код наведеног `--diff` излази статистику пикселне грешке
- `webc-3d preview <assetDir> [-p 3200]`: pokreće real-time preview servis sa prebacivanjem tamne/svetle pozadine i prikazom FPS-a
- `webc-3d audit <target>`: проверава директоријум изградње или URL; подразумевано користи headless `chrome`, `--browser webkit` покреће off-screen WebKit на macOS-у, `--browser both` покреће headless двоструки engine; `--paths` наводи стране, `--viewports` наводи видна поља, `--wait` наводи број милисекунди чекања након спремноста; почетна страна са стереоскопским насловом проверава контраст глифова након завршетка контурисања (URL режим не ухвата грешке у раној фази учитавања)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` direktno vrši prijemku komponente, preskačući izgradnju sajta i audit stranice. Za zasebni pregled animacije pokrenite `webc-3d preview ui/Captcha3d`; klikom na prikaz ponovo se pušta. `bench.js` u komponenti omogućava postavljanje visine preko `cssHeight`, generisanje uzorka bajtova pomoću `fixture()` u Bunu, a `poseMake(data)` u pregledaču prima taj uzorak.
- `webc-3d verify <директоријум_изградње> <директоријум_имовине...> -o <излазни_директоријум>`: пре предаје проверава мреже, шејдере, бенчмаркове, кључне кадрове и стварне странице; у истој рунди поново користи један headless прегледач или Safari аутоматизовани прозор и ослобађа га при завршетку, грешци или примању сигнала прекида; подразумевано користи headless двоструки engine `both` (`chrome` + off-screen `webkit`), отвара стварни Safari прозор само при експлицитном `--browser safari` или `all`; подржава `WEBC_SAFARI_DRIVER=mcp` за системски MCP драјвер и `WEBC_SAFARI_DRIVER=tp` за самосталну валидацију техничке превизије, при неуспеху враћа ненулти статусни код
- Извор off-screen `webkit` драјвера налази се у `native/webkit/`; при првом покретању аутоматски користи `zig cc` (са повратком на `/usr/bin/clang`) за компилацију и кеширање у `.cache/webkit-runner`
- Када Safari аутоматизација није овлашћена, алат покушава само неинтерактивно овлашћење; када недостају овлашћења или се захтева унос лозинке, алат директно пријављује грешку

## Ograničenja shadera

- Koriste se isključivo engleski identifikatori, decimalne float konstante i redni komentari; blok komentari uzrokuju neuspeh kompresije
- Zadržani su nazivi ulaznih tačaka (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), nazivi osobina i komponente vektora
- Nakon izmene pravila kompresije, koristi `webc-3d check` i `webc-3d shot --diff` da validira ekvivalentnost kompajliranja i vizuelnog prikaza
