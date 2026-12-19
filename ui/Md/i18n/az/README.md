# Yüngül təhlükəsiz Markdown render komponenti

Markdown mətnini qüsursuz kətan düzülüş düyünlərinə render edir, təhlükəli keçid protokollarını süzür və `Code` kod bloklarını və kopyalama düymələrini daxil edir.

## Birləşdirmənin əsas nöqtələri

Konteyneri və Markdown mətnini ötürmək əsas mətnin göstərilməsi üçün kifayətdir; kod blokları və kopyalama düymələri komponent tərəfindən yerləşdirilir. Əgər çağırıcı tərəf artıq statik HTML yaratdıbsa, `mdHydrate(root)` funksiyasından istifadə edərək kod bloklarını idarəetməyə götürün və əsas mətnin təkrar render edilməsinin qarşısını alın.

## İstifadə nümunəsi

```js
const [setMd, unmount] = Md(host, '# Başlıq\n\nƏsas mətn')
```

Kod mətni dərhal göstərilir. Kod bloku ilə qarşılaşdıqda `Code` və `Copy` yüklənir; gözləmə müddətində yuxarı sağ küncdə kiçik ölçülü `Load` göstərilir. Yükləmə uğursuz olsa belə, mətni əl ilə seçmək mümkündür. [markdown](https://webc.site/zh/ui/markdown) modulundakı `mdOptions()` vasitəsilə render seçimləri yaradılır və dördüncü parametrdə ötürülür. Məzmunu yeniləmək üçün `setMd(next_md, next_opt)` funksiyasını çağırın; silinmə zamanı isə `unmount()` funksiyasını çağırın.

## Parametrlər və ixraclar

- Standart ixrac `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`：sənəd konteynerini yerləşdirir və `[setMd, unmount]` qaytarır. `setMd(next_md, next_opt)` əsas mətni və seçimləri əvəz edir.
- `codeMount(host, code, lang)` kod bloklarını fərdiləşdirməyə imkan verir. `host` kod bloku üçün yer tutan düyündür, `code` kod mətni, `lang` isə blok dilinin identifikatorudur. Qaytarılan dəyərin ikinci elementi silinmə funksiyası kimi istifadə olunur. Bu parametr ötürülmədikdə daxili `Code` və kopyalama düyməsindən istifadə edilir.
- `opt` parametri [markdown](https://webc.site/zh/ui/markdown) modulundakı render seçimlərini qəbul edir; bunlara `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` və `font_url` daxildir.
- İsteğe bağlı geri çağırma funksiyası `onTitle(title)` ilk render zamanı və əsas mətn hər dəfə əvəz edildikdə birinci səviyyəli başlığın mətnini sinxron şəkildə alır. Başlıq olmadıqda boş simvollar sırası ötürülür. Bu funksiyadan pop-up başlığını yeniləmək üçün birbaşa istifadə edilə bilər.
- Yalnız başlıq və metaməlumatları oxumaq lazımdırsa, komponent üslublarının yüklənməsinin qarşısını almaq üçün `@webc.site/ui/markdown.js` faylından `mdBrief` funksiyasını idxal edin.
- Adlandırılmış ixrac `mdSplit(md_text = '')`：ilkin `# ` başlığını qısa məzmun kimi çıxarır və `[brief, body, meta]` qaytarır.
- Adlandırılmış ixrac `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`：məzmunu birbaşa göstərilən düyünə render edir və təmizləmə funksiyası qaytarır.
- `mdHydrate(root)` adlı funksiyanı eksport edin: statik render edilmiş `pre.MdCode` kod bloklarını avtomatik olaraq konteynerə bürüyərək `Copy` kopyalama düyməsini əlavə edin və silinmə funksiyasını qaytarın
