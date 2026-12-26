# Kodxa Berpaşîna Firîna Nebulayê

Nîşana tirandî ya dinîk li ser karta spî binihêre, fîtava jêrîn bixîzîne da ku li UFOyê ya bi heman şêweyî bişopîne, bigire û ateş bike. Çar lûtik têkşîne da ku birînê bide. Her dor 25 çirke, piştî têkçûna armancê ya xelet an derbasbûna demê, pirsê nû.

- Bi dûtikî dikare bi du tûman bi heman demê bişopîne û ateş bike. Li ser desktop fîtavê bikişîne û F bigire, an jî li ser rêyê bixweste û tîlên arasteyê û valahiyê bikar bîne.
- Dema focus winda bibe, samplkirin û xêzkirin bi qut dibe. Hejmartina paşve dewam dike, dema vegeriya ser rûpelê eger dem derbas bûbe, pirsê nû digire.
- Nîşan SVG ya dinîk e. Lîstik bi [Captcha3d](../Captcha3d) tê berhevkirin, dema ziman diguhere, pirsa niha, cihê nîşankirinê û pêşbûn tên parastin.

## Girêdan

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` dînerîne `[id, hint, field]`. Hejmara pirsê 16 byte ye, nîşan SVG Blob e, daneyên lîstokê Uint8Array e.
- `submit(id, commands, trace, signal)` dînerîne `[PASS]` an `[RETRY, next]`. Dema pirsa piştre veqetandî be, komponent pirsê nû digire. Rûyên torê rasterast tên berdan.
- `commands` her 50 milîsonekeyê yek byte e. Rêya tevgerê `[cureya danînê, milîsonekeyên sarfkirî, xalên samplê]` ye, her xal de millîsonek ji mêqalkirinê, koordinatên asîm û dikeyî li gorî kanvasê û nîşana qutbûnê heye. Tenê dema çalakiya vê pirsê, nîşana rûpela tevahî tê tomar kirin, herî zêde 63 xal tên parastin. Dema bûyera tevgerê nayê wergirtin, rêze xalan vala ye.
- Dema `unmount()` were xwendin, guhdarîkirin, tevger, adresê nîşan û daxwazên neqederkî tên paçînkirin. Gava penceyeya zûr xerabe, dînerîne false, dema derbas bû, dînerîne true.

Nîşana herêmî di Worker de Wasm dixwaze, guncav e ji bûyerkirina tevgerê. Dema ku li ser alîê serverê hewcedar be, [Captcha.api](../Captcha.api) bikar bîne.
