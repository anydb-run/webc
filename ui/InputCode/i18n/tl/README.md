# Pag-input ng Verification Code at Countdown para sa Muling Pagpapadala

Patakbuhin ang `webc add InputCode`. Isang component ang magmo-mount ng dalawang input box (account at verification code), at magse-set ito ng dalawang linya ng teksto nang sabay.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('Email', 'Verification Code', 'Paki-input ang verification code mula sa email')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` ay default na gumagamit ng email, at required ang account. Kapag mali ang format, magpapakita ito ng mensahe sa ilalim ng account at hihinto sa pagpapadala. Para sa SMS form, ipasa ang `'tel'`, pagkatapos ay tawagin ang `init('Numero ng telepono', 'Verification Code', 'Paki-input ang verification code mula sa SMS')`.
- `init(account_label, code_label, hint?)` ay ina-update nang sa kanyang lugar ang dalawang label at ang hint para sa verification code. Kapag hindi ilagay ang hint, aalisin nito ang dating hint. Kapag nagpalit ng wika, mananatili ang input value, focus, at countdown.
- `sendCode(account, signal)` ay tumatanggap ng string ng email o numero ng telepono na inalis ang mga space sa unahan at dulo, kasama ang `AbortSignal`. Maaari itong direktang mag-return ng bilang ng segundo, o isang `Promise<number>`. Ang demo ay default na nagre-return ng `60`, na nangangahulugang maaaring muling ipadala pagkatapos ng 60 segundo. Sa production, sundin ang bilang ng segundo na ibinalik ng server.
- Ang positibong numero lamang ang magpapasimula ng countdown. Ang pag-return ng `0` ay nangangahulugang hindi pa naipadala; kapag may error na ipinalabas, ipapakita ng button ang mensaheng subukang muli. Habang nagpapadala, ipapakita ng button ang [Load](https://webc.site/zh/ui/Load) animation; pagkatapos ng matagumpay na pagpapadala, ipapakita nito ang "Naipadala na" at ang [circular countdown](https://webc.site/zh/ui/Countdown). Sa pag-hover, pag-tap, o pag-focus gamit ang keyboard, makikita ang hint para sa muling pagpapadala. Hindi maaaring muling ipadala habang nagpapadala o habang tumatakbo ang countdown. Kapag na-unmount ang component, ititigil ang request sa pagpapadala.
- Pagkatapos ng matagumpay na pagpapadala, ifo-focus ang verification code input box. Ang `code.value` ay isang string at pinapanatili ang mga zero sa unahan. Kapag nagpalit ng account o matapos ang matagumpay na pagpapadala, aalisin ang lumang verification code kasama ang kaugnay na error message. Kapag bumalik sa dating account, maibabalik ang natitirang oras.
- `unmount()` ay nag-a-unmount sa dalawang linya, kinakansela ang request, at nililinis ang verification code, timer, at mga listener.

## Mayroon nang Account Input Box sa Form

Sa halimbawa, ang `initSender` ay ang `init` na in-export ng component na ito.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Verification Code', 'Paki-input ang verification code mula sa email')
```

Ang `account` ay isang umiiral na native input box na pinamamahalaan ng form. Ang muling paggamit ng parehong `mount` ay nagpapanatili ng countdown sa pagitan ng mga form. Para sa SMS login, registration, at pag-reset ng password, gumawa ng magkakahiwalay na sender para sa bawat isa, at bawat isa ay may sariling independenteng timer.

Kapag isinama ang [InputPhone](https://webc.site/zh/ui/InputPhone), gamitin ang `mount(form, phone.input, phone.number)`. Ang opsyonal na ikatlong parameter ay isang function para basahin ang account string; gagamitin nito ang kumpletong numero na ibinabalik nito para sa pagpapadala, pag-check ng pagbabago sa account, at countdown.
