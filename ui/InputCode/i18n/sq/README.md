# Hyrja e kodit të verifikimit dhe numërimi mbrapsht për dërgimin e ri

Ekzekutoni `webc add InputCode`. Një komponent monton dy fusha hyrjeje për llogarinë dhe kodin e verifikimit, duke vendosur njëkohësisht dy rreshta teksti.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('Email', 'Kodi i verifikimit', 'Ju lutemi, vendosni kodin e verifikimit nga emaili')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` përdor me parazgjedhje emailin, dhe llogaria është e detyrueshme. Kur formati është i pasaktë, shfaqet një njoftim poshtë fushës së llogarisë dhe dërgimi ndalet. Për formularin e SMS-ë, kaloni `'tel'`, dhe më pas thirrni `init('Numër telefoni', 'Kodi i verifikimit', 'Ju lutemi, vendosni kodin e verifikimit nga SMS-ja')`.
- `init(account_label, code_label, hint?)` përditëson në vend dy etiketat dhe njoftimin për kodin e verifikimit. Nëse njoftimi lëviz, ai i mëparshëm fshihet. Ndërrimi i gjuhës i mban të pandryshuara vlerat e hyrjes, fokusin dhe numërimin mbrapsht.
- `sendCode(account, signal)` pranon një varg me email ose numër telefoni pa hapësira në fillim dhe në fund, si dhe një `AbortSignal`. Mund të kthejë drejtpërdrejt numrin e sekondave të pritjes ose një `Promise<number>`. Shembulli kthen me parazgjedhje `60`, domethënë dërgimi i ri lejohet pas 60 sekondash. Në integrimin zyrtar, përdorni numrin e sekondave të kthyer nga serveri.
- Vetëm një numër pozitiv nis numërimin mbrapsht. Vlera `0` tregon se kodi nuk u dërgua, dhe kur hidhet një gabim, butoni njofton për provë të përsëritur. Gjatë dërgimit, butoni shfaq animacionin [Load](https://webc.site/zh/ui/Load); pas dërgimit të suksesshëm, shfaqet «I dërguar» dhe [numërimi mbrapsht me unazë](https://webc.site/zh/ui/Countdown). Me kalim mbi, prekje ose fokus me tastierë mund të shihet njoftimi për dërgim të ri. Gjatë dërgimit dhe numërimit mbrapsht, dërgimi i përsëritur nuk lejohet. Çmontimi i komponentit e ndërpret kërkesën e dërgimit.
- Pas dërgimit të suksesshëm, fokusi kalon në fushën e hyrjes së kodit të verifikimit. `code.value` është varg që ruan zerot në fillim. Kur ndërron llogaria ose dërgimi përfundon me sukses, kodi i vjetër i verifikimit dhe njoftimi përkatës i gabimit fshihen bashkë. Kur kthehet llogaria e mëparshme, rikthehet koha e mbetur.
- `unmount()` çmonton dy rreshtat, anullon kërkesën dhe pastron kodin e verifikimit, timerin dhe dëgjuesit.

## Formulari ka tashmë një fushë hyrjeje për llogarinë

Në shembull, `initSender` është funksioni `init` i eksportuar nga ky komponent.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Kodi i verifikimit', 'Ju lutemi, vendosni kodin e verifikimit nga emaili')
```

`account` është një fushë hyrjeje origjinale ekzistuese, e menaxhuar nga formulari. Përdorimi i së njëjtës `mount` mund të ruajë numërimin mbrapsht ndërmjet formularëve. Hyrja me SMS, regjistrimi dhe rikthimi i fjalëkalimit krijojnë dërgues të veçantë, secili me numërim të pavarur.

Kur kombinohet me [InputPhone](https://webc.site/zh/ui/InputPhone), përdorni `mount(form, phone.input, phone.number)`. Parametri i tretë opsional është një funksion që lexon vargun e llogarisë; dërgimi, verifikimi i ndryshimit të llogarisë dhe numërimi mbrapsht përdorin numrin e plotë të kthyer prej tij.
