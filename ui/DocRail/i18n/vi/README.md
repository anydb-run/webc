# Thanh bên cố định, điều chỉnh vị trí và chiều cao theo thanh điều hướng phía trên

Thêm `.DocRail` cho thanh bên, đặt cạnh nội dung chính. Khi cuộn trang, thanh bên sẽ giữ nguyên ở dưới thanh điều hướng, và có thể cuộn độc lập nếu nội dung quá dài.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- Điều hướng tài liệu, mục lục bài viết và dòng thời gian blog sử dụng danh sách cuộn [Scroll](https://webc.site/zh/ui/Scroll), tiêu đề và thanh lọc sẽ luôn ở trên cùng. Khi danh sách vượt quá chiều cao khả dụng, bạn có thể cuộn hoặc di chuyển con trỏ đến vùng thanh trượt để thấy thanh cuộn. Khi chuyển đổi bài viết, mục hiện tại sẽ tự động cuộn vào vùng hiển thị.
- `--nav-top` kiểm soát vị trí cố định, mặc định dành trước 82px.
- `--rail-gap` kiểm soát khoảng trắng phía dưới, mặc định dành trước 20px. Chiều cao tối đa được tính bằng cách trừ hai khoảng này khỏi `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) và [Timeline](https://webc.site/zh/ui/Timeline) đã bao gồm kiểu dáng cho thanh bên. Bố cục nhiều cột có thể sử dụng kết hợp với [DocGrid](https://webc.site/zh/ui/DocGrid).
