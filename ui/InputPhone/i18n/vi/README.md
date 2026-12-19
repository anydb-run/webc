# Ô nhập số điện thoại có thể tìm mã vùng theo quốc gia hoặc khu vực

Dùng [SelectSearch](https://webc.site/zh/ui/SelectSearch) để lọc theo mã vùng, tên khu vực bằng ngôn ngữ hiện tại, tên tiếng Anh hoặc mã khu vực hai ký tự. Chọn bằng phím mũi tên lên xuống, xác nhận bằng Enter, hủy bằng Esc. Bạn cũng có thể dán số hoàn chỉnh có dấu cộng vào ô số điện thoại

```js
const phone = InputPhone(form)
phone.init('Số điện thoại')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Số điện thoại', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- `InputPhone(dom, value = '', selected = '')` thông số thứ ba chỉ định khu vực và mã vùng. Giá trị ban đầu có thể điền số nội địa hoặc số hoàn chỉnh bắt đầu bằng dấu +, số hoàn chỉnh sẽ được tách theo mã vùng dài nhất
- `init(label, hint?)` cập nhật tại chỗ nhãn và gợi ý số điện thoại. Khi chuyển ngôn ngữ giao diện, tên khu vực được cập nhật bởi `Intl.DisplayNames` của trình duyệt
- `input` là ô nhập số nội địa. Đổi mã vùng cũng kích hoạt sự kiện `input` của ô nhập này
- `number()` trả về chuỗi số kèm dấu cộng và mã vùng, bỏ khoảng trắng, dấu ngoặc và gạch nối, giữ số 0 đầu. Trả về chuỗi rỗng khi mã vùng không hợp lệ, số nội địa trống, chứa ký tự không phải số hoặc tổng cộng vượt quá 15 chữ số. Quy tắc số của từng khu vực do bên nghiệp vụ kiểm tra
- `selection()` trả về định danh tùy chọn gồm mã khu vực và mã vùng, ví dụ `CA+1`. Truyền lại giá trị này khi gắn lại để phân biệt các khu vực dùng chung mã vùng
- `preference()` trả về định danh khu vực đã chọn, trả về chuỗi rỗng khi suy luận tự động. Truyền lại giá trị này khi gắn lại để giữ hành vi khớp tự động
- `unmount()` đóng hộp kéo xuống, hủy liên kết lưu trữ, gỡ bỏ node, listener và đăng ký ngôn ngữ

## Mã vùng mặc định và bộ nhớ cục bộ

Khi chưa chỉ định số ban đầu và khu vực, ưu tiên đọc bản ghi cùng tên. Khi không có bản ghi, dùng ngôn ngữ hiện tại `LANG` của [$i18n](https://webc.site/zh/ui/$i18n), suy ra khu vực thông dụng qua [country](https://webc.site/zh/ui/country). Ví dụ `zh` chọn +86, `zh-TW` chọn +886, `ja` chọn +81. Khi khu vực không có trong danh sách tin nhắn, dùng +86. Chỉ ô nhập trống chưa chỉnh sửa sẽ thay đổi mã vùng mặc định theo ngôn ngữ

Mặc định không đọc/ghi bộ nhớ cục bộ. Sau khi gọi `setName('checkout')`, `name` của ô nhập là `checkout`, thông qua [storeBind](https://webc.site/zh/ui/storeBind) ghi lại khu vực, mã vùng và số nội địa gần nhất vào `webc:phone:checkout`. Các instance cùng tên được đồng bộ trong cùng trang và cùng tab cùng nguồn. Các trường độc lập như người nhận và liên hệ nên dùng tên khác nhau

Xóa số vẫn giữ mã vùng. Gọi `setName('')` để dừng đồng bộ, giữ giá trị hiện tại và bản ghi có sẵn. Số được lưu dạng rõ trong trình duyệt, nên bật thận trọng khi dùng chung thiết bị

## Nguồn mã vùng

Mã vùng được tổng hợp dựa trên [mã điện thoại quốc tế của Aliyun](https://help.aliyun.com/zh/sms/product-overview/dialing-codes), và bổ sung [mã vùng Caribbean thuộc Hà Lan +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) theo [danh sách điểm đến tin nhắn](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). Danh sách được lưu cục bộ, phạm vi có thể gửi thực tế phụ thuộc vào việc mở thông dịch vụ tin nhắn
