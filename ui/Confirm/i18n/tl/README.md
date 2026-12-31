# Maghintay sa kumpirmasyon ng user bago isagawa ang operasyon

Angkop ito para sa mga operasyong nangangailangan ng karagdagang kumpirmasyon, tulad ng pag-refresh ng token o pagtanggal ng record. Kapag pinindot ang kumpirmasyon, magbabalik ito ng `true`; kapag kinansela, pinindot ang Esc, pinindot ang overlay, o pinindot ang close button sa ibaba, magbabalik ito ng `false`. Pagkatapos magsara ang popup at maibalik ang orihinal na focus, saka pa lang magpapasya ang tumatawag kung magsisimula pa ng request.

```js
if (await Confirm('I-refresh ang token?')) await refresh()
```

## Pangalanan ang mga button ayon sa operasyon

```js
const accepted = await Confirm(
  'Tanggalin ang token?',
  'Hindi na ito maibabalik pagkatapos tanggalin, at mawawalan ng access ang mga kaugnay na application.',
  'Tanggalin ang token',
  'Panatilihin'
)
if (accepted) await removeToken()
```

- Ang `Confirm(title, detail?, accept?, cancel?)` ay nagbabalik ng `Promise<boolean>`. Kinakailangan ang pamagat; nakatago sa default ang deskripsyon, at ipinapakita sa default ang mga button na「Kumpirmahin」at「Kanselahin」.
- Ang lahat ng teksto ay ipinapakita bilang plain text. Kapag binuksan, nasa cancel button ang focus; gamitin ang Tab para lumipat sa pagitan ng mga button, at gamitin ang Enter o Space para isagawa ang kasalukuyang operasyon.
- Ang bawat tawag ay hiwalay na naghihintay. Kapag magkakapatong ang pagbubukas, ang Esc ay kakansela lamang sa pinakamataas na layer.

## I-update ang teksto at isara nang maaga

```js
const [result, init, close] = confirmOpen('Tanggalin ang token?')
init('Tanggalin ang token?', 'Hindi na ito maibabalik pagkatapos tanggalin.', 'Tanggalin', 'Panatilihin')
```

- Tawagin ang `init(title, detail?, accept?, cancel?)` sa loob ng `$i18n` callback ng page para i-update ang teksto sa lugar nito habang pinapanatili ang focus. Awtomatikong ina-update ayon sa wika ang default na teksto ng mga button.
- Kapag in-unload ang page, tawagin ang `close()` para kanselahin lamang ang kasalukuyang kumpirmasyon; walang epekto ang paulit-ulit na pagtawag. Ang return value ng `await result` ay kapareho ng sa `await Confirm(...)`.
- Kapag nag-customize ng layout gamit ang [Box](https://webc.site/zh/ui/Box), ang `confirmMount(card, done)` ay nagbabalik ng `[init, unmount]`. Kapag pinindot ang button, tatawagin ang `done(true)` o `done(false)`, at ang outer layer ang mamamahala sa pagsasara at pag-unmount.
