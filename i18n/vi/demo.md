# Hướng dẫn viết và gỡ lỗi minh họa

Mỗi component đều có bản xem trước độc lập, tự chứa bên trong `ui/<Comp>/demo/`, không cần backend hay pipeline phía trước, giúp tiện cho việc gỡ lỗi riêng lẻ và nghiệm thu tự động qua trình duyệt.

## 1. Quy phạm viết demo (`ui/<Comp>/demo/`)

- Tệp nhập `demo/_.js` xuất ra hàm thuần túy `(dom) => unmount`, khi hủy gắn kết sẽ dọn dẹp component và các subscription sự kiện.
- Định dạng trình diễn được viết trong `demo/_.styl`, không được ghi ngược các khoảng cách, nền hoặc khung viền dùng cho mục đích trình diễn vào file `_.styl` của chính component đó.
- Không được viết `@import '../_.styl'` trong `demo/_.styl` hoặc `@import` chéo giữa các component; component demo và các component phụ thuộc sẽ được import thông qua JS `import`.
- Dùng dữ liệu mô phỏng để thể hiện trạng thái cốt lõi và các tương tác điển hình, tránh các yếu tố lặp lại, thừa thãi:
  - Không viết lặp lại tên thành phần, các đoạn giới thiệu dài hoặc nút chuyển đổi ngôn ngữ "Tiếng Trung / Tiếng Anh" trong demo.
  - Hiển thị thanh trên cùng của trang đã tích hợp [I18n](../../ui/I18n/); khi gỡ lỗi từng component bằng lệnh `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) sẽ tự động gắn bộ chuyển đổi ngôn ngữ toàn cục ở góc trên bên phải
  - Các thành phần modal popup (như [Box](../../ui/Box/)) được kích hoạt khi nhấp vào nút, không tự động hiện ra khi mount và che mất toàn bộ trang.

## 2. Lệnh gỡ lỗi cục bộ

- Khởi chạy bản xem trước của trang hiển thị toàn bộ kho:

```sh
bun dev
```

- Khởi chạy chế độ xem trước cô lập từng thành phần (hỗ trợ HMR và cập nhật nóng các mục từ):

```sh
bun dev Copy
```

- Truy cập thống nhất trình duyệt tại `http://127.0.0.1:3000` (sử dụng `127.0.0.1` thay vì `localhost`).
- Sau khi thêm hoặc xóa thư mục thành phần trong `ui/`, cần khởi động lại `bun dev` để bộ nhớ đệm chỉ mục thư mục quét lại toàn bộ thành phần.

## 3. Danh sách kiểm tra nghiệm thu trình duyệt

- Kiểm tra console và các yêu cầu mạng không có lỗi 4xx/5xx hoặc ngoại lệ script.
- Cả phiên bản desktop (`1280x800`) và mobile (`390x844`) đều không bị tràn thanh cuộn ngang.
- Các tab, menu thả xuống, cửa sổ bật lên khi mở và khi đóng bằng phím Esc/màn hình mờ, phản hồi khi sao chép, bộ lọc tìm kiếm và điều hướng bằng bàn phím đều có thể kích hoạt bình thường.
- Các đường viền của danh sách thẻ, ô nhập liệu, khối mã và nút biểu tượng đều căn chỉnh đúng, không bị ép chữ hay xuống dòng.
