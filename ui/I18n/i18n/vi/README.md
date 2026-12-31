# Nút chuyển đổi đa ngôn ngữ và cửa sổ bật lên chọn cuộn ảo

Tích hợp danh sách ngôn ngữ từ `@i18n.site/lang`, kết hợp với `Box` và `Scroll` để mang lại trải nghiệm chuyển đổi ngôn ngữ không cần làm mới trang.

Sau khi nhấp nút, trước tiên hiện `Load`, sau đó tải danh sách ngôn ngữ và thành phần cuộn. Khi chờ có thể đóng, nếu tải thất bại có thể thử lại trong hộp thoại.

## Các điểm chính khi tích hợp

Điểm vào ứng dụng tùy chỉnh trước tiên nhập từ `ui/$i18n/_.js` và gọi `init(lang_li, from_lang, initial)`. `I18n(dom)` mặc định dùng danh sách ngôn ngữ thời điểm chạy. Chỉ định `code_li` để giới hạn phạm vi. Khi chọn, thành phần trước tiên gọi `setLang(code)`, sau đó thực thi `onPick(code)` (nếu có), thích hợp để cập nhật địa chỉ tại đây.

## Ví dụ sử dụng

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Mô tả giao diện

- Mặc định xuất `I18n(dom, code_li, pop_dom, onPick)`: gắn nút biểu tượng ngôn ngữ và trả về `unmount()`
- Xuất có tên `i18nOpen(pop_dom, code_li, onPick, onClose)` trực tiếp mở cửa sổ chọn ngôn ngữ và trả về hàm đóng. Ví dụ `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
