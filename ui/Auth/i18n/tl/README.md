# Pag-log-in, pag-rehistro, at pagpapalit ng maraming account

Patakbuhin ang `webc add Auth`; kung kailangan ang built-in na settings page, patakbuhin din ang `webc add UserConf`. I-bind muna ang interface ng account management, pagkatapos ay piliin ang mga paraan ng pag-log-in na ibubuksan. Maaaring hiwalay na i-enable ang email, phone password, SMS, at third-party authorization.

Maaaring hiwalay na i-subscribe ang status ng account. Ilo-load ang form at list ng account kapag binuksan ang login box o i-mount ang embedded view; ipinapakita ang `Load` habang naghihintay. Pagkatapos isara ang modal, hindi na i-mount ang mga huling dumating na module.

## Pagsimula ng account management

Ang unang limang parameter ng `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` ay mga function na ibinibigay ng application. Sa halimbawa, ang `initSettings` ay ang `init` ng [UserConf](https://webc.site/zh/ui/UserConf). Ang ika-6 na parameter ay ang mount function ng settings page; kapag hindi ilagay, itinatago ang entry ng settings. Ang ika-7 na parameter ay ang Markdown URL ng user agreement. Kung user agreement lang ang kailangan, `undefined` ang ilalagay sa ika-6 na posisyon.

```js
const settings = initSettings(loadProfile).push(nameField(rename)),
  offAccounts = init(
    accountLi,
    switchAccount,
    signout,
    signoutAll,
    forget,
    settings,
    '/legal/$LANG/terms.md'
  ),
  offEmail = setEmail(loginEmail),
  offWatch = onAuth(renderUser, showError),
  user = await authOpen()

if (user) {
  const [, name] = user
  showName(name)
}
```

## Mga setting ng account

Pwedeng ipakita ang 「Settings」 sa action menu ng kasalukuyang account at ng ibang naka-log-in na account. Pagkatapos i-click, buksan ang profile ng napiling account sa parehong modal habang pinapanatili ang kasalukuyang identity sa pag-log-in. Ang button sa kaliwang itaas ay bumabalik sa listahan, at ang close button sa ibaba ay nagtatapos ng modal. Walang entry ng settings ang mga na-exit na account.

I-ma-mount ng `settings(dom, uid, refresh, onBack)` base sa user ID at nagbabalik ng unmount function. Ang custom settings page ay tumatawag sa `onBack()` upang bumalik sa list ng account. Pagkatapos matagumpay na ma-save ang profile, tawagin ang `refresh()` para i-update ang list ng account. Gamit ang [UserConf](https://webc.site/zh/ui/UserConf), maaaring sunod-sunod na idagdag ang avatar, username, multiple email, multiple phone number, password, at custom fields. Sa demo, `123456` ang verification code at `demo` ang original password. Ang mga pagbabago ay nasa kasalukuyang page lang.

## Ano ang ibinabalik kapag matagumpay ang pag-log-in

Pagkatapos ng matagumpay na pag-log-in gamit ang email password, phone password, SMS verification code, o third-party login, lahat ay nagbabalik ng `[uid, name]`. Ang pagrehistro at pag-log-in, at ang pagpapalit ng account, ay nagbabalik din ng dalawang value na ito. Ang `uid` ay positive integer na user ID na itinalaga ng server, at ang `name` ay string ng nickname. Ipinapakita ng UI ang nickname, at palaging ginagamit ang `uid` sa mga operasyon ng account.

- Kapag matagumpay ang `loginEmail(email, password)`, nagbabalik ito ng `[1, 'Mira']`.
- Kapag ang `loginPhone(phone, password)` at `loginSms(phone, code)` ay gumagamit sa iisang account, parehong nagbabalik ng `[4, 'Noah']`.
- Kapag matagumpay ang WeChat authorization gamit ang `authorize(type_id, uid)`, halimbawa, nagbabalik ito ng `[1042, '林夏']`.

Mga demo data lang ang mga ito. Pwedeng direktang i-return ng lahat ng backend callback ang result, o i-return ng Promise na nagre-resolve sa result na iyon. Kapag matagumpay ang pag-log-in, dapat nakabuo na ng session ang server; sa susunod na query ng `accountLi()`, mababasa ang katumbas na `uid` at `name`, at ang status ng row na iyon ay `CURRENT`.

## Ano ang ibinabalik ng list ng account

Nagbabalik ang `accountLi()` ng array ng account rows, kung saan ang format ng bawat row ay `[uid, name, state, method, account?, avatar?]`. Kapag walang record, nagbabalik ang `[]`. Kapag nabigo ang query, maglalabas ng error, at may retry sa UI.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- Ang `uid` at `name` ay kakatulad ng resulta ng pag-log-in. Isang row bawat user. Kapag ang isang phone number ay lumipat mula sa password sa SMS login, ia-update ang `method` ng orihinal na row.
- Kinakatawan ng `state` ang status ng account. `CURRENT` (2) ay kasalukuyang account, `SIGNIN` (1) ay ibang naka-log-in na account, at `EXITED` (0) ay na-exit na account. Isang row lamang ang maaaring kasalukuyang account.
- Ang `method` ay numeric code para sa paraan ng pag-log-in. `EMAIL` (1) para sa email, `PHONE` (5) para sa phone password, at `SMS` (4) para sa SMS. Para sa third-party login, direktang ilagay ang platform ID mula sa `setProvider`.
- Ang `account` ay string ng email o phone number, ginagamit para sa display sa list at sa pre-fill kapag mag-log-in ulit. Pananatilihin ng phone number ang country code at leading zeros. Kapag pareho ang account at nickname, isang beses lang ito ipinapakita.
- Ang `avatar` ay opsyonal na [avatar](https://webc.site/zh/ui/Avatar) image URL. Kapag may avatar ang third-party account, blank string ang ilalagay sa ika-5 na column; kung wala, pwedeng tapusin sa ika-4 na column. Kung hindi ipinasa ang URL o nabigo ang load, hindi ipinapakita ang avatar, unang letra ng nickname, o placeholder image. Nasa dulo ng row ang avatar; ang avatar ng mga na-exit na account ay kulay gray.

Halimbawa, sa `[1042, 'Lin Xia', CURRENT, 15]`, tumutukoy ang `1042` sa user at ang `15` sa WeChat. Platform ID lang ang ibinabalik ng backend; magkasamang ginagamit ng listahan at ng button sa pag-login ang pangalan ng platform mula sa `setProvider`, na ipinapakita bilang 「WeChat」 sa wikang Tsino at 「WeChat」 sa wikang Ingles. Hindi ipinapakita ng interface ang user ID o platform ID.

## Pagpapalit, pag-logout, at pagtanggal

- Lumilipat ang `switchAccount(uid)` sa isang naka-log-in na account o sa kasalukuyang account; kapag matagumpay, nagbabalik ito ng `[uid, name]`.
- Nangungungo ang `signout(uid)` sa isang account; kapag matagumpay, nagbabalik ito ng `ACCEPTED`, pinapanatili ang row, at binabago ang status sa `EXITED`.
- Nangungungo ang `signoutAll()` sa lahat ng account sa device; kapag matagumpay, nagbabalik ito ng `ACCEPTED` at pinapanatili ang lahat ng record.
- Nag-aalis ang `forget(uid)` sa server ng display record ng na-exit na account mula sa local list; kapag matagumpay, nagbabalik ito ng `ACCEPTED`. Pwede pa ring mag-log-in ulit ang user.

Ang value ng `ACCEPTED` ay `1`. Kapag tinanggihan ang mga operasyong nabanggit, nagbabalik ang `REJECTED` (0); kapag may exception sa request, maglalabas ng error. Habang nagsasagawa ng operasyon, ipinapakita ang [Load](https://webc.site/zh/ui/Load) animation sa lugar ng button. Pagkatapos matagumpay, muling ina-query ang list; kapag nabigo, pwede mong subukang muli.

Ang pagsara ng modal ay nagtatapos lamang sa paghihintay ng UI. Ang mga naimpluwensyang operasyon—pag-log-in, pagrehistro, pag-reset ng password, pagpapalit, pag-logout, at pagtanggal—ay patuloy. Kapag matagumpay ang pagbabago ng session, i-refresh ng Auth ang mga naka-subscribe pa na list ng account at ipapapaalam ang ibang tab. Tanging ang `send` callback para sa verification code lamang ang tumatanggap ng `AbortSignal`.

## Pag-enable ng mga paraan ng pag-log-in ayon sa pangangailangan

Isang beses i-configure ang bawat channel. Kapag nabigo ang pagpapatunay ng pag-login, ibinabalik ang `REJECTED` (0); kapag hindi rehistrado ang account, ibinabalik ang `NOT_REGISTERED` (-1). Kapag may exception sa request, nagta-throw ng error. Ini-import ang lahat ng constant mula sa `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- Pinapagana ng `setEmail(loginEmail, send?, reset?, signup?)` ang pag-login gamit ang email at password.
- Pinagsasama ng `setSms(loginSms, loginPhone, send, reset?, signup?)` ang configuration ng pag-login gamit ang SMS at pag-login gamit ang mobile at password.
- Kung mobile at password lang ang gagamitin, maaaring tawagin ang `setSms(undefined, loginPhone)`. Kung SMS lang ang gagamitin, maaaring tawagin ang `setSms(loginSms, undefined, sendSms)`. Gumagamit ang login page ng [TabLine](https://webc.site/zh/ui/TabLine) para magpalit ng channel. Kapag pinagana ang dalawang paraan ng pag-login gamit ang mobile, magpalit gamit ang [DropChoice](https://webc.site/zh/ui/DropChoice) sa tabi ng 「Pag-login gamit ang mobile」. Hindi nagbabago ang pamagat, at ipinapakita ng arrow ang kasalukuyang paraan. Pinapanatili ang numero ng telepono, at inaalis ang laman ng password at verification code.
- Kapag muling na-configure, mapapalitan ang buong channel. Maaaring tawagin ang `offEmail()`, `offSms()`, o `offProvider()` para i-unregister ang kani-kanilang buong pangkat ng callback.

## Area code ng mobile

Parehong ginagamit ng pag-login gamit ang mobile at password, pag-login gamit ang SMS, pagpaparehistro, at pag-reset ng password ang [InputPhone](https://webc.site/zh/ui/InputPhone). Maaaring mag-filter sa pamamagitan ng paglalagay ng area code, pangalan ng rehiyon, o dalawang letrang code ng rehiyon. Maaari ring i-paste ang buong numero sa field ng numero ng telepono. Kapag nagpalit ng paraan ng pag-login o wika ng interface, pinapanatili ang numerong nailagay at ang area code.

Tinatawagan ng Auth ang `setName('auth')` para i-save ang huling numerong telepono, area code, at rehiyong inilagay sa `webc:phone:auth` ng localStorage ng device. Nagsi-sync ang datos sa pagitan ng mga tab na may parehong origin, at hindi sine-save ang mga password at verification code. Kapag muling nag-login sa isang tinukoy na account, inuuna ang pag-autofill ng account na iyon. Kung walang record, hinuhulaan ang default na area code batay sa kasalukuyang wika ng interface. Pagkatapos i-clear ang numero ng telepono, pinapanatili ang area code. Makikita rin ng ibang taong gumagamit ng shared device ang mga naka-save na numero.

Tumatanggap ang lahat ng callback ng mobile ng string na may plus sign at area code. Halimbawa, kapag pinili ang +86 at inilagay ang `13800000000`, tatawagin ang `sendSms(SMS, '+8613800000000', signal)` sa pagpapadala, at ang `loginSms('+8613800000000', '123456')` sa pagpapatunay. Ginagamit din ang format na ito sa pag-autofill ng listahan ng account. Kapag pinalitan ang area code, nalilinis ang verification code; kapag bumalik sa orihinal na numero, maipagpapatuloy ang dating countdown para sa muling pagpapadala.

## Pagpaparehistro at Pag-reset ng Password

Parehong ginagamit ng email at mobile ang mga sumusunod na format ng callback. Ang `account` ay ang email o numero ng telepono ng kasalukuyang channel, at ang `code` ay string ng verification code na pinapanatili ang mga nauunang zero. Kapag nabigo ang pagpapatunay, ibinabalik ang `REJECTED`. Kapag may exception sa request, nagta-throw ng error.

- Kapag matagumpay, ibinabalik ng `send(kind, account, signal)` ang bilang ng segundo bago muling payagan ang pagpapadala. Sa demo, `60` ang default na ibinabalik; sa aktuwal na integration, gamitin ang bilang ng segundong ibinabalik ng server. Ang `kind` ay `SMS` (4) para sa pag-login gamit ang SMS, `SIGNUP` (2) para sa pagpaparehistro, o `RESET` (3) para sa pag-reset ng password. Hiwalay ang timer ng [InputCode](https://webc.site/zh/ui/InputCode) ayon sa gamit, channel, at account, at naka-disable ang send button habang nagpapadala at habang nagda-countdown.
- Kapag matagumpay, nagbabalik ang `reset(account, newPassword, code)` ng `ACCEPTED`. Kailangang pagsabaying i-configure para sa channel na ito ang pagpapadala ng verification code at password login. Pagkatapos magtagumpay, babalik sa password login page ng channel na ito.
- Nagpaparehistro at nagla-log in ang `signup(account, name, password, code)`; kapag matagumpay, nagbabalik ito ng `[uid, name]`. Kailangan ding i-configure ang pagpapadala ng verification code para sa channel na ito. Kapag nagbalik ng `NOT_REGISTERED` ang login, maaaring magpatuloy sa proseso ng pagpaparehistro. Kung pagpaparehistro lamang ang naka-enable, maaaring tawagin ang `setEmail(loginEmail, send, undefined, signup)`.
- Kapag nag-click upang magrehistro o mag-reset ng password, tutukuyin ang entry point batay sa mga channel na magagamit para sa operasyong ito. Kung suportado ang dalawa, piliin muna ang mobile number o email; kung isa lamang ang suportado, direktang punan ito; kung walang magagamit na channel, itago ang entry point. Pagbalik sa selection page, panatilihing magkahiwalay ang email at mobile number. Gamitin muli ang [InputPassword](https://webc.site/zh/ui/InputPassword) para sa password field.
- Kapag ibinigay ang `agreementUrl`, ipapakita ang 《Kasunduan ng User》 sa ilalim ng button ng pagpaparehistro. Kapag na-click, bubuksan ang dokumento gamit ang [BoxMd](https://webc.site/zh/ui/BoxMd), at papalitan ang `$LANG` sa address ng kasalukuyang wika. Pagkatapos isara ang kasunduan, mananatili ang orihinal na form at countdown ng verification code. Kung hindi ibinigay ang address, itatago ang buong linya.

## Pag-log in sa pamamagitan ng third party

Ipinapakita ng `setProvider(authorize, provider_li)` ang mga platform ayon sa pagkakasunud-sunod sa listahan. Ang authorization callback ay `authorize(type_id, uid)`.

- Kapag na-click ang button ng platform, ang `uid` ay `0`. Kapag muling nag-authorize mula sa isang account na na-log out, ipasa ang numeric user ID ng linyang iyon upang makilala ang maraming account sa iisang platform.
- Kapag matagumpay ang authorization, nagbabalik ito ng `[uid, name]`. Halimbawa, pagkatapos mag-log in ng user na 「Lin Xia」 gamit ang WeChat, ipapakita sa pangunahing linya ang 「Lin Xia」, at sa pangalawang linya ang 「WeChat」.
- Kapag kinansela ng user ang authorization, maaaring direktang mag-`return` o magbalik ng `null`. Mananatili sa pop-up ang orihinal na page, mga napunang nilalaman, at orihinal na prompt, at maaaring subukan muli. Papasok lamang sa proseso ng pagpaparehistro ayon sa configuration kapag malinaw na nagbalik ng `NOT_REGISTERED`.
- Ang type ID ng platform ay dapat tumugma sa `method` sa account record ng server; gumamit ng mga positive integer na hindi nag-uulit at hindi kasama ang `1` hanggang `5`.

```js
const offProvider = setProvider(authorize, [
  ['Account ng Kumpanya', 'CompanyLogin', 21],
  ['Account ng Partner', 'PartnerLogin', 22]
])
```

Bawat linya ay `[Pangalang Ipapakita, Pangalan ng CSS Class, Type ID]`. Gumagamit ang icon ng SVG background image. Ang parehong pangalan ng class ay inilalapat nang sabay sa inline button ng [DropBar](https://webc.site/zh/ui/DropBar) at sa pop-up panel ng [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

Nagbibigay ang `./ui/Auth/providers.js` ng listahan ng halimbawa para sa siyam na platform at nag-i-import ng katugmang mga estilo. Maaari kang pumili, mag-ayos ng pagkakasunud-sunod, at magbago ng mga type ID ayon sa negosyo. Para sa ganap na pagpapasadya, i-import lamang ang `setProvider` at magbigay ng sarili mong mga estilo.

## Mga Session at Pagsi-sync

- Sa unang pag-subscribe, kino-query ng `onAuth(renderUser, showError?)` ang account, at pagkatapos ay ipinapasa nito ang kasalukuyang user ID at listahan sa `renderUser(uid, rows)`. Kung walang kasalukuyang account, `0` ang ID. Kapag nabigo ang query, `showError(error)` lamang ang tatawagin. Hindi kailangang mag-return ng value ang alinman sa dalawang callback.
- Pinapagana ng `setBroadcast('app:auth')` ang pag-sync sa mga tab na may magkatulad na origin. Nagpapadala lamang ng mga notification para sa refresh ang channel, at kani-kaniyang kino-query ng bawat page ang account. Kapag binago ng app ang session sa ibang bahagi, tawagin ang `await authRefresh()`. Hinihintay nitong matapos ang refresh na ito, at ipinapasa ang listahan sa pamamagitan ng `onAuth`.
- Ang `init`, `onAuth`, at bawat `setXxx` ay nagbabalik ng hiwalay na function para sa cleanup. Kapag umalis sa page, tawagin ang `offWatch()` upang kanselahin ang subscription. Kapag lumipat ng app, tawagin ang `offAccounts()`, `offEmail()`, at iba pa upang palayain ang configuration.
- Kapag kailangan ng nakahiwalay na login instance, gamitin ang named export na `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. Nagbabalik ang `methods(channel)` ng array ng mga callback para sa channel na iyon, nagbabalik ang `providerLi()` ng `[function ng awtorisasyon, listahan ng mga platform]`, nagre-render ang `renderAvatar` ng avatar ng account, at ang `phone_name` ay ang pangalan ng draft ng mobile number. Ibinabalik nito ang `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` para sa hiwalay na instance, samantalang ang default export ng module at ang `setEmail`, `setSms`, `setProvider` ay nakikipagbahagi ng iisang app-level instance.

## Mga Pop-up at Naka-embed

Na-bind na ang `authOpen(dom?)` sa [Box](https://webc.site/zh/ui/Box), na sa default ay i-mount sa root node ng pahina. Sa matagumpay na pag-log in o pagpalit, ibinabalik ang `[uid, name]`; kapag pinagsara, pinkansela, o hindi pa ininisyal, ibinabalik ang `false`. Pagkatapos i-close, ibinabalik ang focus. Kung kailangan mong manuhaw ng i-close ang dialogo kapag nag-unload ang pahina, tumawag ng `const [result, close] = authDialog(dom)`, at gumamit ng `await result` upang makakuha ng parehong resulta.

Kapag ginagamit nang in-embed, gamitin ang default na export na `Auth`. Tumawag ng `const unmount = Auth(dom, onDone)` para i-mount; kapag matagumpay, ekuwihin ang opsyonal na callback na `onDone([uid, name])`. Kapag lumalabas sa pahina, tumawag ng `unmount()`.

## Awtomatikong magpopo-out kung ang request ay nangangailangan ng pag-log in

Magtaas ng `webc add api` at patawad ng [init(url)](https://webc.site/zh/ui/api) sa entry ng application. Sa default na konfigurasyon, pinrosesong `NeedSignin` ang [Auth.hix](https://webc.site/zh/ui/Auth.hix). Nagbabahagi ang mga concurrent na request ng iisang dialogo, at bawat request ay may hawak ng orihinal na error. Pagkatapos mag-log in, ang business na logic ang pumipili kung magre-retry. Kung gumagamit ka lamang ng ihiwalay na login box, hindi kailangang i-configure ang RPC.

Kapag binubunduhin ang na-generate na login RPC sa account API, panatilihing orihinal ang return value. Ang login API ay dapat payagan ang mga guest na tumawag.

```js
setEmail(loginRpc)
```

## Account at password para sa demo

Hindi nakakonekta sa totoong serbisyo ang demo, huwag ilagay ang totoong password. I-click ang 「Ibalik ang demo」 upang i-restore ang initial na account.

- Mira · `mira@example.com` · Password `demo` · Kasalukuyang account
- Kai · `kai@example.com` · Password `demo` · Naka-log in na, i-click para lumipat
- Alex · `demo@example.com` · Password `demo` · Naka-log out na, i-click para mag-log in muli
- Sa login page ng email, ilagay ang `new@example.com` at anumang demo password, pagkatapos isumite ay piliin ang「Magrehistro gamit ang email」; napunan na ang email, ikaw ang magtatakda ng nickname at password. Para sa mobile login, piliin ang +86 at ilagay ang `13800000000`, password `demo`; maaari ring lumipat sa SMS login. Ang demo verification code para sa pagrehistro, pag-reset ng password, at SMS login ay `123456` lahat. Habang ipinapadala, Load animation lang ang ipinapakita; habang nagpapadala at sa loob ng 60-segundong countdown para sa muling pagpapadala, naka-disable ang send button. Pagkatapos matagumpay na maipadala, ipapakita sa button ang「Naihatid na ang verification code」at ang natitirang segundo; maaari pang magpatuloy sa pagpuno sa input field.
- Maaaring mag-log in gamit ang third-party account sa pamamagitan ng Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab, at Facebook. Pindutin ang dropdown arrow para maranasan ang mas maraming paraan ng pag-log in. Ang WeChat demo user ay si 「Lin Xia」. Ang pagpapalit ng wika ay binabago lamang ang display name ng platform. Lahat ng authorization ay local simulation lamang.

## Pag-sync ng maraming tab

Buksan ang dalawang demo page sa iisang browser, at buksan ang listahan ng account sa bawat isa. Sa unang page, lumipat kay Kai; sabay na iaangat sa itaas ang kasalukuyang account sa pangalawang page. Subukan din ang pag-log out o pag-alis ng account. Mananatili ang mga input sa login at registration form na kasalukuyang pinupunan.

Ginagamit ng demo ang local storage na may parehong origin para gayahin ang backend; ang listahan ng account ay nagbabahagi lamang ng numeric ID, login status, at paraan ng login. Ang mobile number ay gumagamit ng hiwalay na `webc:phone:auth-demo`; i-click ang「I-reset ang demo」para burahin ito. Ang nickname at password ay nakaimbak lamang sa memorya ng kasalukuyang page; sa ibang page, ang mga account na sariling ginawa ay ipapakita bilang「Demo user」. Kapag opisyal nang i-integrate, gamitin ang `setBroadcast` para i-configure ang broadcast channel.

## Login at pamamahala ng account

- Laging nasa unang posisyon ang kasalukuyang account. I-click ang row ng account o ang arrow pakanan para pumasok sa account na iyon. I-click ang naka-log out na account para mag-log in muli.
- Sa desktop, kapag i-hover o i-focus gamit ang keyboard ang row ng account, ipapakita ang mga action button sa mismong posisyon ng avatar. Sa mga touch device, palaging nakikita ang mga action button. I-click ang dropdown triangle sa kanan ng account, at piliin ang「Log out」para mag-log out sa account na iyon. I-click ang trash icon para alisin ang display record ng naka-log out na account.
- Ang「Mag-log out sa lahat」sa kanang bahagi sa ibaba ng listahan ay magla-log out sa lahat ng account sa device na ito, habang pinapanatili ang mga record. Pagkatapos mag-log out sa lahat,「Magdagdag ng account」na lang ang ipapakita.
- Kapag maraming account, sasakupin ng listahan ang hanggang 40% ng taas ng viewport. Maaari itong i-scroll gamit ang scroll wheel, touch, o pag-drag sa scroll bar.
- I-click ang「Magdagdag ng account」sa kaliwa para pumasok sa login form; i-click ang back arrow sa kaliwang itaas para bumalik sa listahan ng account. Kapag may dalawang paraan para magrehistro o mag-reset, ang back arrow ng form ay babalik muna sa selection page bago bumalik sa orihinal na paraan ng login. Kapag lumipat mula sa SMS login patungong registration, mananatili ang mobile number pagbalik, at buburahin ang verification code.
- Nakaayos sa isang row ang mga button ng third-party login ayon sa magagamit na lapad. Kapag kulang ang espasyo, i-click ang「Higit pang paraan ng login」para i-expand ang icon panel, gamitin ang arrow key para pumili ng platform, at pindutin ang Enter para mag-log in.
- Maaaring magpalitan sa pagitan ng pag-log in gamit ang email at mobile number. Kapag nagpalit, pananatilihin ang email at mobile number, habang lilinisin ang password at verification code. Pagkatapos ng matagumpay na pag-reset ng password, babalik ito sa password login ng kaukulang channel.
