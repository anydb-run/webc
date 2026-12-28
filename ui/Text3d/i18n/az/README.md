# Köpüllü dilli üçölçülü yazı

Tərcümə, hərflə işarəsi ilə sinxron xətlənir. Əvvəlcə alt eskizə diaqonal xətlər qoyulur, daha qısa şimlər və daha yüksək yuxarı qatda boş iskelet qaldırılır; sonra alt qatdan yuxarıya doğru doldurulmuş rəng tətbiq olunur. Birləşmə zamanı eskiz solğunlaşır, diaqonal xətlər yalnız eskizin xətlərinin daxilinə yerləşdirilir, glifin içi isə şaffaf qalır. Brauzer şriftlərdən, hərflərin birləşməsindən və sətir qırılmasından məsuliyyət daşıyır; çoxsətirli mətnlərdə qaldırma hündürlüyü faktiki glif formasının yuxarı kənarına görə məhdudlaşdırılır.

[Həcmli yazı nişanının](../../../Word3d/i18n/zh/README.md) yanına yalnız mətn olan bir `.Brief` qoymaq kifayətdir. Ayrı istifadə ediləndə host cihazı, [yazı nişanı parametrlərini](../../../wgpu/draft/letter.js) və çərçivə dövrünü təmin edir.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- İntinalizasiyadan əvvəl `pose`-də üz qradientinin üç rəngini və yan səth rəngini qeyd edin. Hər çərçivədə parametrləri yeniləyin və `draw(progress, force)` çağırın; yazı proqresi 0-dan 1-ə qədər dəyər alır. Ölçü, şrift və tərcümə dəyişiklikləri hostu yenidən formatlaşdırmağa oyandırır.
- Kanvas təsdiqləndikdə orijinal mətn düyünü əvəz olunur, ikinci mətn qatı yerləşdirmək tələb olunmur. Host görünmədiyi və ya dinamik effektlər azaldıqda `hide()` çağırın, çıxarılarkən `dispose()` çağırın. Boş mətn, çoxdüyünlü kontent və kanvas yaratmaq mümkün olmayan mühitlərdə orijinal formatlaşdırma qorunur.
- [Çinə xas cizgilər](../../js/han.js) yalnız görünmə ardıcıllığını idarə edir. Hər cüt onaltılıq rəqəm ardıcıllıqla üfüqi və şaquli koordinatları ifadə edir; boşluq qələmin qalxmasıdır. Konfiqurasiya edilməmiş simollar oxu ardıcıllığına görə hərf forması boyunca açılır; əlaqəli yazı və birləşmə simolları bütün sətir formatlaşdırmasını saxlayır.
