# CAPTCHA ng Paglilipad sa Nebula

Tingnan ang orange na gumagalaw na legend sa puting card, i-drag ang fighter sa ibaba para i-aim sa UFO na may parehong pattern, at pindutin nang tuloy-tuloy ang pagbaril. Kapag tuloy-tuloy na tinamaan ang parehong UFO nang 300 millisecond, mababawasan ito ng isang bar. Kapag binitawan, inilipat ang aim, o pinalitan ang target, babalik ang hindi pa nababawas na bahagi ng health bar. Sa ikalawang pagbawas ng buhay, random na makikipagpalitan ng posisyon ang UFO sa isa sa iba pang apat na UFO. Sundan ang maliwanag na gilid at muling i-aim ang orihinal na pattern; sapat na ang apat na bar para masira ito. 25 segundo bawat round. Ang countdown bar ay nagbabago mula berde papuntang dilaw, at sa huling 5 segundo ay nagiging pula at bahagyang kumikislap. Kapag nasira ang maling target, hindi nakapasa ang beripikasyon, o lumipas ang oras, ipapakita ng puting card ang “Hindi Nakapasa sa Beripikasyon”. Kailangan mong i-click ang “Pindutin Dito para Maglaro Muli” bago kumuha ng bagong hamon.

- Sa touchscreen, maaaring gumamit ng dalawang daliri para sabay na mag-aim at magbaril. Sa desktop, i-drag ang fighter gamit ang mouse, at pindutin nang tuloy-tuloy ang F o ang fire button para magbaril.
- Kapag lumampas sa 8 segundo ang pagkuha ng hamon, pag-decode ng legend, o paghihintay sa pagsusumite, ititigil ang kasalukuyang operasyon; kailangan mong i-click ang retry para kumuha muli ng hamon. Hindi awtomatikong ipapadala muli ang mga operasyong naisumite na.
- Kapag nawalan ng focus, ititigil ang pag-sample at pagguhit. Habang naghihintay na ma-activate ang window, ipapakita ang start button; awtomatikong magpapatuloy ito kapag nakuha muli ang focus. Magpapatuloy ang countdown; kung lumipas na ang oras, mananatili pa rin ito sa retry page pagbalik sa page.
- Ang orange na arrow ay nakaturo sa 2D SVG legend. Ang 3D particle pattern sa loob ng UFO ay nagsisimulang umikot nang isang buong bilog sa vertical axis mula sa random na anggulo, at paulit-ulit na ipinapakita. Ang laro ay nire-render gamit ang [Captcha3d](../Captcha3d); pinapanatili ang kasalukuyang hamon, posisyon ng aim, at progreso kapag nagpalit ng wika.

## Pag-ugnay

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- Ang `load(signal)` ay nagbabalik ng `[id, hint, field]`. Ang numero ng tanong ay 16 bytes, ang leyenda ay SVG Blob, at ang datos ng laro ay Uint8Array.
- `submit(id, commands, trace, signal)` ay nagbabalik ng `[PASS]` o `[RETRY]`. Hindi kasama ang bagong hamon sa failed response. Direktang itinatapon ang mga network exception.
- Ang `commands` ay isang byte bawat 50 milliseconds. Ang trace ay `[input type, duration ms, sample points]`, bawat punto ay naglalaman ng ms mula sa pag-submit, x at y coordinates na relatibo sa canvas, at breakpoint marker. Record lang ang pointer ng buong page habang aktibo ang kasalukuyang tanong, pinapanatili ang hanggang 63 puntos. Kung walang move event ang natanggap, walang laman ang listahan ng puntos.
- Tawagin ang `unmount()` upang linisin ang mga listener, animation, adres ng leyenda, at hindi pa kumpletong request. Kapag isara ang popup, nagbabalik ng false; kapag dumaan, nagbabalik ng true.

Ang lokal na demo ay tumatawag ng Wasm sa loob ng Worker, angkop para sa pakikiramdam ng operasyon. Kapag kailangan ng server-side na verification, gamitin ang [Captcha.api](../Captcha.api).
