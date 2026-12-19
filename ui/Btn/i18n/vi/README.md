# Hệ thống nút thủy tinh lỏng thống nhất

Dựa trên token thiết kế `Lg` để cung cấp các nút thông thường, nút thao tác chính, nút cảnh báo, nút công cụ dạng tròn và nút biểu tượng nội dòng với quy cách thống nhất.

## Điểm cần lưu ý khi tích hợp

Nhập `./ui/Btn/_.js` tại điểm vào của component. Sự kiện nút do bên gọi gắn. Khi phát yêu cầu, đặt `button.disabled = true`, sau khi kết thúc khôi phục theo trạng thái nghiệp vụ. Nếu đếm ngược mã xác thực vẫn đang chạy, giữ trạng thái vô hiệu. Nút biểu tượng cần có nhãn có thể đọc được.

## Ví dụ sử dụng

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Giải thích các lớp kiểu

- `.Btn`: Nút viên nang thủy tinh thông thường, hỗ trợ các bộ sửa đổi `.Main` (màu xanh chính), `.Err` (màu đỏ cảnh báo) và `.Pill` (viên thủy tinh lỏng bo tròn)
- `.Btn.Add` hiển thị dấu cộng phía trước văn bản, đổi màu theo màu chữ, vẫn hiện khi hover và nhấn. Có thể kết hợp với `.Main`, `.LgBtn`.
- `.Btn.Multiline`: văn bản dài tự xuống dòng, nút tăng chiều cao theo nội dung, phù hợp thao tác song song trên màn hình hẹp.
- `.BtnC`: Nút công cụ nổi dạng tròn `44x44px`, hỗ trợ `.Sm` (nút tròn nhỏ gọn `28x28px`), tích hợp sẵn vị trí giữ chỗ biểu tượng `.Ico`
- `.BtnP`：Chung một bộ nút pill dạng viên nang kính với `.BtnC` (cao `44px`, chiều rộng tự động điều chỉnh), `.A` biểu thị mục hiện tại (bóng đổ lõm vào trong)
- `.BtnIco`: Nút biểu tượng nội dòng `32x32px` (tự động chống chen lấn)
