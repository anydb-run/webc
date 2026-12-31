# Hộp chọn quốc gia hoặc khu vực có thể tìm kiếm

Mở danh sách để chọn trực tiếp, hoặc nhập tên bằng ngôn ngữ hiện tại, tên tiếng Anh, mã khu vực hai chữ số hoặc mã vùng điện thoại để lọc. Dùng phím mũi tên và Enter để xác nhận, Esc để hủy. Ô nhập liệu hiển thị tên đã địa phương hóa, hàm callback trả về mã khu vực hai chữ số ổn định.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` Mặc định suy đoán khu vực ban đầu dựa trên ngôn ngữ giao diện hiện tại. Khi chuyển ngôn ngữ, giữ lại các tùy chọn và từ khóa đang nhập.
- `input` là ô nhập liệu gốc. `getVal()` trả về mã vùng đã xác nhận. `isEditing()` cho biết đang tìm kiếm.
- `setVal(code, notify = false)` cập nhật lựa chọn, mặc định không gọi callback. `unmount()` dọn dẹp node, listener và subscription ngôn ngữ.
- Trình chọn tái sử dụng tương tác bàn phím và thanh cuộn ảo của [SelectSearch](https://webc.site/zh/ui/SelectSearch). Chung dữ liệu [country](https://webc.site/zh/ui/country) với [InputPhone](https://webc.site/zh/ui/InputPhone). Mỗi vùng chỉ hiển thị một lần, các vùng khác nhau dùng chung mã quốc gia có thể được chọn riêng.
