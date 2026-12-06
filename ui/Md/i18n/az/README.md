# Yüngül təhlükəsiz Markdown render komponenti

Markdown mətnini qüsursuz kətan düzülüş düyünlərinə render edir, təhlükəli keçid protokollarını süzür və `Code` kod bloklarını və kopyalama düymələrini daxil edir.

## İstifadə nümunəsi

```js
const [setMd, unmount] = Md(host, '# Başlıq\n\nƏsas mətn')
```

## Parametrlər və ixraclar

- Standart ixrac `Md(dom, md_text)`: sənəd konteynerini yerləşdirir və `[setMd, unmount]` qaytarır
- Adlandırılmış ixrac `mdSplit(md_text)`: ilk sətirdəki `# ` prefiksini qısa təqdimat kimi çıxarır və `[brief, body]` qaytarır
- Adlandırılmış ixrac `mdRender(host, md_text)`: məzmunu birbaşa göstərilən düyünə render edir və təmizləmə funksiyasını qaytarır
