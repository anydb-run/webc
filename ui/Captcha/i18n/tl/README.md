# Multi-Round Binary Point-Selection CAPTCHA

Isang point-selection CAPTCHA component na nakabase sa zero-dependency binary frame protocol; sumusuporta sa real-time na pagpapalit ng wika, pagbuo ng configuration, at pag-verify ng interface address. Ang buong pagpapatunay ng pag-click ay ganap na ipinapasa sa backend.

- Pag-mount: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` Nagbabalik ng uninstall function
- Popup: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` Nagbe-verify sa loob ng glass popup at ibinabalik ang binary access token na `Uint8Array` na galing sa backend
- Nasa `js/` directory ang protocol decoding module; nagbabalik ito ng position array nang walang dynamic object allocation

## Mga Parameter

- `dom`: Container node para sa pag-mount
- `create_url`: `GET` interface address para makuha ang binary challenge frame (kinakailangan)
- `verify_url`: `POST` interface address para isumite ang binary click coordinates (kinakailangan)
- `browser_id`: Browser binding identifier `string | Uint8Array` (kinakailangan, walang default na pagbuo)
- `fetch_bin`: Binary requestor (kinakailangan), may signature na `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: Callback kapag matagumpay ang pag-verify; tumatanggap ng access token na `Uint8Array` na galing sa backend
