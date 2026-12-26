---
publish: false
---

# Đĩa bay tinh thể và chiến đấu cơ quỹ đạo vòng cung

Trò chơi độc lập trình bày năm đĩa bay. Kéo chiến đấu cơ để ngắm, giữ để bắn. Mỗi lần trúng sẽ trừ một ô năng lượng, đĩa bay sẽ né tránh theo phương ngang.

```js
const game = Captcha3d(stage, field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- `field` là dữ liệu 5761 byte do phía ra đề tạo ra, chứa pha ban đầu chuyển động và độ sáng hoa văn được lưu trữ xen kẽ. Thành phần không tiếp xúc với đáp án đúng, chú giải hay mạng.
- `onBreak(commands, input, x, y)` nhận bản ghi thao tác, loại đầu vào và vị trí phá vỡ. Hệ tọa độ là 1000 × 1200. Hết thời gian sẽ kích hoạt `onExpire()`. Chỉ một trong hai kết quả được kích hoạt.
- `setActive(false)` giải phóng phím và dừng vẽ, thời gian vẫn tiếp diễn. Gỡ bỏ sử dụng `drop()`.
- WebGPU xử lý tinh vân, phản xạ tinh thể và vỏ đĩa bay. Khi giảm hiệu ứng động, mất thiết bị hoặc không có WebGPU, vẫn giữ đĩa bay phẳng, hoa văn và thao tác tương tự.
- Văn bản được cung cấp bởi từ điển thành phần. Thanh trượt và phần mô tả dùng chung điểm giữa ngang; khi đổi ngôn ngữ, cập nhật tại chỗ văn bản, tên không rào cản và số đếm ngược.
