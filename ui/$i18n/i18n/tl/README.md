# I-load ang diksyonaryo ayon sa pangangailangan; i-update nang sa yugto ang component kapag nagpalit ng wika

Ang mga component ay nag-subscribe sa teksto gamit ang `$i18n`. Pinagsasaluhan ng maraming component ang kasalukuyang wika, at ang mga tab sa parehong origin ay nag-si-sync gamit ang `BroadcastChannel`. Kung kailangan ng button para sa pagpili ng wika, gamitin ito kasama ang [I18n](../../../I18n/i18n/zh/README.md).

## Pagpalit ng wika

Awtomatikong mag-i-initialize ang mga WebC site at independent na preview. Kapag ikaw mismo ang bubuo ng application, itakda ang listahan ng wika at source language bago i-mount ang component. Kapag hindi isinasama ang ikatlong parameter, awtomatikong i-detect ng `init` ang paunang wika.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Kapag magsasara ang application, tawagin muna ang `un()` para kanselahin ang sarili nitong subscription, pagkatapos ay tawagin ang `unLang()` para isara ang cross-tab channel, linisin ang cache, at itigil ang pag-bind sa diksyonaryo. Pagkatapos ng paulit-ulit na initialization, hindi sasara ng lumang cleanup function ang bagong instance.
- `init(lang_li, source, initial?)`: Itakda ang listahan ng magagamit na wika at ang source language; kung hindi isinasama ang `initial`, awtomatikong i-detect, at nagbabalik ng cleanup function. Ang pagtawag nang walang parameter ay ititigil ang pag-listen, isasara ang channel, at lilinisin ang cache.
- Ang `LANG` at `LANG_LI` ay ang kasalukuyang wika at ang listahan ng magagamit na wika, ayon sa pagkakasunod.
- `langDetect(lang_li, source, candidate?)`: Sunud-sunod na itutugma ang tinukoy na wika, local storage, at browser preference; sa huli, babalik ito sa source language o sa unang item sa listahan.
- `onLang(fn)`: Agad itong tatawagin kapag mayroon nang wika. Kapag nag-u-unmount, tawagin ang ibinalik na `un()`.
- `setLang(code)`: I-update ang kasalukuyang wika at abisuhan ang mga subscriber. Hindi magre-refresh kapag parehong wika ang itinakda ulit.

## Teksto ng component

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

Kailangang iproseso ng WebC compiler ang `$i18n`. Ang mga parameter ng callback ay tumutugma sa mga key ng source language `_.nt` ng component. Kapag nag-u-unmount, tawagin ang `un()`. Sa runtime, babalewalain nito ang mga lumang request na ibinalik bago magpalit ng wika o pagkatapos ng unmount. Kapag nabigo ang kasalukuyang request, pananatilihin ang tekstong ipinakita na, ilalabas ang error sa console, at lilinisin ang nabigong cache. Maaaring muling i-request ito sa susunod na pag-load ng wikang iyon. Ang mga component na direktang in-install o in-import mula sa CDN ay nakumpleto na ang compilation.

## Paraan ng pag-load

- Para sa buong site, gamitin ang `setPacks(prefix, hash_li)`, kung saan ang pagkakasunod-sunod ng `hash_li` ay tumutugma sa listahan ng wika. Gamitin ang `setProdLoad(load)` para magrehistro ng custom loader; magbabalik ang `load(code)` ng isang Promise na maaaring i-resolve bilang two-dimensional array na nakaayos ayon sa component ID, kung saan ang mga entry ng bawat component ay nakaayos ayon sa pagkakasunod-sunod ng compilation. Ang muling pagrehistro ay lilinisin ang cache ng language pack para sa buong site.
- `langWait(code)`: I-preload ang language pack ng buong site. Binabasa nito ang cache ayon sa resulta ng pagtutugma ng wika, at maglalabas ng error kapag nabigo ang pag-load. Sa development mode, i-import ang `devWait(comp_key, code)` mula sa `$i18n/dev.js` para i-preload ang diksyonaryo ng isang component.
- `i18nReg(comp_id, apply)` para mag-subscribe sa diksyonaryo ng buong site; `i18nComp(meta_url, source, lang_li, base_rel, apply)` para mag-subscribe sa diksyonaryo ng independent na component; at `i18nDemo(source, lang_li, prefix, hash_li, apply)` para mag-subscribe sa diksyonaryo ng online demo. Ang tatlong ito ay nagbabalik ng cleanup function, at tinatanggap ng `apply` ang array o object ng mga entry na tumutugma sa component.
- Ang `@webc.site/ui/$i18n/dev.js` ay nag-e-export din ng `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)`, at `devWatch(path, refresh = i18nDevDrop)`. Ang `devWatch` ay nagbabalik ng stop function na awtomatikong nagsasara ng event stream kapag naitago ang page. Ang source code ng mga component ay pare-parehong gumagamit ng `$i18n`; awtomatikong pipiliin ng development compiler ang development entry point, habang ang download at CDN versions ay hindi kasama ang hot-update logic.
