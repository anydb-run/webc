# Bố cục màn hình đầu tự thích ứng của trang chủ

Màn hình rộng: tiêu đề, mô tả và nút thao tác đặt ở phía trái, logo đặt ở phía phải. Màn hình hẹp: logo và tiêu đề đặt song song căn giữa, mô tả và nút mỗi phần chiếm một dòng. Khi chuyển đổi bố cục, giữ nguyên các node DOM và tiến độ hoạt hình.

## Ví dụ tích hợp

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Mô hình phát triển mới dành cho trí tuệ nhân tạo</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Toàn bộ thành phần</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Tài liệu</a>
      </div>
    </div>
  </div>
</section>
```

## Lưu ý khi sử dụng

- Thành phần chỉ cung cấp kiểu, không cần gọi hàm mount. Logo có thể là hình ảnh hoặc bộ chứa có canvas. Tương tác và dọn dẹp do người dùng chịu trách nhiệm.
- Cả phần mô tả lẫn vùng thao tác đều có thể lược bỏ. Trên màn hình hẹp, hai nút có cùng chiều rộng, một nút duy nhất chiếm đầy vùng thao tác. Văn bản dài có thể xuống dòng.
- Đặt `--hero-title` và `--hero-title-sm` trên node gốc để điều chỉnh cỡ chữ tiêu đề cho màn hình rộng và hẹp. Nút chính tiếp tục dùng `--bg-main`.

## Sử dụng biểu tượng chữ thương hiệu

Thêm `Branded` vào nút gốc, dùng `<h1><span>tên thương hiệu</span></h1>` để giữ nguyên văn bản tiêu đề, và đặt `--hero-aspect` bằng tỷ lệ khung của wordmark. Mã nguồn SVG của wordmark được nhập qua JS `?raw` và truyền cho [Word3d](../../../Word3d/i18n/zh/README.md), không còn dùng `--hero-word`. Màn hẹp: trừ khoảng trống khỏi tổng chiều rộng, chia cho tỷ lệ khung wordmark cộng một, để tính ra chiều cao chung của icon và wordmark. Nếu icon có vùng trong suốt đồng đều ở bốn cạnh, dùng `--hero-inset` để chỉ định tỷ lệ khoảng trống mỗi cạnh. Màn rộng: icon được sắp theo chiều cao nội dung phía trái, giới hạn kích thước khi thiếu không gian. Chế độ in và chế độ màu ép buộc sẽ hiển thị tiêu đề gốc.

`--hero-wide` và `--hero-narrow` tương ứng điều khiển chiều rộng tối đa của khu vực văn bản màn hình rộng tiếng Trung và toàn bộ nội dung trên màn hình hẹp. Mục giới thiệu dùng `--hero-ink` và `--hero-edge` để kiểm soát màu mặt chữ và màu mép dưới. Mẫu ở nút gốc cung cấp `--hero-chars` theo độ dài bản dịch hiện tại làm giá trị khởi điểm cho màn hình đầu; khi bật `heroView` sẽ đồng thời gắn thành phần script thuần [textFit](../../../textFit/i18n/zh/README.md), thông qua đo lường canvas ngoài màn hình và quy hoạch động để tự động tính ra giá trị `--hero-size` phù hợp nhất với chiều rộng cho từng ngôn ngữ. Ký tự tiếng Trung toàn giác nhỏ nhất 16 pixel, màn hình hẹp tối đa 22 pixel, màn hình rộng tối đa 26 pixel, câu ngắn căn chỉnh bằng khoảng trắng giữa các chữ.

Khi cần chuyển động theo icon, dùng cấu trúc tiêu đề của [wordmark 3D](../../../Word3d/i18n/zh/README.md). Ảnh dự phòng tĩnh do [Stage3d](../../../Stage3d/i18n/zh/README.md) truyền qua JS và gắn theo nhu cầu. [Giới thiệu 3D](../../../Text3d/i18n/zh/README.md) tô đường theo thứ tự đọc, đồng bộ màu với wordmark. Khi tắt hiệu ứng động, hiển thị văn bản gốc.
