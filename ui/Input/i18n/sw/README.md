# Ustawi wa uingizaji wa kioo cha kimiminika wenye lebo inayoelea

Ustawi wa uingizaji wenye lebo inayoelea uliotekelezwa kwa kutumia CSS pekee; wakati hakuna maudhui yaliyowekwa, lebo huwekwa katikati kama maelekezo ya nafasi, na ustawi unapopangiliwa au tayari una maudhui, lebo hupungua na kupanda kwa laini hadi iwe lebo ya juu; pia hutolewa utendaji mwepesi wa kufunga ili wakati wa kubadilisha lugha, lebo na maelekezo viweze kusasishwa mahali pake bila kupoteza maudhui yaliyowekwa wala nafasi ya kupangilia.

## Mifano ya matumizi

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

Ukurasa wa HTML usiobadilika pia unaweza kuandika moja kwa moja muundo ufuatao ili kutumia tena mitindo ya CSS pekee:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Vizio na vigezo

- `Input(dom, val = '', type = 'text', cls = '')`: Hufunga `<label class="Input">` kwenye `dom` na kurudisha `[ipt, set, unmount]`
- `ipt`: Elementi halisi ya `<input>`; unaweza kusoma na kuandika moja kwa moja `.value` au kuweka `.disabled = true`
- `set(label, hint?)`: Husasisha maandishi ya lebo inayoelea mahali pake; ikiwa `hint` inatolewa, pia husasisha maelekezo ya pili ya kupangilia (ikiwa haijatolewa au ni thamani tupu, huwekwa `' '` kiotomatiki ili kuchochea mabadiliko ya hali ya CSS)
- `unmount()`: Huondoa kiungo na kufuta rasilimali zake

## Maelezo ya madarasa ya mitindo na hali

- `.Input`: Ustawi wa kioo cha kimiminika wenye lebo inayoelea wa urefu wa `52px` kwa sasa; huunga mkono uwekaji wa upande kwa mantiki ya RTL na duara la mwanga la kupangilia
- `.Input.Sm`: Mfumo mfupi wenye urefu wa `42px` na pembe za duara za `10px`; unaofaa kwa mistari ya zana na mfululizo wa fomula
- `.Input.Mono`: Maudhui ya uingizaji hubadilishwa kuwa herufi zenye upana sawa `--font-mono`, huku lebo ikibaki kuwa herufi za kawaida zisizo na mikia
- `.Input.Err`: Hali ya uthibitisho wa hitilafu; ukingo, duara la mwanga la kupangilia, kanda ya kuandika na lebo inayoelea hubadilika pamoja kuwa nyekundu ya onyo
- `input:disabled`: Huonyesha kiotomatiki hali iliyozuiwa yenye mandharinyuma ya kijivu yasiyo wazi kabisa na kanda ya kuandika iliyozuiwa
