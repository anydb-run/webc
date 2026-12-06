# Hafif ve Güvenli Markdown İşleme Bileşeni

Markdown metnini sorunsuz bir tuval düzenleme düğümüne işler, tehlikeli bağlantı protokollerini filtreler ve `Code` kod blokları ile kopyalama düğmelerini dahili olarak ekler.

## Kullanım örneği

```js
const [setMd, unmount] = Md(host, '# Başlık\n\nİçerik')
```

## Parametreler ve dışa aktarımlar

- Varsayılan dışa aktarım `Md(dom, md_text)`: Belge kapsayıcısını bağlar ve `[setMd, unmount]` döndürür
- Adlandırılmış dışa aktarım `mdSplit(md_text)`: İlk satırdaki `# ` ifadesini özet olarak çıkarır ve `[brief, body]` döndürür
- Adlandırılmış dışa aktarım `mdRender(host, md_text)`: İçeriği doğrudan belirtilen düğüme işler ve temizleme işlevi döndürür
