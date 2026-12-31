# Dropdown chọn một hỗ trợ tìm kiếm theo tên, mã rút gọn và bí danh

Nhập từ khóa để lọc các tùy chọn, dùng phím mũi tên và Enter để xác nhận, hoặc dùng chuột, chạm màn hình để chọn. Phím Esc hủy chỉnh sửa và khôi phục tùy chọn ban đầu. Khi rời khỏi ô nhập liệu, nội dung khớp hoàn toàn sẽ tự động được xác nhận. Lớp nổi được định vị bằng [dropPanel](https://webc.site/zh/ui/dropPanel), danh sách dài tái sử dụng thanh cuộn ảo của [Scroll](https://webc.site/zh/ui/Scroll), chiều cao tự điều chỉnh theo nội dung sau khi lọc.

```js
const city = SelectSearch(form)
city.init('Thành phố', [['tokyo', 'Tokyo'], ['paris', 'Paris']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Sân bay', [
  ['pudong', 'Sân bay Thượng Hải Phố Đông', 'PVG', ['Shanghai', 'Phố Đông']],
  ['haneda', 'Sân bay Tokyo Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` được gắn vào trong `dom`. Khi người dùng xác nhận tùy chọn mới, hàm `onChange(value)` sẽ được gọi. Lớp nổi mặc định có cùng chiều rộng với ô nhập liệu, cũng có thể truyền vào một dòng biểu mẫu kết hợp làm phần tử căn chỉnh.
- `init(label, item_li, value?)` cập nhật tại chỗ nhãn và các tùy chọn. Mỗi mục có dạng `[giá trị duy nhất, tên, mã rút gọn?, danh sách bí danh?]`, các trường đều dùng chuỗi, danh sách bí danh là mảng chuỗi. Tên hỗ trợ khớp một phần, mã rút gọn và bí danh hỗ trợ khớp tiền tố. Khi đặt mã rút gọn, sau khi chọn sẽ hiển thị mã rút gọn, tên được hiển thị nổi phía trên.
- Khi bỏ qua `value`, lựa chọn hiện tại được giữ lại; khi vô hiệu hóa, mục đầu tiên sẽ được chọn. Danh sách trống sẽ vô hiệu hóa ô nhập liệu. Khi cập nhật danh sách, từ khóa đang nhập sẽ được giữ lại.
- `input` là ô nhập liệu gốc. `getVal()` trả về giá trị đã xác nhận, trả về chuỗi rỗng khi danh sách trống. `isEditing()` cho biết hiện có nội dung nhập liệu chưa được xác nhận.
- `setVal(value, notify = false)` đặt tùy chọn, mặc định không kích hoạt hàm callback. Giá trị không tồn tại sẽ bị bỏ qua.
- `unmount()` đóng lớp nổi và dọn dẹp các nút, trình lắng nghe cũng như các đăng ký ngôn ngữ.
