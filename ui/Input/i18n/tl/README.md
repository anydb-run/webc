# Pabalong na Label na Liquid-Glass Input Field

Isang pabalong-label input field na ganap na ipinatupad gamit ang purong CSS. Kapag walang input, nasa gitna ang label at nagsisilbing placeholder; kapag naka-focus o mayroon nang nilalaman, dahan-dahan itong lumiliit at umaangat sa itaas bilang top label. Nag-e-export din ito ng isang magaan na mount function na nagre-refresh ng label at hint sa mismong lokasyon kapag nagpapalit ng wika, nang hindi nawawala ang nilalaman ng input at focus.

## Mga Pangunahing Punto sa Pag-integrate

Para sa pag-mount, container lang ang kailangan. Sa default, isang walang laman na text box ang mabubuo. Itinatakda ng `init(label, hint?)` nang sabay ang floating label at focus prompt; ang input value, required, at disabled status ay direktang kinokontrol ng native input. Bago alisin ang form, tawagin ang `unmount()`.

Para sa password, maaaring gamitin ang [InputPassword](https://webc.site/zh/ui/InputPassword); para sa verification code, maaaring gamitin ang [InputCode](https://webc.site/zh/ui/InputCode). Parehong nagbabalik ng `[input, init, unmount]` ang password box at ang verification code box na naka-bind sa umiiral na account.

## Mga Halimbawa ng Paggamit

```js
const [in_email, initEmail, un_email] = Input(form, '', 'email'),
  [in_pass, initPass, un_pass] = InputPassword(form),
  [in_url, initUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    initEmail(email)
    initPass(pass, pass_hint(8))
    initUrl(verify_url)
  })
```

Maaari ring direktang isulat ang sumusunod na istruktura sa isang static na HTML page upang muling gamitin ang purong CSS na istilo:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Mga Interface at Parameter

- `Input(dom, val = '', type = 'text', cls = '')`: Nagmo-mount ng `<label class="Input">` sa `dom` at nagbabalik ng `[ipt, init, unmount]`
- `ipt`: Ang native na `<input>` element; maaaring direktang basahin o isulat ang `.value` o itakda ang `.disabled = true`
- `init(label, hint?)`: Ina-update ang teksto sa kanyang puwesto, pinapanatili ang input content at focus. Kapag hindi isinama ang prompt, inaalis ang lumang hint pero pinapanatili ang espasyong kailangan ng CSS state toggle.
- `unmount()`: Nag-a-unmount ng node at naglilinis

## Mga Style Class at Paglalarawan ng Estado

- `.Input`: Default na `52px` na taas na liquid-glass floating-label input field; sumusuporta sa RTL na logical positioning at hover na focus ring
- `.Input.Sm`: Kompaktong `42px` na taas at `10px` na bilugang kanto, angkop para sa toolbar at mga combined row ng form
- `.Input.Mono`: Nagpapalit sa monospace font na `--font-mono` ang nilalaman ng input, habang pinapanatili ang regular na sans-serif font para sa label
- `.Input.Err`: Estado ng error sa validation; ang border, focus ring, cursor, at pabalong na label ay sabay na nagpapalit sa warning na pula
- `input:disabled`: Awtomatikong nagpapakita ng disabled na estado na may translucent na kulay-abong background at disabled na cursor

## Pinagsama-samang Input Box

- `.InputStack`: Pinagkakasunod-sunod nang patayo ang mga form control para ang error prompt ay naka-follow sa kaukulang input box. Maaaring baguhin ang pagitan gamit ang `--input-gap`.
- `.InputRow`: Pinapantay ang input box kasama ang area code selector, verification code button, at iba pang control; ang input box ang kukuha sa natitirang lapad.
- Default na ini-import mula sa `Input/action.js` ang `inputAction`, na ginagamit kasama ng [Btn](https://webc.site/zh/ui/Btn). Nagbabalik ang `inputAction(dom, icon, value?, type?, cls?)` ng `{ input, init, row, button, unmount }`. Ipasa ang icon class name ng button, pagkatapos ay itakda ang accessibility name at click behavior nito. Parehong ginagamit ng password visibility toggle at date picker ang istrukturing ito.
- Kapag dinagdagan ng `.InputGroup` ang combined row, ilalagay ang error prompt sa ilalim ng buong row. Mananatili sa kanilang puwesto ang area code, verification code button, at password visibility toggle.

## Mga Error Prompt

Itinatago ang lumang prompt habang nag-i-input. Kapag nawalan ng focus, sinusuri ang format ng mga nase-save na data; para sa mga required field na walang laman, lalabas ang prompt sa pag-submit o pag-tawag ng `reportValidity()`. Kapag sabay na may error ang maraming field, ibabalik ang focus sa unang error field. Iniugnay ang prompt sa input box gamit ang `aria-errormessage`, habang pinapanatili ang umiiral na `aria-describedby`.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Hindi maaaring maglaman ng @ ang username' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Username')
inputRequired(name)
```

- `inputRequired(input)`: Itinatakda ang required. Para sa ordinaryong text box na walang custom format, haharangin din nito ang purong blankong input. Pinapanatili naman ng password ang mga espasyong inilagay ng user.
- `inputValidity(input, message, show?)`: Agad na ina-update ang native validation at ibinabalik ang kasalukuyang ipinapakita na prompt. Ipasa ang `false` habang nag-i-input para ipagpaliban ang pagpapakita; sa mga sitwasyong kailangang agad magpakita tulad ng maling file selection, ipasa ang `true`. Kapag nagpapalit ng wika, laktawan ang ikatlong parameter para mapanatili ang display state. Ang empty string ay nag-aalis ng custom error, pero mananatiling epektibo ang native required at format checks.
- Awtomatikong naka-bind ang `Input` sa mga prompt. Sa mga hiwalay na native control, maaaring tawagin ang `const unbind = inputFeedback(input)` pagkatapos ma-mount, halimbawa sa avatar file selector. Bago alisin, tawagin ang `unbind()`.
- Para sa resulta na nakadepende sa maraming field, maaaring gumamit ng `errorBox('EditError')` para lumikha ng form-level prompt node. Isusulat ng form ang teksto dito kapag nabigo, at lilinisin ito kapag muling nag-input o sumubok ulit. Hindi binabago ng network error at failed save ang native validity ng mga field.
