# Mã xác minh bay tinh vân

`1 / 6` bên cạnh tiêu đề cho biết vòng hiện tại và tổng số vòng, sẽ được cập nhật cùng với hình minh họa. Quan sát hình minh họa động mà mũi tên chỉ vào, kéo pháo đài để nhắm vào quả cầu pha lê có cùng hoa văn. Chạm nhẹ để bắn một viên, giữ để bắn một viên sau mỗi 100 mili giây. Ba phát bắn trúng cùng một quả cầu sẽ khiến nó nổ tung, sau đó cả sáu quả cầu và hình minh họa sẽ được thay thế. Đoạn chuyển tiếp kéo dài 0,8 giây, vẫn có thể bắn nhưng không tính sát thương. Thanh trượt pha lê trong suốt ở phía dưới được chia thành sáu đoạn, chất lỏng trong suốt màu trắng bạc sẽ dần dần lấp đầy tương ứng với số lần bắn trúng cao nhất của một quả cầu trong vòng đó. Lấp đầy một đoạn có nghĩa là hoàn thành một vòng, việc bắn đúng hay sai sẽ được kiểm tra thống nhất ở cuối cùng. Mỗi vòng đều phải quan sát lại hình minh họa, sau khi kết thúc sáu vòng mới tiến hành kiểm tra thống nhất. Phá vỡ quả cầu sai trong bất kỳ vòng nào cũng sẽ không thể vượt qua.

Sau khi vượt qua kiểm tra, thanh trên cùng và khu vực chơi được loại bỏ cùng lúc, dấu tích màu xanh lá hiển thị ở giữa thẻ. Cửa sổ bật lên tự động đóng sau 600 mili giây và trả về true, thẻ nhúng giữ lại dấu tích.

Mỗi ván 60 giây. Thanh đếm ngược màu xanh băng chuyển động mượt theo từng giây, còn 25 giây chuyển sang vàng hổ phách, còn 15 giây chuyển sang đỏ thắm, 5 giây cuối bắt đầu nhấp nháy nhịp thở và thắp sáng thanh highlight phía trong. Phá vỡ mục tiêu sai, xác thực không đạt hoặc quá thời gian, thẻ nền trắng hiển thị "Xác thực không đạt". Bấm "Bấm đây chơi thêm ván" mới lấy đề mới.

- Màn hình cảm ứng cho phép dùng hai ngón tay để vừa nhắm vừa bắn cùng lúc. Trên máy để bàn, dùng chuột kéo pháo, nhấn phím F hoặc bấm nút bắn để nổ súng. Cảm ứng, chuột và bàn phím đều hỗ trợ giữ để bắn liên phát.
- Lấy đề, chuẩn bị WebGPU hay chờ gửi quá 8 giây sẽ hủy thao tác hiện tại; nhấp thử lại mới lấy đề lần nữa. Thao tác đã gửi không tự động gửi lại.
- Mất focus sẽ dừng lấy mẫu và vẽ. Khi chờ kích hoạt cửa sổ sẽ hiện nút khởi động, tự động tiếp tục sau khi lấy lại focus. Đếm ngược vẫn tiếp tục, nếu đã hết thời gian, quay lại trang vẫn dừng ở trang thử lại.
- Vòng 1, 3, 5 có nền nhạt chấm cam, vòng 2, 4, 6 có nền cam chấm trắng. Khi đổi vòng, hình minh họa cuộn lên trên, một vệt sáng chéo quét qua, màu nền và chấm tròn đảo màu cùng lúc. Theo dõi chấm tròn đang di chuyển để quan sát toàn bộ đường viền. Mỗi vòng 1 giây, luồng sáng và bóng mờ tồn tại trong nửa vòng. Chấm tròn trên đường viền dao động nhẹ, cách một chấm luôn sáng, các chấm còn lại hiện ẩn ngẫu nhiên. Phần đuôi để lại các cặp bóng mờ, nhẹ nhàng lan ra dọc theo đường viền vừa đi qua, nhiễu nền định kỳ đổi vị trí. Tất cả chấm tròn đều không trong suốt, kích thước và màu sắc thống nhất, đồng thời phóng to và thu nhỏ. Đám mây điểm ba chiều trong quả cầu pha lê liên tục xoay theo chiều ngang, mỗi vòng khoảng 3,7 đến 5,5 giây, dao động nhẹ lên xuống. Khi nhắm, quả cầu phóng to, phản quang giảm, có thể nhìn rõ hình dạng bên trong. Trò chơi được kết xuất bằng [Captcha3d](../../../Captcha3d/), khi đổi ngôn ngữ sẽ giữ lại câu hỏi hiện tại, vị trí nhắm và tiến độ.

## Tích hợp

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- Thẻ mặc định rộng 344px. Có thể đặt `--captcha-width: 416px` trên vùng chứa gắn thẻ; hộp thoại bật lên có thể đặt cùng biến này trên `.Box.CapBox`. Khi không gian khả dụng hẹp hơn, thẻ sẽ tự động thu nhỏ. Khung hình trò chơi giữ tỷ lệ 50∶63; việc thu phóng không làm thay đổi tọa độ xác minh và cũng không cần gửi kích thước màn hình lên máy chủ.
- `load(signal)` trả về `[id, field]`. Mã câu hỏi dài 16 byte, `field` là Uint8Array 14600 byte chứa đám mây điểm và hình minh họa hai chiều.
- `submit(id, commands, trace, signal)` trả về `[PASS]` hoặc `[RETRY]`. Phản hồi thất bại không kèm đề mới. Lỗi mạng được ném trực tiếp.
- `commands` ghi nhận một byte mỗi 50 mili giây. Quỹ đạo có dạng `[loại đầu vào, thời gian mili giây, các điểm lấy mẫu]`, mỗi điểm bao gồm số mili giây tính từ khi phá vỡ vòng thứ sáu, tọa độ ngang dọc tương đối so với khung vẽ và dấu ngắt. Loại đầu vào biểu thị bằng số: 0 là không xác định, 1 là chuột, 2 là cảm ứng, 3 là bút. Chỉ ghi nhận con trỏ toàn trang đáng tin cậy (`isTrusted`) trong thời gian hoạt động của câu hỏi này, mỗi 50 mili giây lấy mẫu tối đa một lần, thao tác hai ngón ưu tiên ghi nhận ngón đang nhắm, giữ tối đa 63 điểm. Ván dài áp dụng chiến lược bảo toàn đoạn ở độ phân giải đầy đủ: giữ lại 63 điểm gần nhất, và cho từng thiết bị ưu tiên giữ lại đoạn liên tục có kéo-thả trong khung vẽ với độ chính xác cao (`shift = 0`) từ các điểm bị loại (tối đa 24 điểm), tránh làm loãng và biến dạng điểm cũ; khi chỉ dùng nút bắn, tự động suy luận loại thiết bị con trỏ đã thu thập, khi bù khung chỉ giữ lại các điểm tại thời điểm phá vỡ và trước đó, đủ 60 giây sẽ hết giờ trực tiếp, tọa độ bất thường vượt giới hạn được ghi nhận trực tiếp là điểm ngắt. Khi chưa nhận được sự kiện di chuyển, danh sách điểm để trống. Nếu thanh trượt di chuyển, Wasm sẽ yêu cầu quỹ đạo không trống và khi di chuyển khoảng cách lớn thì tọa độ ngang không được hoàn toàn đứng yên.
- Gọi `unmount()` để dọn listener, hoạt ảnh, tài nguyên GPU và các yêu cầu chưa hoàn tất. Đóng hộp thoại trả về false, khi đạt trả về true.

Bản demo cục bộ gọi Wasm trong Worker, phù hợp để trải nghiệm thao tác. Khi tích hợp chính thức, hãy chuyển bản ghi thao tác cho máy chủ xác minh trong `submit`.
