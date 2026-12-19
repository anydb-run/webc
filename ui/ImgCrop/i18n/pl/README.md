# Wybierz obszar przycięcia na oryginalnym obrazie

Kliknij miniaturkę na górze, aby wypróbować przycięcie oryginalnego obrazu w pięciu różnych proporcjach. Po przełączeniu przykładu ramka powraca do środka obrazu. Ikona przesyłania na dole umożliwia wybranie lokalnego obrazu.

Oryginalny obraz jest skalowany tak, aby wypełnić szerokość obszaru przycięcia. Gdy wysokość obrazu przekracza 40% wysokości widoku, można przewijać, aby zobaczyć resztę; na urządzeniach mobilnych można przesuwać w górę lub w dół poza ramką. Przyciski podglądu i przesyłania zawsze znajdują się pod obszarem przycięcia.

Przeciągnij ramkę, aby zmienić jej pozycję, lub przeciągnij dowolny róg albo użyj dwóch palców, aby zmienić rozmiar. Kliknięcie poza ramką przenosi ją w to miejsce. Na dole wyświetlany jest na żywo podgląd okrągłego awatara; podczas eksportu zachowywane są cztery rogi kwadratu.

## Minimalny rozmiar przycięcia

Czwartym parametrem funkcji `ImgCrop(dom, url, onReady?, min_size?)` jest minimalna długość boku ramki przycięcia na oryginalnym obrazie, wyrażona w pikselach; należy przekazać dodatnią liczbę całkowitą. Domyślnie wartość jest obliczana na podstawie awatara o wymiarach 128 px wyświetlanego na ekranie o podwójnej gęstości pikseli, co daje minimalny bok 256 pikseli. Na wszystkich urządzeniach stosowany jest ten sam standard, a przekazana wartość jest stosowana bezpośrednio.

Na przykład `ImgCrop(dom, url, undefined, 320)` wymaga, aby ramka miała co najmniej 320 × 320 pikseli. Jeśli którykolwiek bok oryginalnego obrazu jest krótszy niż 320 pikseli, interfejs wyświetli komunikat o ponownym wybraniu obrazu. Aby zapewnić, że eksportowany obraz 512 × 512 nie będzie powiększeniem oryginalnego obrazu, należy przekazać `512`.

## Zapisz obraz

Przycisk zapisu znajduje się w formularzu na zewnątrz. Gdy użytkownik kliknie Zapisz, wywołujący pobiera wynik przycięcia za pomocą `file()`.

Po przesunięciu fokusa na oryginalny obraz można przesuwać ramkę klawiszami strzałek; przytrzymanie klawisza Shift pozwala na precyzyjne przesuwanie o pojedyncze piksele. Klawisz plusa powiększa ramkę, a klawisz minusa ją zmniejsza.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` może być adresem bieżącego awatara lub tymczasowym adresem pliku lokalnego. W przypadku obrazów spoza bieżącej domeny usługa obrazów musi zezwalać bieżącej stronie na odczytanie ich za pomocą CORS. Kliknięcie ikony przesyłania po prawej stronie podglądu pozwala ponownie wybrać obraz w formacie JPG, PNG lub WebP.
- `onReady(ready)` jest opcjonalny. Na początku ładowania lub po zmianie obrazu przekazuje się `false`. Podczas dekodowania obrazu wyświetlane jest [Load](https://webc.site/zh/ui/Load); wartość `true` jest przekazywana dopiero po sprawdzeniu wymiarów i narysowaniu podglądu.
- `stage` wyświetla oryginalny obraz i ramkę przycięcia oraz przyjmuje fokus klawiatury. `canvas` wyświetla podgląd przycięcia.
- `file()` asynchronicznie zwraca plik PNG o wymiarach 512 × 512. Jeśli obraz nie jest jeszcze gotowy, zwracany jest `null`. Komponent odpowiada wyłącznie za przycięcie; przesyłanie jest obsługiwane przez wywołującego.
- `unmount()` usuwa komponent i zwalnia tymczasowe adresy utworzone wewnętrznie podczas zmiany obrazu. Tymczasowe adresy przekazane do komponentu powinny zostać zwolnione przez wywołującego po odmontowaniu.
