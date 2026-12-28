# Chữ nổi đa ngôn ngữ

Văn bản dịch và nhãn chữ đồng bộ đường viền; trước tiên phủ gạch chéo lên lớp nền, nâng các miếng đệm thấp hơn và khung rỗng tầng trên cao hơn, rồi đổ màu đặc từ dưới lên trên. Khi khép lại, lớp nền mờ dần; gạch chéo chỉ xuất hiện bên trong các nét của lớp nền, khoang chữ giữ nguyên trong suốt. Trình duyệt xử lý phông chữ, ký tự ghép và ngắt dòng; văn bản đa dòng bị giới hạn độ nâng theo mép trên thực tế của dạng chữ.

Chỉ cần đặt một file `.Brief` chỉ chứa văn bản cạnh [chữ nổi 3D](../../../Word3d/i18n/zh/README.md). Khi dùng riêng lẻ, host sẽ cung cấp thiết bị, [tham số chữ nổi](../../../wgpu/draft/letter.js) và vòng lặp khung hình.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Trước khi khởi tạo, ghi ba màu gradient mặt chữ và màu thành bên vào `pose`. Mỗi khung hình, cập nhật tham số và gọi `draw(progress, force)`, tiến độ viết nằm trong khoảng 0 đến 1. Thay đổi kích thước, font hoặc chữ dịch sẽ đánh thức host sắp xếp lại bố cục.
- Sau khi canvas được gửi, nó tiếp quản nút văn bản gốc, không cần đặt chồng lớp chữ thứ hai. Gọi `hide()` khi host không hiển thị hoặc cần giảm hiệu ứng động, gọi `dispose()` khi tháo gỡ. Nội dung rỗng, nội dung đa nút và môi trường không tạo được canvas sẽ dùng lại bố cục gốc.
- [Nét chữ Trung](../../js/han.js) chỉ điều khiển thứ tự hiển thị. Mỗi cặp số hex lần lượt biểu diễn tọa độ hoành và tung, khoảng trắng nghĩa là nhấc bút. Các ký tự chưa cấu hình sẽ được triển khai theo hình chữ theo thứ tự đọc; ligature và ký tự tổ hợp giữ nguyên bố cục toàn dòng.
