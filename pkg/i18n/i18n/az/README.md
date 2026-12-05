# @webc.site/i18n

Web və [Lynx](https://lynxjs.org/) arasında yüngül, çoxdilli zamanında işləmə vəziyyətinin idarə edilməsi və tələb üzrə yükləyici.

`globalThis[Symbol.for('webc:i18n')]` vasitəsilə real vaxt vəziyyət magistralını paylaşaraq bir neçə onlayn idxal komponentinin və ya qarışıq yüklənmiş instansın cari tabda dil dəyişikliyi zamanı real vaxt rejimində sinxronlaşmasını təmin edir; həmçinin `BroadcastChannel` vasitəsilə eyni mənşəli digər tablara sinxronlaşdırıla bilər.

## İstifadə

Nümunə [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js) faylından götürülüb:

```js
import {
  LANG,
  i18nReg,
  i18nReset,
  langConf,
  langSet,
  onLang
} from '@webc.site/i18n'

const PACKS = {
    zh: [['Xoş gəlmisiniz', ['Salam, ', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Dəstəklənən dilləri, ilkin dili və asinxron dil paketi yükləyicisini konfiqurasiya edin
langConf({
  lang_li: ['zh', 'en'],
  lang: 'zh',
  prod_load: async (code) => PACKS[code]
})

const unWatch = onLang((code) => console.log('lang:', code)),
  unComp = i18nReg(0, ([title, greet]) => {
    console.log(LANG, '->', title, '|', greet('WebC'))
  })

await tick()
// Dil dəyişdirildikdən sonra hədəf dil paketini avtomatik çəkin və aktivləşdirilmiş komponent geri çağırışlarını yenidən işlədin
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Arayüz

### Vəziyyət dəyişənləri

- `LANG`: Yalnız oxunur; hazırda tətbiq olunan dil kodunu çıxarır
- `LANG_LI`: Yalnız oxunur; konfiqurasiyadakı bütün mövcud dillər siyahısını çıxarır

### langConf

`langConf(opts)` zamanında işləmə konfiqurasiyasını ilkinləşdirir və ya yeniləyir; adlandırılmış konfiqurasiya obyektini qəbul edir:

- `lang_li`: Mövcud dil kodlarının massividir
- `lang`: Zorla təyin olunan ilkin dil; göstərilmədikdə ardıcıllıqla `localStorage.L`, `lang_li[0]` oxunur və ya `'zh'`-a geri qayıdılır
- `from_lang`: Geri qayıdış mənbəyi dil kodudur
- `lang_map`: Dil kodlarını istehsal dil paketlərinin ünvanlarına bağlayan obyekt
- `base`: İstehsal paketlərinin nisbi yol prefiksi; standart dəyər `'/'`
- `dev_base`: İnkişaf rejimində komponent üzrə çəkilən yol prefiksi; standart dəyər `'/_i18n/'`
- `prod_load` / `dev_load`: Xüsusi asinxron yükləyicilər; treddərarası körpülər və ya yaddaş testləri üçün uyğundur

### langSet

`langSet(code)` cari dili dəyişir, yerli yaddaşı yeniləyir, `BroadcastChannel('webc:lang')` vasitəsilə eyni mənşəli digər tablara sinxronlaşdırır və sonra bütün abunəçilərə bildiriş göndərir.

### onLang

`onLang(fn)` dil dəyişikliyi zamanı işlənəcək qlobal geri çağırış qeydiyyatdan keçirir; `LANG` artıq ilkinləşdirilibsə, dərhal bir dəfə icra olunur və əlaqəni kəsmək üçün funksiya qaytarır.

### $i18n

Kompilyasiya zamanı yer saxlayan işarə funksiyası. [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) vasitəsilə dəyişdirilmədən zamanında işləmə zamanı birbaşa çağırıldıqda istisna yaradır.

### Kompilyasiya məhsulunun zamanında işləmə arayüzü

Aşağıdakı funksiyalar kompilyasiya plaginləri və ya ayrıca komponent paketləyiciləri tərəfindən avtomatik olaraq yaradılıb çağırılır:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`：Ayrı idxallar və onlayn URL komponentləri üçün özünü yetərli, tələb üzrə yükləmə bağlamasıdır; `langConf` açıq şəkildə çağırılmadıqda ilkin dili ardıcıllıqla `localStorage.L`, `navigator.language` və `from_lang` arasından uyğunlaşdırır, dil paketini `new URL(base_rel + lang + '.js', meta_url)` əsasında yükləyir və keşdə saxlayır
- `i18nReg(comp_id, apply)`：İstehsal tam paket rejimində komponent ID-sini bağlayır; tam paketi çəkdikdən sonra `bundle_li[comp_id]` vasitəsilə `apply`-i çağırır və eyni vaxtda baş verən ardıcıllıq pozuntularını qarşılamaq üçün sorğu nömrəsindən istifadə edir
- `i18nDev(comp_key, apply)`：İnkişaf rejimində `comp_key` əsasında tək komponent girişini çəkir və versiya yeniləmə qoşmağını qeydiyyatdan keçirir
- `i18nDevDrop(comp_key)`：İnkişaf rejimində komponentin versiya nömrəsini artırır, həmin komponentin keşini təmizləyir və cari girişi dərhal yenidən çəkir
- `devUrl(comp_key, code)`：`?v=` keşi pozma parametri ilə inkişaf paketi sorğu URL-sini hesablayır
- `i18nApply(code, bundle_li)`：Lynx-in əsas treddi fon arxa plandan gələn məlumatları qəbul etdikdən sonra onları istehsal keşinə daxil edir və dili tətbiq edir
- `i18nReset()`：Zamanında işləmə keşini sıfırlayır, `BroadcastChannel`-ı bağlayır, abunəlikləri və konfiqurasiya vəziyyətini təmizləyir; vahid testlərin təcridi üçün nəzərdə tutulub

### tplBind

`@webc.site/i18n/tpl.js` faylından idxal edin:

- `tplBind(entry_li)`：Lynx-in yığcam fraqment massivini (adi tam ədədlər ilkin parametrlərin interpolyasiya indekslərini, tkelementli `[idx]` massivləri isə HTML-əskap edilmiş interpolyasiyaları göstərir) çağırıla bilən stringə və ya qapalı funksiya bağlamasına bağlayır.
