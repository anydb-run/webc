# Pabalong na Label na Liquid-Glass Input Field

Isang pabalong-label input field na ganap na ipinatupad gamit ang purong CSS. Kapag walang input, nasa gitna ang label at nagsisilbing placeholder; kapag naka-focus o mayroon nang nilalaman, dahan-dahan itong lumiliit at umaangat sa itaas bilang top label. Nag-e-export din ito ng isang magaan na mount function na nagre-refresh ng label at hint sa mismong lokasyon kapag nagpapalit ng wika, nang hindi nawawala ang nilalaman ng input at focus.

## Mga Halimbawa ng Paggamit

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

Maaari ring direktang isulat ang sumusunod na istruktura sa isang static na HTML page upang muling gamitin ang purong CSS na istilo:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Mga Interface at Parameter

- `Input(dom, val = '', type = 'text', cls = '')`: Nagmo-mount ng `<label class="Input">` sa `dom` at nagbabalik ng `[ipt, set, unmount]`
- `ipt`: Ang native na `<input>` element; maaaring direktang basahin o isulat ang `.value` o itakda ang `.disabled = true`
- `set(label, hint?)`: Ina-update sa mismong lokasyon ang teksto ng pabalong na label; kapag ipinasa ang `hint`, sabay na ina-update ang pangalawang hint kapag naka-focus (kung hindi ipinasa o walang halaga, awtomatikong pinapanatili ang `' '` upang ma-trigger ang pagbabago ng estado sa CSS)
- `unmount()`: Nag-a-unmount ng node at naglilinis

## Mga Style Class at Paglalarawan ng Estado

- `.Input`: Default na `52px` na taas na liquid-glass floating-label input field; sumusuporta sa RTL na logical positioning at hover na focus ring
- `.Input.Sm`: Kompaktong `42px` na taas at `10px` na bilugang kanto, angkop para sa toolbar at mga combined row ng form
- `.Input.Mono`: Nagpapalit sa monospace font na `--font-mono` ang nilalaman ng input, habang pinapanatili ang regular na sans-serif font para sa label
- `.Input.Err`: Estado ng error sa validation; ang border, focus ring, cursor, at pabalong na label ay sabay na nagpapalit sa warning na pula
- `input:disabled`: Awtomatikong nagpapakita ng disabled na estado na may translucent na kulay-abong background at disabled na cursor
