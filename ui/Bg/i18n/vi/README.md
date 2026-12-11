# Nền canvas lụa mềm mại không tì vết

Cung cấp nền lụa mềm mại màu trắng xám nhạt đồng nhất toàn trang cùng thiết lập lại bố cục cơ bản, có thể tái sử dụng cho các vùng chứa canvas độc lập thông qua `.Bg`.

## Ví dụ sử dụng

```js
const canvas = $div('Bg')
```

## Giải thích kiểu

- Thiết lập đồng nhất trong `@layer base` cho `html, :host` phông chữ sans-serif biến đổi toàn cục `t`, cuộn mượt và tinh chỉnh phông chữ, tránh ghi đè độ ưu tiên cục bộ của component
- Tự động thiết lập cho `html, body` nền viewport cố định `svg/bg.svg` và màu mực chính `var(--c-ink, #111)`
- Cấu hình đồng nhất phông chữ monospace `c` cho `code, kbd, samp, pre` và lớp công cụ `.Mono` (bao gồm `.Mono > input` / `.Mono > textarea`), đồng thời bật `font-family: inherit` cho các control form
- Lớp kiểu `.Bg` có thể sử dụng trực tiếp để tô nền cho các khối cục bộ
