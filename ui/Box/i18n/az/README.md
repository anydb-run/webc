# Modallı pop-up pəncərəsi (fon örtüyü, bağlama düyməsi və Esc ilə bağlanma dəstəyi)

Mərkəzləşdirilmiş buzlu şüşə effektli modal üst qat; fərdi kart məzmununu, örtüyə klikləməyi və `Esc` qısayolu ilə bağlanmağı dəstəkləyir.

## İstifadə nümunəsi

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Bildiriş məzmunu')
  $add(card, title)
  return () => {}
})
```

## Parametrlərin izahı

- `render(card, boxClose)`：pop-up pəncərəsinin məzmununu yerləşdirir və təmizləmə bağlamasını qaytara bilər
- `dom`：yerləşdirmə üçün hədəf konteyner; standart olaraq `$root()` istifadə olunur
- `cls`：kök `.Box` düyünündə əlavə olunan sinif adı (məsələn, geniş pəncərə üçün `Wide`)
- `onClose`：pop-up pəncərəsi bağlandıqdan sonra işə salınan bildiriş geri çağırması
- `closable`: örtük, bağlama düyməsi və `Esc` vasitəsilə bağlanmağa icazə verilib-verilmədiyini göstərir, standart dəyər `true`-dir.
