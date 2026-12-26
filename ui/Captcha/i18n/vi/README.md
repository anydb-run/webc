# Mã xác minh bay tinh vân

Nhìn vào bảng chú giải động màu cam trên thẻ nền trắng, kéo máy bay chiến đấu ở phía dưới để nhắm vào đĩa bay có cùng hoa văn, giữ để khai hỏa. Duy trì trúng đích cùng một đĩa bay đủ 300 miliôpét sẽ trừ một ô. Thả tay, di chuyển hoặc đổi mục tiêu thì phần máu chưa trừ sẽ hồi lên. Khi trừ máu lần hai, đĩa bay sẽ ngẫu nhiên chọn một trong bốn đĩa bay còn lại để hoán đổi vị trí. Theo cạnh sáng để nhắm lại vào hoa văn gốc, trừ đầy bốn ô là phá hủy được. Mỗi vòng 25 giây. Thanh đếm ngược chuyển từ xanh lá sang vàng, 5 giây cuối chuyển đỏ và nhấp nháy nhẹ. Phá sai mục tiêu, xác thực không đạt hoặc hết thời gian thì thẻ nền trắng hiển thị "Xác thực không đạt". Nhấn "Bấm đây chơi lại" mới lấy đề mới.

- Trên màn hình cảm ứng có thể dùng hai ngón tay để đồng thời nhắm và khai hỏa. Trên máy desktop, dùng chuột kéo máy bay chiến đấu, giữ F hoặc nút khai hỏa để bắn.
- Lấy đề, giải mã chú giải hoặc chờ gửi quá 8 giây sẽ dừng thao tác hiện tại, nhấn thử lại mới lấy đề mới. Thao tác đã gửi không tự động gửi lại.
- Mất focus sẽ dừng lấy mẫu và vẽ. Khi chờ kích hoạt cửa sổ sẽ hiện nút khởi động, tự động tiếp tục sau khi lấy lại focus. Đếm ngược vẫn tiếp tục, nếu đã hết thời gian, quay lại trang vẫn dừng ở trang thử lại.
- Mũi tên màu cam chỉ vào chú giải SVG hai chiều. Hoa văn hạt ba chiều bên trong đĩa bay bắt đầu từ góc ngẫu nhiên, quay quanh trục dọc một vòng, hiển thị lặp. Trò chơi được render qua [Captcha3d](../Captcha3d), khi đổi ngôn ngữ vẫn giữ nguyên câu hỏi hiện tại, vị trí nhắm và tiến độ.

## Tích hợp

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` trả về `[id, hint, field]`. Mã đề dài 16 byte, hình mẫu là SVG Blob, dữ liệu trò chơi là Uint8Array.
- `submit(id, commands, trace, signal)` trả về `[PASS]` hoặc `[RETRY]`. Phản hồi thất bại không kèm đề mới. Lỗi mạng được ném trực tiếp.
- `commands` mỗi 50 mili giây một byte. Dấu vết có dạng `[loại đầu vào, thời gian (ms), điểm lấy mẫu]`, mỗi điểm gồm số mili giây kể từ khi gửi, tọa độ ngang dọc so với canvas và dấu ngắt. Chỉ ghi nhận con trỏ toàn trang trong thời gian hoạt động của đề hiện tại, lưu tối đa 63 điểm. Khi không nhận được sự kiện di chuyển, danh sách điểm sẽ rỗng.
- Gọi `unmount()` để dọn dẹp các trình lắng nghe, hoạt ảnh, địa chỉ hình mẫu và các yêu cầu chưa hoàn tất. Đóng hộp thoại trả về false, khi thông qua trả về true.

Bản demo cục bộ gọi Wasm trong Worker, phù hợp để trải nghiệm thao tác. Khi cần xác minh ở phía máy chủ, sử dụng [Captcha.api](../Captcha.api).
