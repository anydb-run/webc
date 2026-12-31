# Mermaid axın diaqramını SVG-yə çevirin

Demo sahəsində keş dalaqlarını, uğursuzluqda təkrar cəhd və xidmət qruplarını dəyişmək üçün mənbə kodunu redaktə edərək nəticəni əvvəlcədən görmək olar. Hər nümunənin dəyişiklikləri ayrıca saxlanılır; «Nümunəni bərpa et» düyməsi yalnız cari nümunəni sıfırlayır.

Brauzer və server tərəfi birbaşa axın diaqramı yarada bilər, səhifə elementlərinə daxil olmağa ehtiyac yoxdur. Markdown komponenti `Md` yalnız `mermaid` kod blokuna rast gəldikdə renderleyici yükləyir.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Giriş qatı"]
    direction LR
    A["Qapı<br>9000"] --> B["Xidmət"]
  end
  B ==>|Yaz| C[("Saxlama")]`)
```

- `mermaid(src)` SVG sətrini sinxron şəkildə qaytarır. Diaqram növü dəstəklənmirsə və ya qovşaqlar yoxdursa, boş sətr qaytarılır və `Md` ilkin kod blokunu saxlayır.
- `isFlowchart(src)` yalnız `flowchart` və ya `graph` bəyanatını yoxlayır; ayrıca daxil edildikdə isə yerləşdirmə və çəkmə kodunu yükləmir.
- Qovşaqların koordinatlarını oxumaq üçün ardıcıl olaraq `parseFlow(src)`, `layoutGraph(parsed)` və `renderSvg(layout)` funksiyalarını çağırmaq olar. Təhlil uğursuz olarsa, `parseFlow` `null` qaytarır.

## Yerləşdirmə

- `TD`, `TB`, `BT`, `LR`, `RL` istiqamətləri dəstəklənir. Nəzərə alınmış qruplar üçün istiqaməti ayrıca `direction` vasitəsilə təyin etmək olar.
- Qrup başlığı çərçivənin üstündə yerləşir, sol tərəfdəki qısa xətt çərçivə ilə eyni səviyyədə olur. Qatlar arası keçid xətləri orta qatın xarici tərəfindən dolanır. Dar ekranlarda `Md` diaqramı daxilində üfüqi sürüşdürmə mümkündür.
- Birləşmə xətlərinin hər iki tərəfində boşluqları buraxmaq olar, məsələn, `A-->B`. `A & B --> C` ilə dalları birləşdirin, `A -.->|Yenidən cəhd| A` ilə öz-özünə dövrə çəkin.
- Düyünlərdə `<br>`, `\n` və ya tırnaq daxilindəki sətirbaşlama simvollarından istifadə edərək mətni sətirlərə bölmək olar. Birinci sətirdə ad, sonrakı sətirlərdə isə daha kiçik şriftlə izah göstərilir.
- Düzbucaqlı, yumru künclü düzbucaqlı, kapsul, silindr, romb, dairə və alt prosess qovşaqları, həmçinin bütöv, kəsik, qalın xətlər və ikiyönə oxlar dəstəklənir.

Düyünlər `A@{ shape: cyl, label: "数据库" }` formatında da yazıla bilər. Dəstəklənməyən formalarda etiketlər düzbucaqlı kimi göstərilir. Birləşdirmə xətləri nömrələnə bilər; animasiyalar və xüsusi əyrilər hələlik işlənmir.

## Genişləndirmə və yoxlama

- Düyün sintaksisinə əlavələr etdikdə `node.js` faylındakı formalara dair cədvəldə başlanğıc və son simvolları, həmçinin forma adını qeyd edin. Uzun başlanğıc simvolları qısa simvolların qarşısında yerləşdirilməlidir; məsələn, əvvəlcə `[[`-ın, sonra isə `[`-ın uyğunluğu yoxlanmalıdır.
- `scan.js` ifadələrin, xassələrin və etiketlərin sərhədlərini müəyyənləşdirməkdən cavabdehdir. Tırnaq daxilindəki vergüllər, nöqtəli vergüllər və sətirbaşlamalar olduğu kimi saxlanılır; xassə qiymətlərində mötərizələr iç-içə yerləşdirilə bilər. Üslub yenə də `style.js` tərəfindən ayrıca yoxlanılır.
- `rank.js` düyünləri aşkar yığından istifadə edərək gəzir və yalnız səviyyə hesablanarkən geri birləşmələri və təkrarlanan birləşmələri aradan qaldırır. `route.js` portları ilkin birləşmələrə uyğun şəkildə paylayır; yalnız şəkildə birləşmə etiketləri olduqda əyri nümunələri seçir.
- Sintaksisi və ya düzülüşü dəyişdirdikdən sonra `bun test test/mermaid.test.js test/dist.test.js` əmrini işə salaraq şəklin strukturunu, koordinatları və lazımi hallarda daxil edilən kodun həcmini yoxlayın. Səhifədəki demo vasitəsilə dalları, öz-özünə dövrələri və qruplaşdırmaları yenidən yoxlayın.

## Rəngləndirmə

Ən xarici qrup və keçid xətti etiketləri şəffafdır, nəzərə alınmış qruplar açıq boz, qovşaqlar isə ağ fonludur. Keçid xətləri etiket çərçivəsində kəsilir ki, mətnin üstündən keçməsin. Fərziyyə olaraq kölgə istifadə edilmir.

- `--mmd-border` qrup və qovşaq çərçivələrini vahid şəkildə idarə edir.
- `--mmd-accent` başlıq qısa xəttini, qalın xətti və onların etiketlərini idarə edir; fərziyyə olaraq saytın əsas rəngi olan `--c-main` istifadə olunur. `--mmd-line` adi keçid xətlərini idarə edir.
- `--mmd-fg` və `--mmd-sub` müvafiq olaraq əsas mətni və izah mətnini idarə edir. Keçid xətti etiketləri yarımqalın şriftlə göstərilir, çərçivə mətnlə eyni rəngdə olur, xəttin eni mətnin xətt qalınlığına uyğun təyin edilir; qalın xətt etiketləri əsas rənglə, adi etiketlər isə izah mətninin rəngi ilə göstərilir.
- `--mmd-group` nəzərə alınmış qrupların fon rəngini, `--mmd-card` isə qovşaqların fon rəngini idarə edir. `--mmd-node` qovşaqların fon rəngini əvəz edə bilər.
- Diaqramda `style` və ya `classDef` vasitəsilə təyin edilmiş qovşaq rəngləndirməsi fərziyyəvi üsluba üstünlük verir.
