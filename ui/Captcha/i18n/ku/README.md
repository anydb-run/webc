# Sertîfîka piştrastkirina hilbijartina pîntan a pir-pêşangeyî ya bînearî

Pêkhateya reCAPTCHA ya klîkê li ser bingeha protokola kodkirina bînarî ya `@i18n.site/icode`; bi awayê hundirîn: kişandina challenge bi `POST /captcha`, nûvekirina di cih de piştî têkçûnê, guhertina zimanî ya di dema rast de û rêza pop-up a FIFO ya serial; bi middlewareya reCAPTCHA ya aliyê serverê ya çarçoveya `hix` û piştgiriya çalak a `reqCap` re lihevhatî ye

- Girêdan: `Captcha(dom, onSubmit, opt_li?)` fonksiyoneke derxistinê vedigire. Bi daxwaza `POST` li `CAP_PATH` (bi awayê bingehîn `/captcha`) framea `Challenge` tê kişandin; piştî temamkirina klîkê `(Seed, Vec<(u16, u16)>)` tê kodkirin û `onSubmit(frame, signal)` tê gazîkirin: heke `Uint8Array` vegerîne, challenge di cih de tê nûvekirin, heke `false` vegerîne, challenge ji nû ve tê kişandin, heke `true` an `undefined` vegerîne, rewşa temamkirinê tê ketin û `CAP_DONE` tê tetîkkirin
- Pop-up: `captchaOpen(onSubmit, opt_li?)` reCAPTCHA di pop-upa şûşeyî de dixebitîne û `onSubmit` rasterast derbas dike; dema temam bibe `true` vedigire, dema pop-up were girtin an `CAP_SIGNAL` ya derve were rawestandin `undefined` vedigire
- Entegrekirin: `captchaSolver(opt_li?)` `[handler, abort]` ya pêvajokarê pop-up a FIFO ya serial vedigire; `captchaSolve` mînakeke bingehîn e û rasterast dikare were derbas kirina `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Dema gelek daxwazên reCAPTCHA bi hev re tên tetîkkirin, pop-up bi rêza «pêşî tê, pêşî tê xizmetkirin» yek bi yek tên vekirin; heke gazîkirineke di rêza bendê de bi `AbortSignal` were rawestandin, yekser tê devberdan bêyî astengkirina pop-upa heyî; rawestandina gazîkirina heyî an girtina pop-upê rasterast derbasî benda din dibe
- Kodkirin û vekodkirin: `js/codec.js` ji `@i18n.site/icode` `challengeDecode` û `clickEncode` ji nû ve bi kar tîne; koordînat rasterast wekî rêzehejmar tên derbas kirin

## Sabîteyên vebijarkan (`[[gî, nirx], ...]`)

- `CAP_PATH`: Rê an navnîşana `POST` ji bo kişandina framea challenge, bi awayê bingehîn `/captcha`
- `CAP_CHALLENGE`: Framea challenge ya bînarî ya `Uint8Array` ku dikare pêşwext were barkirin; heke vekodkirin têk biçe, xweber vedigere `CAP_PATH`
- `CAP_DOM`: Nodeya konteynerê pop-upê ya vebijarkî
- `CAP_SIGNAL`: `AbortSignal` ya vebijarkî; dema were rawestandin pop-up digire û daxwazên di rê de betal dike
- `CAP_DONE`: Fonksiyona paşvevedana temamkirinê ya vebijarkî; piştî nîşandana rewşa derbasbûyî tê tetîkkirin
- `SOLVER_FN` / `SOLVER_ABORT`: Sabîteyên indeksê yên tupleya ku `captchaSolver()` vedigire
