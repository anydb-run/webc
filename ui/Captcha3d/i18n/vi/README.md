# Quả cầu pha lê và bệ pháo quỹ đạo vòng cung

Kéo để điều chỉnh nòng pháo, nhấn nút bắn hoặc phím F để phóng một viên đạn pha lê. Cả cảm ứng, chuột và bàn phím đều hỗ trợ nhấn giữ bắn liên tục, thả tất cả phím bắn hoặc mất tập trung thì dừng. Bắn điểm và bắn liên tục dùng chung thời gian nghỉ 100 mili giây. Đường ngắm nét đứt dừng ở mép ngoài của quả bóng pha lê đầu tiên. Kéo dọc chỉ thay đổi ngoại hình góc ngửa của miệng bình. Khi bị trúng, vỏ quả bóng và đám điểm cùng nghiêng nhẹ rồi bật lại, thanh máu hình vòm ba ô trên đỉnh quả bóng giảm một ô mỗi phát, vỏ quả bóng lần lượt hiện màu xanh băng, xanh ngọc và đỏ.

Mỗi vòng, quả bóng nào bị trúng ba phát trước thì nổ, mảnh văng ra từ đám mây điểm gốc. Tinh vân phóng to, đổi màu, bảng chú giải cũ cuộn lên và ra ngoài, bảng chú giải mới cuộn vào từ phía dưới. Khi vệt sáng xiên quét qua, bảng chú giải luân phiên giữa chấm cam nền sáng và chấm trắng nền cam, vòng đầu dùng nền sáng. Nền cam dùng gradient của mũi tên, đổ bóng trong bo góc trên đậm dưới nhạt. Trong cảnh chuyển, bật tắt toàn bộ đám điểm và bảng chú giải, sau 800 mili giây khôi phục tính sát thương. Trong cảnh chuyển vẫn có thể ngắm và bắn liên tục, đường đạn và lực giật hiển thị bình thường, không bù tính sát thương. Khi vòng thứ sáu bị phá, khóa lệnh, hiển thị sau lần nổ cuối rồi thông báo cho đối tượng gọi. Chuyến tuần tra thường kéo dài 0,8 đến 1,3 giây, hai cánh lệch 0 đến 250 mili giây.

```js
const game = Captcha3d(stage)
await game.prepare()
const start = game.play(field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- Mô phỏng 20 bước mỗi giây, một ván tối đa 1200 bước (60 giây). Khi màn hình bị giảm khung hình, dùng lại vị trí thanh trượt lần trước, chỉ bù tính bắn liên tục khi vẫn đang giữ liên tục. Nếu hoàn thành vòng thứ sáu khi bù bước, thao tác và thời gian kết thúc tại bước đó. Kéo để ngắm theo độ dịch chuyển tương đối, nhấp đơn trên thanh trượt không thay đổi hướng.
- `field` là dữ liệu 14600 byte do phía tạo đề sinh ra, chứa 8 byte hạt chuyển động little-endian và nguyên liệu sáu vòng. Mỗi vòng chứa 6 nhóm, mỗi nhóm 192 điểm lấy mẫu ba chiều lưu xen kẽ và 64 điểm đường bao hai chiều có thứ tự. Khi truyền vào `Captcha3d(stage, track, hintCanvas)`, bảng chú giải và game dùng chung thiết bị, bộ đệm điểm và vòng lặp khung hình. Bỏ canvas bảng chú giải có thể debug game độc lập. Component không tiếp xúc với số hiệu quả bóng đúng hay mạng.
- `onBreak(commands, input, elapsed)` nhận được bản ghi thao tác liên tục của sáu vòng, loại đầu vào và số mili giây đã trôi so với thời điểm bắt đầu. `play` trả về giá trị đọc tại thời điểm bắt đầu theo đồng hồ đơn điệu của trang, dùng để lấy mẫu. Hệ tọa độ canvas là 1000 × 1260 (phía trên dành trước 60 đơn vị vùng đếm ngược, Wasm phát lại vẫn 1000 × 1200). Hết thời gian hoặc mất thiết bị khi đang chạy kích hoạt `onExpire()`. Chỉ kích hoạt một trong hai kết quả.
- Đổi câu hỏi trước tiên chờ `game.prepare()`, sau đó gọi `game.play(field, onBreak, onExpire)`, tái sử dụng canvas, vùng đệm mẫu và pipeline WebGPU. `game.stop()` chỉ kết thúc ván hiện tại.
- `setActive(false)` giải phóng phím và dừng vẽ, thời gian vẫn tiếp diễn. Gỡ bỏ sử dụng `drop()`.
- WebGPU render thống nhất dòng chảy tinh vân và parallax, vỏ quả bóng pha lê và đám hạt, ánh sáng nhiệt khi trúng và sóng xung kích khi nổ, đường ngắm nét đứt, thanh máu hình vòm ba ô đồng tâm lơ lửng, thanh đếm ngược bằng kính, nút bắn, nòng pháo mặt chất lỏng và lưỡi rắn phân nhánh. Lớp DOM chỉ giữ vùng cảm ứng không rào cản, văn bản, phím và bong bóng hướng dẫn, không có fallback hình 2D/SVG. Mô hình được sinh từ lấy mẫu cạnh và bề mặt, có biến dạng không gian nhẹ và điểm phân tán ngẫu nhiên. Khi tạo đề, ghi độ nghiêng ngẫu nhiên góc nhỏ vào tọa độ điểm. Trong game, quay ngang liên tục 360°, dao động dọc khứ hồi, mỗi mô hình theo hướng gốc đã định trước trong bảng chú giải, trụ tròn, khối lập phương và lăng trụ tam giác nhìn thấy mặt trên ở khung đầu. Sau khi chồng thêm nghiêng ngẫu nhiên và dao động, tổng góc nghiêng so với gốc được kiểm soát trong 15°. Mỗi quả bóng tự chọn tốc độ và hướng. Đám điểm dùng chấm tròn mờ, xa gần phân biệt qua che khuất độ sâu, sắc độ và độ sáng. Quả bóng đầu tiên mà đường ngắm chạm được phóng to mượt lên 1,25 lần, vỏ trong suốt, giữ mép sáng mảnh. Trúng vẫn dùng bán kính gốc. Mỗi đề tải dữ liệu điểm lên một lần, vòng chỉ thay đổi độ lệch đọc GPU.
- Thanh trượt pha lê trong suốt màu trắng chia thành sáu đoạn. Chất lỏng trong suốt màu xanh băng tăng theo số trúng tối đa của một quả bóng trong vòng hiện tại, mỗi lần tiến một phần ba đoạn. Số trúng của các quả bóng khác không cộng dồn. Phần giữa nòng pháo giữ vùng trong suốt, mặt chất lỏng và bọt khí nhìn xuyên qua nòng pháo. WebGPU tính độ nghiêng và dội của mặt chất lỏng dựa trên thao tác kéo gần nhất nửa giây. Khi bắn, đế chuyển đỏ, mặt chất lỏng dâng và nổi bọt, sau khi dừng dần hồi phục. Hoạt ảnh tái sử dụng bản ghi thao tác có sẵn.
- Văn bản được cung cấp bởi từ điển thành phần. Thanh trượt và phần mô tả dùng chung điểm giữa ngang; khi đổi ngôn ngữ, cập nhật tại chỗ văn bản, tên không rào cản và số đếm ngược.

## Gỡ lỗi độc lập

Trong kho WebC, chạy `bun pkg/3d/src/_.js preview ui/Captcha3d` để xem trước độc lập, nhấp để phát lại. Dùng `bun pkg/3d/src/_.js shot ui/Captcha3d` để kiểm tra ngắm, đường đạn, trúng, nổ, cuộn bảng chú giải, quét sáng nền, nòng pháo che mặt chất lỏng và khung cuối.

- `js/aim.js` thống nhất vị trí ray trượt, xác định bằng tia và giao điểm hiển thị được sau khi phóng đại quả cầu.
- `js/input.js` gộp thao tác bàn phím và con trỏ, lấy mẫu theo bước mô phỏng. `js/motion.js` xử lý trúng, thời gian nghỉ và chuyển vòng.
- `js/pose.js` ghi kết quả mô phỏng vào dữ liệu vẽ mỗi khung hình. `js/render.js` quản lý tài nguyên WebGPU và lệnh đệ trình. `js/crystal.js` tô màu vỏ quả cầu theo lượng máu còn lại.
