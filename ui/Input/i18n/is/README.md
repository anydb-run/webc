# Fljótandi merki: inntaksreitur úr fljótandi gleri

Fljótandi inntaksreitur úr fljótandi gleri, framkvæmdur eingöngu með CSS. Þegar ekkert hefur verið sláð inn stendur merkið miðsvæðis sem staðgengilslýsing; þegar reiturinn fær fókus eða innihald er merkinu smjúgt og stækkað upp að efri brún. Einnig er útflutt létt fjöldi til festingu, sem gerir kleift að endurnýja merki og leiðbeiningar á staðnum við skiptingu á tungumáli án þess að missa inntak eða fókus.

## Notkunardæmi

```js
const [in_email, setEmail, un_email] = Input(form, '', 'email'),
  [in_pass, setPass, un_pass] = Input(form, '', 'password'),
  [in_url, setUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    setEmail(email)
    setPass(pass, pass_hint(8))
    setUrl(verify_url)
  })
```

Í föstu HTML-síðu má einnig skrifa eftirfarandi uppbyggingu til að endurnýta hreinu CSS-stílna:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Viðmót og stikar

- `Input(dom, val = '', type = 'text', cls = '')`: Festir `<label class="Input">` við `dom` og skilar `[ipt, set, unmount]`
- `ipt`: Frumstætt `<input>`-element; hægt er að lesa og skrifa beint í `.value` eða stilla `.disabled = true`
- `set(label, hint?)`: Uppfærir fljótandi merkið á staðnum; ef `hint` er gefið er aukalýsingin við fókus einnig uppfærð (ef ekkert er gefið eða gildið er autt er sjálfkrafa haldið á `' '` til að kveikja á ástandsskiptingu CSS)
- `unmount()`: Fjarlægir hnútinn og hreinsar upp

## Stílflokkar og skýringar á ástöndum

- `.Input`: Sjálfgefinn `52px` hár inntaksreitur úr fljótandi gleri, með stuðningi fyrir RTL-staðsetningu og ljóskringlu við svif og fókus
- `.Input.Sm`: Þjappaður útgáfa með `42px` hæð og `10px` hringlaga horn, hentug í verkfærastiku og samanbundnum eyðublöðuröðum
- `.Input.Mono`: Inntakið skiptir yfir í jafnbreiddarletur `--font-mono`, en merkið heldur venjulegum sans-serif-letri
- `.Input.Err`: Ástand villukönnunar; kantur, ljóskringla við fókus, bendill og fljótandi merki skipta öll um lit í viðvörunarrauðan
- `input:disabled`: Sýnir sjálfkrafa dæmt ástand með gegnsæmi gráum bakgrunni og dæmdum bendli
