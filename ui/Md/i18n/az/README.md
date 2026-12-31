# Yüngül təhlükəsiz Markdown render komponenti

Markdown mətnini qüsursuz kətan düzülüş düyünlərinə render edir, təhlükəli keçid protokollarını süzür və `Code` kod bloklarını və kopyalama düymələrini daxil edir.

## Birləşdirmənin əsas nöqtələri

Konteyneri və Markdown mətnini ötürmək əsas mətnin göstərilməsi üçün kifayətdir; kod blokları və kopyalama düymələri komponent tərəfindən yerləşdirilir. Əgər çağırıcı tərəf artıq statik HTML yaratdıbsa, `mdHydrate(root)` funksiyasından istifadə edərək kod bloklarını idarəetməyə götürün və əsas mətnin təkrar render edilməsinin qarşısını alın.

## İstifadə nümunəsi

```js
const [setMd, unmount] = Md(host, '# Başlıq\n\nƏsas mətn')
```

Kod mətni dərhal göstərilir. Kod bloku ilə qarşılaşdıqda `Code` və `Copy` yüklənir; gözləmə müddətində yuxarı sağ küncdə kiçik ölçülü `Load` göstərilir. Yükləmə uğursuz olsa belə, mətni əl ilə seçmək mümkündür. [markdown](https://webc.site/zh/ui/markdown) modulundakı `mdOptions()` vasitəsilə render seçimləri yaradılır və dördüncü parametrdə ötürülür. Məzmunu yeniləmək üçün `setMd(next_md, next_opt)` funksiyasını çağırın; silinmə zamanı isə `unmount()` funksiyasını çağırın.

## Eyni sənəddəki bir neçə axın sxemi

Hər sxem ayrıca bir `mermaid` kod bloğunda yazılır. Birinci sxem renderleyicinin endirilməsini başlatır, digər sxemlər eyni yükləməni paylaşır. Gözləmə zamanı hər sxemin yerində [Load](../Load/) göstərilir. Axın sxemi olmayan məqalələrdə renderleyici endirilmir.

Məsələn, aşağıdakı iki sxem eyni düyün nömrələrindən istifadə edə bilər, bir-birinə təsir etmir.

```mermaid
flowchart LR
  A[Məqaləni redaktə et] ==>|Saqla| B[Səhifəni yarat]
```

```mermaid
graph LR
  A[Səhifəni aç] ==>|Zərurətə görə yüklə| B[Axın sxemini göstər]
```

Modulun yüklənməsi uğursuz olduqda, sxem tipi dəstəklənmədikdə və ya sxemdə düyün olmadıqda, müvafiq mənbə kodu saxlanılır. Əsas mətnin yenilənməsi və ya komponentin sökülməsindən sonra köhnə yükləmə tapşırıqları yeni məzmunu əvəz etmir.

## Parametrlər və ixraclar

- Standart ixrac `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`：sənəd konteynerini yerləşdirir və `[setMd, unmount]` qaytarır. `setMd(next_md, next_opt)` əsas mətni və seçimləri əvəz edir.
- `codeMount(host, code, lang)` kod bloklarını tərtib etmək imkanı verir. `host` kod bloğunun yer tutucu düyünüdür, `code` kod mətnidir, `lang` çiti dil nişanəsidir. Qaytarılan dəyərin ikinci əzası sökmə funksiyası kimi xidmət edir. Bu geri çağırmanı ötürmək bütün kod bloklarını, o cümlədən axın sxemlərini öz üzərinə götürür.
- `opt` parametri [markdown](https://webc.site/zh/ui/markdown) modulundakı render seçimlərini qəbul edir; bunlara `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` və `font_url` daxildir.
- İsteğe bağlı geri çağırma funksiyası `onTitle(title)` ilk render zamanı və əsas mətn hər dəfə əvəz edildikdə birinci səviyyəli başlığın mətnini sinxron şəkildə alır. Başlıq olmadıqda boş simvollar sırası ötürülür. Bu funksiyadan pop-up başlığını yeniləmək üçün birbaşa istifadə edilə bilər.
- Yalnız başlıq və metaməlumatları oxumaq lazımdırsa, komponent üslublarının yüklənməsinin qarşısını almaq üçün `@webc.site/ui/markdown.js` faylından `mdBrief` funksiyasını idxal edin.
- Adlandırılmış ixrac `mdSplit(md_text = '')`：ilkin `# ` başlığını qısa məzmun kimi çıxarır və `[brief, body, meta]` qaytarır.
- Adlandırılmış ixrac `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`：məzmunu birbaşa göstərilən düyünə render edir və təmizləmə funksiyası qaytarır.
- Adlandırılmış export `mdHydrate(root)`: statik səhifələrdəki axın sxemləri və adi kod blokları üçün ayrı-ayrılıqda renderleyicini və kopyalama düyməsini yükləyir. Qaytarılan sökmə funksiyası ilkin düyünləri bərpa edir.
