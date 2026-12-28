# Thành phần trang lỗi 404

Thành phần tương tác hiển thị thông báo 404 ở giữa cùng chú ma con bằng kính lỏng, bao gồm hiệu ứng mắt theo dõi, phát tia laser giận dữ và Easter egg nổ-tái sinh khi nhấp, hỗ trợ chuyển đổi địa chỉ mục tiêu và ngôn ngữ ngay tại chỗ qua `setHref` và `$i18n`.

## Các điểm chính khi tích hợp

Với trang tĩnh, chỉ cần truyền địa chỉ trang chủ. Khi ứng dụng một trang cần xử lý thao tác quay lại, hãy cung cấp `onHome(href, event)`. Sau khi chuyển ngôn ngữ, gọi `setHref(next)`, callback sẽ nhận được địa chỉ mới. Khi rời khỏi trang lỗi, gọi `unmount()`.

## Ví dụ sử dụng

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Tham số và giá trị trả về

- `dom`: phần tử container đích để gắn
- `home_href`: địa chỉ liên kết trang chủ, mặc định `'/'`
- `onHome(href, event)`: callback tùy chọn để chặn sự kiện nhấp nút quay lại (thường dùng cho chuyển hướng PJAX)
- Giá trị trả về `[setHref, unmount]`: `setHref(next_href)` cập nhật liên kết nút quay lại, `unmount()` dọn dẹp vòng lặp hoạt ảnh, lớp laser/canvas và hủy thành phần
