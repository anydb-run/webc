# Chọn vùng cắt trên ảnh gốc

Nhấp vào ảnh thu nhỏ phía trên để thử cắt với năm tỷ lệ khác nhau của ảnh gốc. Khi chuyển đổi ví dụ, khung chọn sẽ trở về chính giữa ảnh. Biểu tượng tải lên bên dưới cho phép chọn ảnh từ thiết bị.

Ảnh gốc được trải đều theo tỷ lệ để lấp đầy chiều rộng vùng cắt. Khi chiều cao ảnh vượt quá 40% chiều cao khung nhìn, có thể cuộn để xem; trên điện thoại, có thể vuốt lên xuống từ bên ngoài khung chọn. Các nút xem trước và tải lên luôn nằm bên dưới vùng cắt.

Kéo khung chọn để điều chỉnh vị trí, kéo một góc bất kỳ hoặc dùng hai ngón tay để điều chỉnh kích thước. Nhấp vào bên ngoài khung sẽ di chuyển khung chọn đến vị trí đó. Phía dưới hiển thị trước ảnh đại diện hình tròn theo thời gian thực; khi xuất ra, bốn góc vuông sẽ được giữ lại.

## Kích thước cắt tối thiểu

Tham số thứ tư của `ImgCrop(dom, url, onReady?, min_size?)` là độ dài cạnh tối thiểu của khung cắt trên ảnh gốc, tính bằng pixel, và phải là số nguyên dương. Mặc định được tính dựa trên ảnh đại diện 128px hiển thị trên màn hình 2x, cạnh tối thiểu là 256 pixel. Cùng một tiêu chuẩn được áp dụng cho các thiết bị khác nhau; giá trị truyền vào sẽ có hiệu lực ngay.

Ví dụ `ImgCrop(dom, url, undefined, 320)` yêu cầu khung chọn có kích thước ít nhất 320 × 320 pixel. Nếu một trong hai chiều của ảnh gốc nhỏ hơn 320 pixel, giao diện sẽ yêu cầu chọn lại ảnh. Nếu cần đảm bảo ảnh xuất ra 512 × 512 không phóng to so với ảnh gốc, hãy truyền `512`.

## Lưu ảnh

Nút lưu được đặt trong biểu mẫu bên ngoài. Khi người dùng nhấp vào nút lưu, bên gọi sẽ lấy kết quả cắt thông qua `file()`.

Sau khi tập trung vào ảnh gốc, dùng các phím mũi tên để di chuyển khung chọn; giữ Shift để tinh chỉnh từng pixel. Dùng phím cộng để phóng to khung chọn, phím trừ để thu nhỏ.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` có thể là địa chỉ ảnh đại diện hiện tại hoặc địa chỉ tạm thời của tệp cục bộ. Đối với ảnh từ miền khác, dịch vụ hình ảnh phải cho phép trang hiện tại đọc thông qua CORS. Nhấp vào biểu tượng tải lên bên phải nút xem trước để chọn lại ảnh định dạng JPG, PNG hoặc WebP.
- `onReady(ready)` là tham số tùy chọn. Truyền `false` khi bắt đầu tải hoặc đổi ảnh. Trong quá trình giải mã ảnh, giao diện hiển thị [Load](https://webc.site/zh/ui/Load); chỉ khi kích thước đạt yêu cầu và bản xem trước vẽ xong mới truyền `true`.
- `stage` hiển thị ảnh gốc và khung chọn, đồng thời nhận focus bàn phím. `canvas` hiển thị bản xem trước sau khi cắt.
- `file()` trả về bất đồng bộ tệp PNG kích thước 512 × 512. Nếu ảnh chưa sẵn sàng, hàm trả về `null`. Thành phần này chỉ chịu trách nhiệm cắt ảnh; việc tải lên do bên gọi xử lý.
- `unmount()` gỡ bỏ thành phần và giải phóng các địa chỉ tạm thời được tạo ra trong quá trình đổi ảnh. Các địa chỉ tạm thời được truyền vào do bên gọi giải phóng sau khi gỡ bỏ.
