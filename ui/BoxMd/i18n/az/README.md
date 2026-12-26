# Pop-up pəncərəsində Markdown oxumaq

`webc add BoxMd` əmrini işə salaraq istifadəçi müqaviləsini, yardım sənədlərini və izah səhifələrini göstərin. Çağırarkən Markdown faylının ünvanını ötürün.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` [Box](https://webc.site/zh/ui/Box) və [Md](https://webc.site/zh/ui/Md) komponentlərindən yenidən istifadə edir. Varsayılan olaraq səhifənin kök düyünündə yerləşdirilir, bağlanarkən əvvəlki fokus bərpa olunur, `await BoxMd(url)` `false` qaytarır. Pop-up yalnız oxumaq üçündür və bağlanma zamanı razılıq qeydi göndərilmir.

- Komponent sənəd ünvanına `GET` sorğusu göndərir; server uğurlu cavab verdikdə Markdown mətnini birbaşa qaytarır. Komponent əsas mətni `Response.text()` vasitəsilə oxuyur, şəbəkə xətası və ya 2xx olmayan cavab zamanı yenidən cəhd düyməsi göstərilir.
- Ünvandakı `$LANG` cari dilə uyğun əvəz olunur, məsələn, `/legal/zh/terms.md`. Pop-up daxilində dil dəyişdirildikdə sənəd yenidən yüklənir və əvvəlki sorğu dayandırılır.
- Sənədin birinci sətrindəki birinci səviyyəli başlıq əsas mətnin yuxarısında göstərilir. Nisbi keçidlər və şəkillər sənədin kataloqunu baza kimi götürür.
- Pop-up ekran hündürlüyünün ən çox 76% təşkil edir, əsas mətnin sürüşdürmə sahəsi isə ən çox 68% təşkil edir. Qısa sənədlər məzmununa uyğun yığılır, uzun sənədlər isə [Scroll](https://webc.site/zh/ui/Scroll) komponentinin virtual sürüşdürmə zolağı vasitəsilə sürüşdürülür; sürükləmə, maus çarxı və toxunma idarəetməsi dəstəklənir.
- Pop-up açıldıqda dərhal [Load](https://webc.site/zh/ui/Load) göstərilir, eyni zamanda sənəd sorğulanır və komponentlər ehtiyaca uyğun yüklənir, render edilir və sürüşdürülür. Yükləmə uğursuz olarsa, yenidən cəhd etmək mümkündür. `Esc` düyməsinə basmaq yalnız ən yuxarı pop-up pəncərəsini bağlayır. Pəncərəni əl ilə bağlamaq lazım gələrsə, adlandırılmış ixrac `mdDialog(url, dom?)` istifadə edin; bu, `[result, close]` qaytarır. `close()` çağırışı pop-up pəncərəsini bağlayır, `await result` isə pop-up bitənədək gözləyir.
