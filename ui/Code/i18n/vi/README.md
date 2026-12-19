# Vùng chứa hiển thị code nền sáng và nút sao chép một chạm

Khối code và khung lệnh một dòng với hiệu ứng kính mờ chuyển màu nhẹ, tích hợp nút sao chép có biểu tượng `Copy`.

## Các điểm chính khi tích hợp

Khi chỉ hiển thị một đoạn văn bản, hãy dùng `Code(dom, text)`. Có thể bỏ qua định danh ngôn ngữ và chế độ nội dòng. Khi lệnh thay đổi, hãy gọi trực tiếp `setText(next)`, nút sao chép sẽ đọc nội dung đã cập nhật. Khi xóa khối mã, hãy gọi `unmount()` để dọn dẹp cả tương tác sao chép.

## Ví dụ sử dụng

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Tham số và giá trị trả về

- `dom`: Nút gốc để gắn vào
- `text`: chuỗi mã nguồn ban đầu, sau đó được cập nhật tại chỗ thông qua `setText(text)`
- `lang`: Mã ngôn ngữ tùy chọn
- `inline`: Có bật chế độ lệnh một dòng cô đọng hay không, mặc định `false`
- Trả về `[setText, unmount]`: Hàm cập nhật nội dung và hàm dọn dẹp khi hủy gắn
- Khi đã có nút mã, hãy dùng hàm xuất có tên `codeCopy(root, code)` để thêm nút sao chép vào vùng chứa. Gọi hàm dọn dẹp được trả về sẽ xóa nút mà vẫn giữ lại mã gốc.
