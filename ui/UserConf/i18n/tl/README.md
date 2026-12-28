# Pagbubuo ng Mga Setting ng Account Ayon sa Pangangailangan

Gumamit ng `init(load)` upang lumikha ng settings page, at i-push ang mga field ayon sa order ng display. Ang bawat instance ay may sariling setup, at ang mga field na hindi isama ay hindi ipapakita. Sa minimum na configuration, isang field lamang ang kailangan.

```js
const settings = init(load).push(nameField(rename))
```

Kapag binubuksan ang settings page, ipapakita muna ang `Load`, at pagkahanda ng profile, ipapakita ang overview. Kapag binubuksan ang list ng contacts, doon lang magla-load ang menu at delete confirmation dialog; habang na-load, ipapakita ang `Load`. Kapag pumasok sa edit page, doon lang magla-load ang corresponding na phone number input, verification code, password, o image crop component. Puwedeng bumalik habang naghihintay, at ang mga result na malunod ay hindi o-overwrite ang kasalukuyang page.

Ang toggle na「May Avatar」sa demo ay ginagamit para ihambing ang upload at crop na entry points. Kapag i-off at i-on ulit, babalik ang huling naka-save na avatar. Ang toggle ay apektado lang ang demo; kapag in-integrate, ang avatar URL sa profile ang nagdedesisyon ng display status.

## Mga Combined na Field

Ang `push(...field_li)` ay nagbabalik ng iisang mount function at suportado ang chaining. Kapag nagdadagdag ng field habang bukas ang page, ang mga existing na input at verification code countdown ay mananatili.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

Ang `initAuth` ay ang `init` ng [Auth](https://webc.site/zh/ui/Auth). Pwedeng tawagin direkta ang `const unmount = settings(dom, uid, onSaved, onBack)`. Kapag may `onBack` na ipasa, ang home page ay magpapakita ng back button. Pagkatapos ng matagumpay na save, tatawagin ang optional na `onSaved` upang abisan ang external na refresh ng list ng accounts. Kapag umalis sa page, tatawagin ang `unmount()`.

## Paraan ng Pag-e-edit

- Kapag walang avatar, ipapakita ang「Avatar」; i-click ang text o pencil para direktang pumili ng image. Kapag may avatar na, i-click ang image o pencil para pumasok sa [ImgCrop](https://webc.site/zh/ui/ImgCrop), at maaaring i-re-crop o palitan ang image. Pag-save lang ang pag-update ng avatar.
- Ang username ay e-e-edit in-place gamit ang [InlineEdit](https://webc.site/zh/ui/InlineEdit). Enter para i-save, Esc para i-cancel.
- Ang password at contact details ay e-e-edit sa sariling page. Kapag bumabalik, tatanggalin ang hindi pa na-submit na content. Ang home page ng settings ay ipapakita lamang ang primary email at primary phone number.

## Pagbasa ng Profile

Ang `load(uid, signal)` ay nagbabalik ng `[username, list ng email, list ng phone number, URL ng avatar, mayroon bang password]`. Ang bawat contact item ay `[value, primary ba]`. Ang bawat uri ng contact ay may isang primary item lang; ang empty list ay `[]`, ang walang avatar ay empty string. Huwag ibalik ang password.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

Ang `uid` ay ang user ID ng row na binuksan ang settings nito, at maaaring magkaiba sa kasalukuyang account. Ang server ay dapat i-check ang login status at operation permissions gamit ang ID na iyan. Kapag nabigo ang load, maaaring i-retry; kapag umalis sa settings page, ma-cancel ang load at mai-ignore ang mga late na result.

## Paggabay ng Impormasyon

Ang callback ay maaaring direktang ibalik ang resulta, o maaari ring ibalik ang Promise. Maliban sa pag-upload at pagpadala ng verification code, kung matagumpay ang save, nagbabalik ang `1`; kung tinanggihan, nagbabalik ang `0`; at ang exception sa request ay direkta na itinatapon. Kapag nabigo, inaahon ang input. Ipinagbabawal ang paulit na pagsumite habang ina-save. Pagkatapos ibalik o isara ang popup, patuloy pa rin na gagawin ang mga operasyong naisumite; pagkatagumpay, inaabis pa rin ang labas na refresh.

- Ang `rename(uid, name)` ay nagbabago ng username na tinanggal na ang puti sa simula at wakas; tumutugma ito sa display name sa listahan ng account.
- Ang `upload(uid, file)` ay tumatanggap ng 512 × 512 PNG na na-crop na. Kung matagumpay, nagbabalik ng address ng avatar na maaaring ipakita; kung bigo, nagbabalik ng blangkong string. Maaaring gamitin ang `avatarField(upload, renderAvatar)` para i-customize ang display ng avatar; ang `renderAvatar(dom, url)` ay nagbabalik ng unmount function. Kailangan mabasa ng canvas ang address ng avatar. Kung ang display value ay identifier ng resource, maaaring magdagdag ng ikatlong parameter na `source(value, container)` na nagbabalik ng mabasahang address ng imahe.
- Ang ikaapat na parameter ng `avatarField(upload, renderAvatar, source, min_size)` ay nagtatakda ng minimum na haba ng gilid ng crop sa orihinal na imahe. Sa default, inilalagay ang 256 pixels base sa 2x display. Kapag ginagamit ang default rendering, maaaring isulat bilang `avatarField(upload, undefined, undefined, 320)`. Hindi ma-save kung nabigo ang decoding ng imahe o kulang ang laki.
- Ang `changePassword(uid, current, next)` ay nagbabago ng password. Kapag unang pagkakataong inuutok ang password, ang `current` ay blangkong string. Tinitingin ng interface na pareho ang dalawang bagong password; sinusuri ng server ang kasalukuyang password at ang bago.

## Maraming Email at Bilang ng Mobile

Parehong set ng operasyon ang ginagamit ng dalawang uri ng contact. Ang unang pag-click sa pencil ay direktang nagdadagdag. Kapag mayroon nang record, ang pag-click sa pencil ay pumasok sa listahan ng pamamahala; ang button ng plus sa ibaba ay nagdadagdag pa ng record. Bawat isa ay ma-edit. Ang menu ng ibang mga item ay maaaring i-set bilang primary o kumpirmahin ang pag-alis. Para alisin ang primary item, unahin ang pag-set ng ibang item bilang primary.

- Ang `send(uid, value, signal)` ay nagpapaabot ng verification code sa bagong email o mobile number; nagbabalik ng bilang ng segundo sa paghihintay bago muling ipadala. Kung nabigo ang pagpadala, may exception na itinatapon. Kapag nakanseha ang pag-edit, tinatayang ang pagpadala. Ang mobile number ay kasama ang international area code, halimbawa `+8613900000000`.
- Ang `save(uid, previous, value, code)` ay nagpapatunay at nagdadagdag o nagpapalit ng contact. Kapag nagdadagdag, ang `previous` ay blangkong string, at ang unang record ay awtomatikong naging primary item. Kapag nagpapalit, pinapanatili ang orihinal na primary status.
- Ang `primary(uid, value)` ay nagse-set ng tinukoy na value bilang tanging primary item ng katyangan. Ang dating primary item ay naaahon bilang ordinaryong item.
- Ang `remove(uid, value)` ay nag-aalis ng non-primary item.

## Extension

Ang `settings.push(customField)` ay nagdaragdag ng custom component. Ang `customField(dom, uid, profile, onSaved, open)` ay natatanggap ang mount node, user ID, kasalukuyang profile, refresh callback, at function para buksan ang sub-page. Maaaring i-combine ng component ang [EditRow](https://webc.site/zh/ui/EditRow); pagkatagumpay ng save, tinatawag ang `onSaved?.()`; nagbabalik ng unmount function para i-release ang sariling mga listener at resource.

Tinatawag ang `open(view)` para pumasok sa sub-page. Ang `view(body, setTitle, back)` ay nagmumount ng content sa `body`; tinatawag ang `setTitle(text)` para i-update ang title; nagbabalik ng unmount function. Tinatawag ang `back()` kapag tagumpay ang save o nakanseha. Maaaring gumamit ng `open(view, previous)` sa mga multi-level page para itakda kung paano ma-rebuild ang nakaraang page; kung nalalagpas, bumabalik sa home ng settings.
