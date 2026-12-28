# Încărcarea dicționarului la cerere; actualizarea pe loc a componentei la schimbarea limbii

Componentele se abonează la textele locale prin `$i18n`. Mai multe componente partajează limba curentă, iar filele din aceeași sursă se sincronizează prin `BroadcastChannel`. Pentru un buton de selecție a limbii, folosiți-l împreună cu [I18n](../../../I18n/i18n/zh/README.md).

## Schimbarea limbii

Site-urile WebC și previzualizările independente se inițializează automat. Când asamblați singur o aplicație, setați lista de limbi și limba sursă înainte de montarea componentelor. Dacă al treilea parametru este omis, `init` detectează automat limba inițială.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- La ieșirea din aplicație, apelați mai întâi `un()` pentru a vă anula abonarea, apoi `unLang()` pentru a închide canalul inter-file, a curăța memoria cache și a opri legătura cu dicționarul. După o reinițializare, funcția de curățare veche nu închide noua instanță.
- `init(lang_li, source, initial?)`: setează lista de limbi disponibile și limba sursă; dacă `initial` este omis, se face detectarea automată; returnează o funcție de curățare. Apelarea fără parametri oprește ascultarea, închide canalul și golește memoria cache.
- `LANG` și `LANG_LI` reprezintă, respectiv, limba curentă și lista de limbi disponibile.
- `langDetect(lang_li, source, candidate?)` încerca în ordine limba specificată, stocarea locală și preferințele browserului, revenind în final la limba sursă sau la primul element din listă.
- `onLang(fn)` apelează funcția imediat dacă există deja o limbă. La dezinstalare, apelați `un()` returnat.
- `setLang(code)` actualizează limba curentă și notifică abonații. Setarea aceleiași limbi în mod repetat nu declanșează o reîncărcare.

## Textele locale ale componentelor

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` necesită procesarea de către compilatorul WebC. Parametrul din callback corespunde cheii din `_.nt` a limbii sursă a componentei. La dezinstalare, apelați `un()`. În timpul rulării, cererile vechi returnate înainte de schimbarea limbii sau după dezinstalare sunt ignorate. Dacă cererea curentă eșuează, textul afișat este păstrat, eroarea este trimisă în consolă, iar memoria cache aferentă eșecului este ștearsă. La următoarea încărcare a acelei limbi, cererea poate fi reîncercată. Componentele instalate direct sau importate din CDN sunt deja compilate.

## Metode de încărcare

- Pentru întregul site, folosiți `setPacks(prefix, hash_li)`; ordinea lui `hash_li` corespunde listei de limbi. `setProdLoad(load)` înregistrează un încărcător personalizat; `load(code)` returnează un Promise care se rezolvă într-un tablou bidimensional ordonat după numărul componentei, fiecare componentă având intrările ordonate conform secvenței de compilare. Reînregistrarea golește memoria cache a pachetelor lingvistice pentru întregul site.
- `langWait(code)` preîncarcă pachetul lingvistic pentru întregul site. Acesta citește din memoria cache în funcție de rezultatul potrivirii limbii și aruncă o eroare dacă încărcarea eșuează. În modul de dezvoltare, importați `devWait(comp_key, code)` din `$i18n/dev.js` pentru a preîncărca dicționarul unei singure componente.
- `i18nReg(comp_id, apply)` se abonează la dicționarul întregului site; `i18nComp(meta_url, source, lang_li, base_rel, apply)` se abonează la dicționarul unei componente independente; `i18nDemo(source, lang_li, prefix, hash_li, apply)` se abonează la dicționarul unei demonstrații online. Toate trei returnează o funcție de curățare, iar `apply` primește tabloul sau obiectul cu intrările corespunzătoare componentei.
- `@webc.site/ui/$i18n/dev.js` exportează de asemenea `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` și `devWatch(path, refresh = i18nDevDrop)`. `devWatch` returnează o funcție de oprire care închide automat fluxul de evenimente când pagina este ascunsă. Codul sursă al componentelor folosește uniform `$i18n`; compilatorul de dezvoltare selectează automat punctul de intrare pentru dezvoltare, iar edițiile descărcate și cele din CDN nu conțin logica de actualizare la cald.
