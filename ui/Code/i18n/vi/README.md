# Vùng chứa hiển thị code nền sáng và nút sao chép một chạm

Khối code và khung lệnh một dòng với hiệu ứng kính mờ chuyển màu nhẹ, tích hợp nút sao chép có biểu tượng `Copy`.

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
