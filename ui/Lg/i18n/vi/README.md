# Vật liệu cơ bản và token thiết kế cho kính lỏng

Cung cấp bộ token biến CSS `:root` thống nhất về thị giác và bố cục cho toàn trang, cùng lớp bề mặt kính lỏng bán trong suốt `.Lg`, cho phép host ghi đè biến để tùy chỉnh một chạm chủ đề và chiều rộng trang.

## Ví dụ sử dụng

```js
const panel = $div('Lg')
```

## Biến và kiểu dáng tích hợp sẵn

- Token màu sắc: `--c-ink`、`--c-txt`、`--c-sub`、`--c-meta`、`--c-main`、`--c-ok`、`--c-err`、`--c-line`
- Gradient bề mặt và kết cấu tiêu đề: `--bg-glass`、`--bg-main`、`--bg-head`、`--sh-head`
- Token bố cục và nhịp điệu: `--w-max`（chiều rộng container tối đa toàn cục, mặc định `1360px`）、`--inset-x`（bù trừ khoảng đệm quang học capsule/thanh bên `21px`）、`--pad-x`（máy tính để bàn `24px` / di động `16px`）、`--sp-sec`（khoảng trắng trên tiêu đề mục `16px` / di động `14px`）、`--nav-top`（độ lệch trên thanh bên cố định `68px`, trạng thái thu gọn `:root.NavHide` tự động chuyển thành `16px`）
- Lớp kiểu dáng `.Lg`: nền kính mờ bán trong suốt, viền mảnh và ánh sáng nội tại phía trên
