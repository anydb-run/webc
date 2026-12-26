---
publish: false
---

# Binary interface ng flight captcha

Patakbuhin ang `bun run captcha` sa root directory ng WebC para simulan ang lokal na Bun server. Ang demo at server ay nagbabahagi ng iisang Wasm.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Hinihiling ang tanong sa pamamagitan ng POST sa `/captcha`. Ang sagot ay sumusunod sa pagkakasunod: 16 byts na ID ng tanong, 2 byts na haba ng SVG, ang SVG, at 4333 byts na datos ng laro. Ang datos ng laro ay binubuo ng 8 byts na seed ng galaw, 5 byts na unang direksyon, at 4320 byts na magkaharap na datos ng mga particle. Bawat UFO ay may 288 particle, at bawat particle ay kinakatawan ng tatlong byts ang 3D posisyon at liwanag. Ayon sa server, base sa seed na natagong sa ticket, ire-replay ang cruise, sustained hit, at teleport; hindi kailangang magsumite ang client ng posisyon o teleport event.
- Ang pag-verify ay nagsusumite sa `/captcha/verify` ng ID ng tanong, 2 byts na operand, 4 byts na descriptor ng trajectory, per-frame na operations at trajectory. Fixed na 20 steps bawat segundo, hanggang 500 steps at 63 trajectory points. 22 byts na header kasama ang operations at trajectory; ang buong pakete ay hanggang 837 byts. Nagpapadala ang client ng hindi na-compress na binary request body, kailangan ang `Content-Length`. Ang pinakamataas na bit ng bawat operation ay tumutukoy sa pagpapatok; ang natitirang 7 bits ay tumutukoy sa posisyon ng slide track.
- Little-endian ang multi-byte na integer; `application/octet-stream` ang uri ng mensahe. Kung sinusuportahan ng gzip, ina-compress ang sagot. Pagtapos ang verification, ibinabalik ang 204; kung hindi, 422. Walang response body sa parehong kaso. Pagkatapos i-click ang retry, muling hihiling ng tanong ang client. Ang bawat ticket ay iisang beses lang verified.
- Iniaangkop ng Bun service ang `maxRequestBodySize` na 837. Tinatanggihan ng verify route ang request na kulang sa haba (411), sobrang haba (413), at may content encoding (415). Nagsisuri ang Wasm ng steps, oras, at kabuuang haba bago ang replay.
- Binabasa ng server ang `{ id, commands, trace, passed }` gamit ang opsyonal na `onTrace` callback. Iniimbak ng demo ang tiket sa loob ng proseso at hindi ito inakop sa business session.
