# Multi-Round Binary Point-Selection CAPTCHA

Isang click-to-solve captcha component na nakabatay sa binary encoding protocol ng `@i18n.site/icode`, na may built-in na `POST /captcha` challenge fetch, in-place refresh kapag nabigo, real-time multilingual switching, at FIFO serial pop-up queue. Kumakatawan ito sa server-side captcha middleware ng `hix` framework at sa aktibong pagpapatunay gamit ang `reqCap`.

- Pag-mount: `Captcha(dom, onSubmit, opt_li?)` nagbabalik ng unmount function. Ginagamit ang `POST` request sa `CAP_PATH` (default na `/captcha`) para makuha ang `Challenge` frame; pagkatapos ng pag-click, in-encode ang `(Seed, Vec<(u16, u16)>)` at tatawagin ang `onSubmit(frame, signal)`: kapag nagbalik ng `Uint8Array`, in-place refresh ang challenge; kapag nagbalik ng `false`, kukunin muli ang challenge; kapag nagbalik ng `true` o `undefined`, papasok sa completion state at i-trigger ang `CAP_DONE`.
- Pop-up: `captchaOpen(onSubmit, opt_li?)` nagpapatakbo ng captcha sa loob ng isang glass pop-up at ipinapasa ang `onSubmit`. Kapag nakumpleto, magbabalik ng `true`; kapag isinara ang pop-up o pinigilan ng external `CAP_SIGNAL`, magbabalik ng `undefined`.
- Integrasyon: `captchaSolver(opt_li?)` nagbabalik ng `[handler, abort]` FIFO serial pop-up processor; ang `captchaSolve` ang default instance na maaaring direktang ipasa sa `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Kapag sabay-sabay na na-trigger ang maraming captcha request, isa-isa silang ipapakita ayon sa first-come-first-served order; kapig ang call na naghihintay sa queue ay pinigilan ng `AbortSignal`, agad itong lalabas nang hindi naaantala ang kasalukuyang pop-up. Kapig ang kasalukuyang active call ay pinigilan o isinara ang pop-up, agad na lilipat sa susunod na item sa queue.
- Encoding/decoding: Ginagamit muli ng `js/codec.js` ang mga export ng `@i18n.site/icode` — `challengeDecode` at `clickEncode`. Ang mga coordinate ay direktang ipinapasa bilang array ng mga numero.

## Mga option constant (`[[key, value], ...]`)

- `CAP_PATH`: Ang `POST` path o address para makuha ang challenge frame, default na `/captcha`.
- `CAP_CHALLENGE`: Opsyonal na preloaded binary challenge frame na `Uint8Array`; kapag nabigo ang pag-parse, awtomatikong magbabalik sa `CAP_PATH`.
- `CAP_DOM`: Opsyonal na container node para sa pag-mount ng pop-up.
- `CAP_SIGNAL`: Opsyonal na `AbortSignal`; kapig ginamit, isasara ang pop-up at kakanselahin ang mga in-flight request.
- `CAP_DONE`: Opsyonal na completion callback; i-trigger pagkatapos maipakita ang success state.
- `SOLVER_FN` / `SOLVER_ABORT`: Mga constant para sa index ng tuple na ibinabalik ng `captchaSolver()`.
