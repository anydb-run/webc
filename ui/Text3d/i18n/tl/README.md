# Mga Multilingguhong Teksto 3D

Ang salin at label ay nangunguna sa pagpapaugnay ng guhit. Unang ipapalagay ang mga diagonal na linya sa base draft, pinataas ang mas maikling pad at ang mas mataas na hollow na skeleton sa itaas, at galing pababa tungo sa itaas ay ipinagpapalit ang solid na kulay. Nang magbuklad, nag-fade out ang base draft; ang mga diagonal na linya ay lumalabas lamang sa loob ng mga guhit ng base draft, habang ang counter ng letra ay nananatayang transparent. Ang browser ang tagapag-alaga ng font, ligature, at line break; ang multi-line na teksto ay nililimitahan ang taas ng pagtaas ayon sa aktwal na itaas na gilid ng glyph.

Sa tabi ng [3D na wordmark](../../../Word3d/i18n/zh/README.md), ilagay ang isang `.Brief` na may teksto lamang. Iyan na ang sapat. Kapag ginagamit nang mag-isa, ang host ang magbibigay ng device, [mga parameter ng wordmark](../../../wgpu/draft/letter.js), at frame loop.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Bago ang initialization, isulat sa `pose` ang tatlong kulay ng gradient sa face ng letra at ang kulay ng side wall. Sa bawat frame, i-update ang mga parameter at tawagin ang `draw(progress, force)`; ang writing progress ay nasa saklaw ng 0 hanggang 1. Ang mga pagbabago sa laki, font, o salin ay nakakagising ng host para sa re-layout.
- Pagkatapos ma-commit ang canvas, tinatanggap nito ang orihinal na text node; hindi na kailangan ang ikalawang text layer. Tawagin ang `hide()` kapag hindi makikita ang host o nababawasan ang mga dynamic effect; tawagin ang `dispose()` kapag unmount. Ang walang content na copy, multi-node na content, at mga kapaligiran na hindi maaaring lumikha ng canvas ay mananatili sa orihinal na layout.
- [Mga stroke ng Chinese](../../js/han.js) ay nag-aalaga lamang ng order ng pagpapakita. Ang bawat pares ng hex digits ay nag-uudyong naglalarawan ng horizontal at vertical na coordinate; ang space ay ibig na pagtaas ng pluma. Ang mga character na hindi naka-configure ay ipinapakita ayon sa reading order habang nagsusunod sa shape ng glyph; ang ligature at combining symbols ay mananatiling may buong-line na layout.
