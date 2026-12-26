# Kunmeti Kontajn Agordojn laŭ Bezon

Uzu `init(load)` por krei agordan paĝon kaj `push`-u kampojn laŭ montradordo. Ĉiu instanco agordiĝas sendepende; kampoj ne aldonitaj ne montriĝas. Minimuma agordo postulas nur unu kampon.

```js
const settings = init(load).push(nameField(rename))
```

Kiam oni malfermas la agordan paĝon, unue montriĝas `Load`; post la dato-preteco montriĝas resumo. Menuoj kaj forigo-konfirma kestoj ŝarĝiĝas nur kiam oni malfermas la kontaktliston; dum ŝarĝado montriĝas `Load`. Korrespondantaj telefonnumero-enskrivaj, kontrolkodaj, paŝfrazaj aŭ bildkrizopaj komponentoj ŝarĝiĝas nur kiam oni eniras la redakcian paĝon. Oni povas reveni dum la atendo; malfruaj rezultoj ne kovras la aktualan paĝon.

La ŝaltilo «Jam Ekzistas Profila Bildo» en la demonstracio servas por kompari la du enirejojn: alŝuto kaj krizopo. Post fermado kaj remalfermo, la laste konservita profilo-bildo restoras. La ŝaltilo tuŝas nur la demonstracion; kiam integrita, la montra stato determiniĝas de la profilo-bilda adreso en la datumoj.

## Kombinitaj Kampoj

`push(...field_li)` revenas la saman montadon-funkcion, subtenante ĉenajn vokiĝojn. Kampoj aldonitaj dum la paĝo estas malfermita: la ekzistantaj enskriboj kaj la kontrolkoda inversa nombrilo konserviĝas.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` estas `init` de [Auth](https://webc.site/zh/ui/Auth). Oni povas ankaŭ rekte voki `const unmount = settings(dom, uid, onSaved, onBack)`. Kiam oni transdonas `onBack`, la ĉefpaĝo montras revenbutonon. Post sukcesa konservado, la elektebla `onSaved` vokiĝas por eksteren anonci la friskaĝon de la kontlisto. Por forlasi la paĝon, voku `unmount()`.

## Maniero de redaktado

- Kiam ne havas profilbildon, montri 「profilbildo」; klaku la tekston aŭ la pilkon por rekte elekti bildon. Kiam jam havas profilbildon, klaku la bildon aŭ la pilkon por eniri [ImgCrop](https://webc.site/zh/ui/ImgCrop), kie povas re-kortigi aŭ ŝanĝi la bildon. La profilbildo ĝisdatiĝas nur post konservado.
- Usonomon oni redaktas surloke per [InlineEdit](https://webc.site/zh/ui/InlineEdit). Enpremo konservas, Esc nuligas.
- Pasvorto kaj kontakta informo redaktatas en apartaj paĝoj. Revenante, la nesenditaj enhavoj forĵetas. La ĉefa paĝo de la agordoj montras nur la ĉefan retpoŝta adreson kaj la ĉefan telefonnumeron.

## Aliri la datumojn

`load(uid, signal)` revenas `[uza nomo, listo de retpoŝtaj adresoj, listo de telefonnumeroj, adreso de la profilbildo, ĉu pasvorto estas metita]`. Ĉiu kontakto estas `[valoro, ĉu ĉefa]`. Ĉiu speco de kontakto havas po unu ĉefan ensigon; por malplena listo oni uzas `[]`, por manko de profilbildo oni uzas malplenan ŝnuron. Ne revenu la pasvorton.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` estas la ID de la uzo de tiu linio, kiu malfermis la agordojn, kaj eble malsamas de la nuna konto. La servilo laŭ tiu ID kontrolu la ensalutan staton kaj la operacian permeson. Malsukcesa ŝargo povas esti riprovita; forlasante la agordan paĝon, oni nuligas la ŝargon kaj ignoras la malfruitajn rezultojn.

## Konservado de la kontodatumoj

Kallbackoj povas aŭ rekte rezulton aŭ Promeson revenigi. Escepte de dosierŝargado kaj sendado de kontrolkodoj, sukcesa konservado revenigas `1`, rifuzo revenigas `0`, kaj eraroj en petoj rekte eltiritas. Ĉe malsukceso la enigo konserviĝas. Dum konservado dubla sendado estas malpermesita. Post reveno aŭ fermaĵo de la pop-fenestro, jam senditaj operacioj daŭre ekzekutas, kaj post sukceso eksterne freŝigo estas anoncita.

- `rename(uid, name)` konservas la uzantnomon kun eksteraj spacoj forigitaj, kiu korespondas al la montra nomo en la konto-listo.
- `upload(uid, file)` akceptas la trankortigitan 512 × 512 PNG-dosieron. Ĉe sukceso reveniĝas montra blazona adreso, ĉe malsukceso malplena ŝnuro. Per `avatarField(upload, renderAvatar)` la blazona montriĝo estas propretebligata; `renderAvatar(dom, url)` revenigas elŝovendan funkcion. La blazona adreso devas esti legebla de kanvo. Se la montra valoro estas rimeda identigilo, la tria parametro `source(value, container)` povas esti enmetita por revenigi legeblan bildadreson.
- La kvarta parametro de `avatarField(upload, renderAvatar, source, min_size)` specifas la minimuman trankortigitan flankon sur la originala bildo. Defaŭle 256 pikseloj estas konservitaj por duobla montra skalo. Kun la defaŭta montriĝo oni povas skribi `avatarField(upload, undefined, undefined, 320)`. Ĉe fiasko de bildodekodo aŭ nesufiĉaj dimensioj konservado ne eblas.
- `changePassword(uid, current, next)` ŝanĝas la pasvorton. Ĉe la unua enigo de pasvorto `current` estas malplena ŝnuro. La interfaco komparas la dufoje enigitan novan pasvorton, kaj la servilo kontrolas la aktualan kaj la novan pasvorton.

## Pluraj retpoŝtadresoj kaj telefonnumeroj

La du specoj de kontaktoj uzas saman aron da operacioj. La unua frapo al la krajono rekte aldonas. Se jam ekzistas rekordo, frapo al la krajono eniras en la administradon de la listo; la plus-signa butono ĉe la fundo permesas aldoni pliajn rekordojn. Ĉiu ero estas redaktable. La menuo de aliaj eroj permesas fari ĝin ĉefa aŭ konfirmi ĝian forigon. Por forigi la ĉefan eron, unue faru la alian eron ĉefa.

- `send(uid, value, signal)` sendas kontrolkodon al nova retpoŝtadreso aŭ telefona numero kaj revenas la resend-vartsekundojn. Malsukcesa sendo ĵetadas ekscepcon. Annulo de redakto haltigas la sendon. La telefona numero enhavas internacian zonan numeron, ekzemple `+8613900000000`.
- `save(uid, previous, value, code)` kontrolas kaj aldonas aŭ anstataŭas kontaktaĵon. Dum aldono `previous` estas malplena ĉeno, kaj la unua ero aŭtomate fariĝas la ĉefa ero. Dum anstataŭado oni konservas la originan ĉefan staton.
- `primary(uid, value)` faras la indikan valoron la sola ĉefa ero de tiu speco. La originala ĉefa ero restas kiel kutima ero.
- `remove(uid, value)` forigas neĉefan eron.

## Ekstendo

`settings.push(customField)` aldonas customan komponenton. `customField(dom, uid, profile, onSaved, open)` ricevas la munta nodon, la ID-on de la uzanto, la nunan profilon, la reŝarĝan rekurson kaj la funkcion por malfermi subpaĝon. La komponento povas uzi [EditRow](https://webc.site/zh/ui/EditRow); post sukcesa konservado ĝi vokas `onSaved?.()`, kaj revenas demuntan funkcio por liberigi siajn observantojn kaj fontojn.

Vokado de `open(view)` eniras subpaĝon. `view(body, setTitle, back)` montas la enhavon en `body`, vokas `setTitle(text)` por ĝisdatigi la titolon, kaj revenas demuntan funkcio. Post sukcesa konservado aŭ annulo, vokas `back()`. Por plurnivelaj paĝoj, oni povas uzi `open(view, previous)` por indiki kiel rekonstrui la antaŭan paĝon; se forlasata, oni revenas al la ĉefa agorda paĝon.
