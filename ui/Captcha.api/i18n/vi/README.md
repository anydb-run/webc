---
publish: false
---

# Giao diện nhị phân của mã xác minh bay

Chạy `bun run captcha` trong thư mục gốc của WebC để khởi động dịch vụ Bun cục bộ. Bản demo dùng chung một tệp Wasm với máy chủ.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Gửi yêu cầu POST đến `/captcha` để lấy đề. Phản hồi có độ dài cố định 14616 byte, lần lượt gồm 16 byte số đề, 8 byte hạt giống chuyển động và tài liệu của sáu vòng. Mỗi vòng bao gồm 2304 byte đám mây điểm ba chiều và 128 byte minh họa hai chiều. Đám mây điểm được lưu trữ xen kẽ gồm 6 nhóm, mỗi nhóm có 192 mẫu điểm ba chiều. Phía tạo đề đã áp dụng nhiễu nhẹ và độ nghiêng ngẫu nhiên ở góc nhỏ, đồng thời xáo trộn độc lập trong từng nhóm. Mỗi điểm chiếm 2 byte, ba tọa độ mỗi loại 5 bit, độ sáng 1 bit. Minh họa gồm 64 điểm hai chiều được sắp xếp theo đường viền, mỗi điểm có X và Y mỗi loại 8 bit.
- Để xác minh, gửi thân yêu cầu nhị phân chưa nén đến `/captcha/verify`, phải có `Content-Length`. Phần đầu gói v4 có tổng cộng 20 byte. Byte đầu tiên sau số đề có 6 bit thấp là số mẫu, 2 bit cao là loại đầu vào. Byte thứ hai, từ thấp đến cao, lần lượt là chỉ số tỷ lệ tọa độ 3 bit, cờ bitmap chỉ thị 1 bit và phiên bản 4 bit. Cuối cùng là E, số mili giây từ khi bắt đầu đến khi phá vỡ ở vòng thứ sáu, dạng u16. Loại đầu vào 0 là chưa xác định, 1 là chuột, 2 là màn hình cảm ứng, 3 là bút.
- Mỗi ván kéo dài 60 giây, 20 bước mỗi giây, tối đa 1200 bước. Bước đầu tiên luôn ở vị trí giữa và không bắn. Bit cao nhất của byte điều khiển biểu thị yêu cầu bắn, 7 bit còn lại là vị trí trên thanh trượt. Khi thời gian hồi kết thúc và yêu cầu được đặt, đạn sẽ được bắn; cả bắn từng phát và giữ đều phải cách nhau ít nhất 2 bước. Việc bắn trong giai đoạn chuyển tiếp chỉ tiêu tốn thời gian hồi. Chỉ gửi bitmap thay đổi và giá trị thay đổi khi thời gian ngắn hơn. Mỗi điểm quỹ đạo chiếm 4 byte, nếu khoảng cách đạt 1813 mili giây thì thêm một byte, tối đa 63 điểm (tối đa 32 byte mở rộng). Giới hạn toàn bộ gói là 1504 byte. Phiếu có hiệu lực 70 giây kể từ khi ký. Phía front-end và server cần nâng cấp đồng bộ.
- Số nguyên đa byte theo thứ tự little-endian, loại thông điệp là `application/octet-stream`. Phản hồi lấy đề không được nén. Xác minh thành công trả về 204, không thành công trả về 422. Cả hai đều không có thân phản hồi. Sau khi nhấp thử lại, máy khách mới lấy đề mới. Mỗi phiếu chỉ được xác minh một lần.
- Dịch vụ Bun đặt `maxRequestBodySize` là 1504. Route xác thực từ chối yêu cầu thiếu độ dài (411), yêu cầu vượt chiều dài (413) và yêu cầu có mã hoá nội dung (415).
- Host gọi `create()` nhận được `[packet, verify]`, gửi trực tiếp gói có độ dài cố định `packet`, lưu `verify` cùng `performance.now()` sau khi tạo tài nguyên và đóng gói theo số hiệu đề. Khi đọc xong hoàn toàn gói trả lời, ghi nhận giá trị của cùng một đồng hồ, lấy ra và xóa phiếu, gọi `verify(answer, received - started)`. Chênh lệch thời gian do host cung cấp, gói trả lời nhị phân không cần thêm dấu thời gian. Giao diện Wasm là `verify(ticket, byte_len, elapsed_ms)`, trong đó `byte_len` là số byte của gói trả lời.
- Bước đầu tiên sớm nhất có thể trúng đích. Mỗi vòng có 3 phát bắn, cách nhau ít nhất 2 bước, giữa các vòng có khoảng 16 bước chuyển tiếp. Thời gian ngắn nhất về lý thuyết là `(1 + 6 × 2 × 2 + 5 × 16) × 50 = 5250` mili giây. Ván đấu phải thỏa mãn `5250 ≤ E < 60000`, số bước là `1 + floor(E / 50)`. Chênh lệch mili giây của host sau khi làm tròn xuống phải nhỏ hơn 70000, và sau khi trừ đi E phải nằm trong khoảng từ 0 đến 10000. Thời gian truyền, khởi tạo và gửi dùng chung 10 giây này, server không thể độc lập quan sát thời điểm bắt đầu. Một lần gửi gồm sáu lệnh liên tiếp, server kiểm tra từng vòng quả cầu đầu tiên bị phá vỡ và bước cuối cùng, sau đó kiểm tra quỹ đạo.
- Máy chủ đọc `{ id, commands, trace, passed }` qua hàm gọi lại tùy chọn `onTrace`. Bản demo lưu phiếu trong tiến trình, chưa kết nối với phiên nghiệp vụ.
