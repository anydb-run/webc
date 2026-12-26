# Đăng nhập, đăng ký và chuyển đổi nhiều tài khoản

Chạy `webc add Auth`, nếu cần trang cài đặt tích hợp thì chạy thêm `webc add UserConf`. Trước tiên hãy liên kết giao diện quản lý tài khoản, sau đó chọn mở các phương thức đăng nhập nào. Email, mật khẩu điện thoại, tin nhắn và xác thực bên thứ ba đều có thể bật độc lập.

Trạng thái tài khoản có thể được đăng ký độc lập. Biểu mẫu và danh sách tài khoản chỉ được tải khi mở hộp thoại đăng nhập hoặc gắn chế độ xem nhúng; trong lúc chờ sẽ hiển thị `Load`. Sau khi đóng cửa sổ bật lên, các mô-đun đến muộn sẽ không được gắn.

## Khởi tạo quản lý tài khoản

Năm tham số đầu tiên của `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` là các hàm do ứng dụng cung cấp. Trong ví dụ, `initSettings` là `init` của [UserConf](https://webc.site/zh/ui/UserConf). Tham số thứ sáu là hàm gắn trang cài đặt; nếu bỏ qua sẽ ẩn mục cài đặt. Tham số thứ bảy là địa chỉ Markdown của thỏa thuận người dùng. Khi chỉ cần thỏa thuận, truyền `undefined` ở vị trí thứ sáu.

```js
const settings = initSettings(loadProfile).push(nameField(rename)),
  offAccounts = init(
    accountLi,
    switchAccount,
    signout,
    signoutAll,
    forget,
    settings,
    '/legal/$LANG/terms.md'
  ),
  offEmail = setEmail(loginEmail),
  offWatch = onAuth(renderUser, showError),
  user = await authOpen()

if (user) {
  const [, name] = user
  showName(name)
}
```

## Cài đặt tài khoản

Cả menu thao tác của tài khoản hiện tại và các tài khoản đã đăng nhập khác đều có thể hiển thị「Cài đặt」. Sau khi nhấp vào, thông tin của tài khoản được chọn sẽ mở trong cùng một lớp bật lên, đồng thời giữ nguyên danh tính đăng nhập hiện tại. Nút góc trên bên trái đưa về danh sách, nút đóng phía dưới kết thúc cửa sổ bật lên. Các tài khoản đã đăng xuất không có mục cài đặt.

`settings(dom, uid, refresh, onBack)` gắn theo ID người dùng và trả về hàm gỡ cài đặt. Trang cài đặt tùy chỉnh gọi `onBack()` để quay lại danh sách tài khoản. Sau khi lưu thông tin thành công, gọi `refresh()` để cập nhật danh sách tài khoản. Dùng [UserConf](https://webc.site/zh/ui/UserConf) có thể lần lượt thêm ảnh đại diện, tên người dùng, nhiều email, nhiều số điện thoại, mật khẩu và các trường tùy chỉnh. Bản demo dùng mã xác minh `123456`, mật khẩu gốc là `demo`. Các thay đổi chỉ giữ trên trang hiện tại.

## Đăng nhập thành công trả về gì

Sau khi đăng nhập thành công bằng email-mật khẩu, điện thoại-mật khẩu, mã xác minh SMS và bên thứ ba, đều trả về `[uid, name]`. Đăng ký rồi đăng nhập, chuyển đổi tài khoản cũng trả về hai giá trị này. `uid` là ID người dùng dạng số nguyên dương do máy chủ cấp, `name` là chuỗi biệt danh. Giao diện hiển thị biệt danh, thao tác tài khoản luôn dùng `uid`.

- `loginEmail(email, password)` thành công trả về `[1, 'Mira']`.
- `loginPhone(phone, password)` và `loginSms(phone, code)` khi đăng nhập cùng một tài khoản đều trả về `[4, 'Noah']`.
- `authorize(type_id, uid)` khi xác thực qua WeChat thành công, ví dụ trả về `[1042, '林夏']`.

Trên đây là dữ liệu demo. Tất cả hàm gọi lại phía máy chủ đều có thể trả về trực tiếp kết quả, hoặc trả về Promise phân giải ra kết quả đó. Khi đăng nhập thành công, máy chủ phải đã thiết lập phiên; lần truy vấn `accountLi()` tiếp theo đọc được cùng `uid` và `name`, và trạng thái của hàng đó là `CURRENT`.

## Danh sách tài khoản trả về gì

`accountLi()` trả về mảng các hàng tài khoản, mỗi hàng có định dạng `[uid, name, state, method, account?, avatar?]`. Khi không có bản ghi, trả về `[]`. Khi truy vấn thất bại sẽ ném lỗi, giao diện cung cấp tùy chọn thử lại.

```js
const rows = [
  [1042, 'Lâm Hạ', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` và `name` nhất quán với kết quả đăng nhập. Mỗi người dùng chiếm một hàng. Khi cùng một số điện thoại chuyển từ mật khẩu sang tin nhắn, `method` của hàng gốc được cập nhật.
- `state` biểu thị trạng thái tài khoản. `CURRENT` (2) là tài khoản hiện tại, `SIGNIN` (1) là tài khoản khác đã đăng nhập, `EXITED` (0) là tài khoản đã đăng xuất. Tối đa một hàng là tài khoản hiện tại.
- `method` là mã số của phương thức đăng nhập. Email là `EMAIL` (1), mật khẩu điện thoại là `PHONE` (5), tin nhắn là `SMS` (4). Đăng nhập bên thứ ba điền trực tiếp ID nền tảng trong `setProvider`.
- `account` là chuỗi email hoặc số điện thoại, dùng để hiển thị trong danh sách và điền lại khi đăng nhập lại. Số điện thoại giữ mã vùng và số không đứng đầu. Khi tài khoản trùng biệt danh thì chỉ hiển thị một lần.
- `avatar` là địa chỉ hình [ảnh đại diện](https://webc.site/zh/ui/Avatar) tùy chọn. Tài khoản bên thứ ba có ảnh đại diện thì cột thứ năm điền chuỗi rỗng; không có ảnh thì có thể kết thúc ở cột thứ tư. Khi chưa truyền địa chỉ hoặc tải thất bại, ảnh đại diện, chữ cái đầu biệt danh và hình giữ chỗ đều không hiển thị. Ảnh đại diện nằm ở cuối hàng; ảnh của tài khoản đã đăng xuất hiển thị màu xám.

Ví dụ trong `[1042, '林夏', CURRENT, 15]`, `1042` định danh người dùng, `15` định danh WeChat. Backend chỉ trả về ID nền tảng, danh sách và nút đăng nhập dùng chung tên nền tảng của `setProvider`, tiếng Trung hiển thị 「WeChat」, tiếng Anh hiển thị 「WeChat」. Giao diện không hiển thị ID người dùng hay ID nền tảng.

## Chuyển đổi, đăng xuất và xóa

- `switchAccount(uid)` chuyển sang tài khoản đã đăng nhập hoặc vào tài khoản hiện tại, thành công trả về `[uid, name]`.
- `signout(uid)` đăng xuất một tài khoản, thành công trả về `ACCEPTED`, giữ lại hàng đó và đổi trạng thái thành `EXITED`.
- `signoutAll()` đăng xuất tất cả tài khoản trên thiết bị, thành công trả về `ACCEPTED`, giữ lại tất cả bản ghi.
- `forget(uid)` xóa bản ghi hiển thị của tài khoản đã đăng xuất khỏi danh sách cục bộ trên máy chủ, thành công trả về `ACCEPTED`. Người dùng vẫn có thể đăng nhập lại.

Giá trị của `ACCEPTED` là `1`. Khi thao tác trên bị từ chối, trả về `REJECTED` (0); khi yêu cầu gặp lỗi sẽ ném exception. Trong lúc thao tác, nút hiển thị hoạt ảnh [Load](https://webc.site/zh/ui/Load) tại chỗ. Thành công thì truy vấn lại danh sách; thất bại thì cho phép thử lại.

Đóng cửa sổ bật lên chỉ kết thúc việc chờ trên giao diện. Các thao tác đăng nhập, đăng ký, đặt lại mật khẩu, chuyển đổi, đăng xuất và xóa đã gửi sẽ tiếp tục thực hiện. Sau khi thay đổi phiên thành công, Auth sẽ làm mới danh sách tài khoản vẫn đang đăng ký và thông báo cho các tab khác. Chỉ có hàm gọi lại `send` của việc gửi mã xác minh mới nhận `AbortSignal`.

## Bật phương thức đăng nhập theo yêu cầu

Mỗi kênh chỉ cấu hình một lần. Xác thực đăng nhập thất bại trả về `REJECTED` (0), tài khoản chưa đăng ký trả về `NOT_REGISTERED` (-1), yêu cầu bất thường thì ném lỗi. Các hằng số đều được nhập từ `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` Bật đăng nhập email mật khẩu.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` Cấu hình thống nhất đăng nhập tin nhắn SMS và mật khẩu điện thoại.
- Chỉ dùng mật khẩu điện thoại có thể gọi `setSms(undefined, loginPhone)`. Chỉ dùng tin nhắn có thể gọi `setSms(loginSms, undefined, sendSms)`. Trang đăng nhập sử dụng [TabLine](https://webc.site/zh/ui/TabLine) để chuyển đổi kênh. Khi cả hai phương thức đăng nhập bằng điện thoại đều được bật, chuyển đổi thông qua [DropChoice](https://webc.site/zh/ui/DropChoice) bên cạnh "Đăng nhập bằng điện thoại". Tiêu đề giữ nguyên, mũi tên chỉ phương thức hiện tại. Giữ lại số điện thoại, xóa mật khẩu và mã xác minh.
- Cấu hình lại sẽ thay thế toàn bộ kênh. Gọi `offEmail()`, `offSms()` hoặc `offProvider()` để hủy đăng ký toàn bộ nhóm callback tương ứng.

## Mã vùng điện thoại

Đăng nhập bằng mật khẩu điện thoại, đăng nhập bằng tin nhắn, đăng ký và đặt lại mật khẩu đều dùng chung [InputPhone](https://webc.site/zh/ui/InputPhone). Có thể nhập mã vùng, tên khu vực hoặc mã khu vực hai chữ số để lọc, cũng có thể dán toàn bộ số điện thoại vào ô số điện thoại. Khi chuyển đổi phương thức đăng nhập hoặc ngôn ngữ giao diện, số điện thoại và mã vùng đã điền sẽ được giữ lại.

Auth gọi `setName('auth')`, lưu số điện thoại, mã vùng và khu vực nhập gần nhất vào localStorage cục bộ tại `webc:phone:auth`. Đồng bộ giữa các tab cùng nguồn, không lưu mật khẩu và mã xác minh. Khi đăng nhập lại tài khoản đã chỉ định, ưu tiên điền lại tài khoản đó. Nếu không có bản ghi, suy đoán mã vùng mặc định dựa trên ngôn ngữ giao diện hiện tại. Sau khi xóa số điện thoại, mã vùng vẫn được giữ lại. Người khác trên thiết bị dùng chung cũng có thể thấy số điện thoại đã lưu.

Tất cả callback điện thoại đều nhận chuỗi có dấu cộng và mã vùng. Ví dụ, chọn +86 và điền `13800000000`, khi gửi sẽ gọi `sendSms(SMS, '+8613800000000', signal)`, khi xác minh sẽ gọi `loginSms('+8613800000000', '123456')`. Danh sách tài khoản cũng điền lại theo định dạng này. Sau khi chuyển mã vùng, mã xác minh sẽ bị xóa, khi chuyển về số cũ có thể tiếp tục đếm ngược gửi lại từ trước.

## Đăng ký và đặt lại mật khẩu

Email và điện thoại dùng chung định dạng callback sau. `account` là email hoặc số điện thoại của kênh hiện tại, `code` là chuỗi mã xác minh có giữ số không ở đầu. Xác minh thất bại trả về `REJECTED`, khi yêu cầu gặp lỗi sẽ ném ra ngoại lệ.

- `send(kind, account, signal)` thành công sẽ trả về số giây cho đến lần gửi tiếp theo được phép. Bản demo mặc định trả về `60`, khi triển khai chính thức sẽ lấy số giây do máy chủ trả về làm chuẩn. `kind` là `SMS` (4) cho đăng nhập bằng tin nhắn, `SIGNUP` (2) cho đăng ký hoặc `RESET` (3) cho đặt lại mật khẩu. [InputCode](https://webc.site/zh/ui/InputCode) đếm thời gian riêng biệt theo mục đích, kênh và tài khoản, nút gửi bị vô hiệu hóa trong quá trình gửi và trong thời gian đếm ngược.
- `reset(account, newPassword, code)` trả về thành công `ACCEPTED`. Kênh này cần cấu hình đồng thời cả gửi mã xác minh và đăng nhập bằng mật khẩu. Sau khi thành công, quay lại trang đăng nhập bằng mật khẩu của kênh này.
- `signup(account, name, password, code)` đăng ký và đăng nhập, trả về thành công `[uid, name]`. Kênh này cần cấu hình đồng thời gửi mã xác minh. Khi đăng nhập trả về `NOT_REGISTERED`, có thể vào quy trình đăng ký. Khi chỉ bật đăng ký, có thể gọi `setEmail(loginEmail, send, undefined, signup)`.
- Khi nhấp vào đăng ký hoặc đặt lại mật khẩu, cổng vào được quyết định dựa trên các kênh khả dụng cho thao tác hiện tại. Nếu hỗ trợ cả hai, trước tiên chọn số điện thoại hoặc email; nếu chỉ có một, điền trực tiếp; nếu không có kênh khả dụng, ẩn cổng vào. Sau khi quay lại trang lựa chọn, email và số điện thoại được giữ lại tương ứng. Ô mật khẩu tái sử dụng [InputPassword](https://webc.site/zh/ui/InputPassword).
- Khi có `agreementUrl`, bên dưới nút đăng ký sẽ hiển thị «Thỏa thuận người dùng». Nhấp vào, tài liệu được mở qua [BoxMd](https://webc.site/zh/ui/BoxMd), `$LANG` trong địa chỉ sẽ được thay bằng ngôn ngữ hiện tại. Sau khi đóng thỏa thuận, biểu mẫu gốc và đồng hồ đếm ngược mã xác minh được giữ lại. Nếu bỏ qua địa chỉ, toàn bộ dòng sẽ bị ẩn.

## Đăng nhập bên thứ ba

`setProvider(authorize, provider_li)` hiển thị các nền tảng theo thứ tự danh sách. Hàm gọi lại ủy quyền là `authorize(type_id, uid)`.

- Khi nhấp vào nút nền tảng, `uid` là `0`. Khi ủy quyền lại từ tài khoản đã đăng xuất, truyền ID người dùng dạng số của dòng đó để phân biệt nhiều tài khoản trên cùng một nền tảng.
- Ủy quyền thành công trả về `[uid, name]`. Ví dụ, sau khi người dùng «Lâm Hạ» đăng nhập qua WeChat, dòng chính hiển thị «Lâm Hạ», dòng phụ hiển thị «WeChat».
- Khi người dùng hủy ủy quyền, trực tiếp `return` hoặc trả về `null`. Cửa sổ bật lên giữ nguyên trang, nội dung đã điền và thông báo gốc, có thể thử lại. Chỉ khi trả về rõ ràng `NOT_REGISTERED` mới vào quy trình đăng ký theo cấu hình.
- ID loại của nền tảng phải khớp với `method` trong bản ghi tài khoản phía máy chủ, sử dụng số nguyên dương không trùng lặp và tránh các giá trị từ `1` đến `5`.

```js
const offProvider = setProvider(authorize, [
  ['Tài khoản công ty', 'CompanyLogin', 21],
  ['Đối tác', 'PartnerLogin', 22]
])
```

Mỗi dòng là `[Tên hiển thị, Lớp CSS, ID loại]`. Biểu tượng sử dụng hình nền SVG. Cùng một lớp CSS được áp dụng cho cả nút trong dòng của [DropBar](https://webc.site/zh/ui/DropBar) và bảng bật lên của [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/provider_li.js` cung cấp danh sách mẫu cho chín nền tảng và import các style đi kèm. Có thể chọn, sắp xếp và sửa đổi ID theo nghiệp vụ. Khi tùy chỉnh hoàn toàn, chỉ cần import `setProvider` và cung cấp style riêng.

## Phiên và đồng bộ hóa

- `onAuth(renderUser, showError?)` truy vấn tài khoản khi đăng ký lần đầu, sau đó truyền ID người dùng hiện tại và danh sách đến `renderUser(uid, rows)`. Khi không có tài khoản hiện tại, ID là `0`. Nếu truy vấn thất bại, chỉ gọi `showError(error)`. Cả hai hàm callback đều không cần giá trị trả về.
- `setBroadcast('app:auth')` kích hoạt đồng bộ hóa giữa các tab cùng nguồn. Kênh chỉ gửi thông báo làm mới, mỗi trang tự truy vấn tài khoản. Khi ứng dụng sửa đổi phiên ở nơi khác, gọi `await authRefresh()`. Hàm này chờ làm mới hiện tại hoàn tất, danh sách được giao qua `onAuth`.
- `init`, `onAuth` và mỗi `setXxx` đều trả về một hàm dọn dẹp độc lập. Khi rời trang, gọi `offWatch()` để hủy đăng ký. Khi chuyển ứng dụng, gọi `offAccounts()`, `offEmail()` và các hàm tương tự để giải phóng cấu hình.
- Khi cần phiên đăng nhập tách biệt, sử dụng xuất có tên `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. `methods(channel)` trả về mảng callback của kênh đó, `providerLi()` trả về `[hàm ủy quyền, danh sách nền tảng]`, `renderAvatar` render ảnh đại diện tài khoản, `phone_name` là tên bản nháp số điện thoại. Trả về phiên độc lập `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]`. Xuất mặc định của module dùng chung phiên cấp ứng dụng với `setEmail`, `setSms` và `setProvider`.

## Cửa sổ bật lên và nhúng

`authOpen(dom?)` đã được gắn với [Box](https://webc.site/zh/ui/Box), mặc định gắn vào nút gốc của trang. Đăng nhập hoặc chuyển đổi thành công sẽ trả về `[uid, name]`, khi đóng, hủy hoặc chưa khởi tạo thì trả về `false`. Sau khi đóng, khôi phục tiêu điểm. Nếu cần đóng hộp thoại thủ công khi unmount trang, có thể gọi `const [result, close] = authDialog(dom)` và dùng `await result` để nhận kết quả tương tự.

Khi nhúng, dùng xuất mặc định `Auth`. Gọi `const unmount = Auth(dom, onDone)` để gắn, khi thành công sẽ thực thi callback tùy chọn `onDone([uid, name])`. Khi rời trang, gọi `unmount()`.

## Tài khoản và mật khẩu demo

Bản demo không kết nối dịch vụ thật, không nên nhập mật khẩu thật. Nhấp「Đặt lại demo」để khôi phục tài khoản ban đầu.

- Mira · `mira@example.com` · Mật khẩu `demo` · Tài khoản hiện tại
- Kai · `kai@example.com` · Mật khẩu `demo` · Đã đăng nhập, nhấp để chuyển
- Alex · `demo@example.com` · Mật khẩu `demo` · Đã đăng xuất, nhấp để đăng nhập lại
- Trên trang đăng nhập email, nhập `new@example.com` và bất kỳ mật khẩu demo nào, sau khi gửi chọn「Đăng ký qua email」, email đã được điền sẵn, nickname và mật khẩu tự đặt. Đăng nhập qua điện thoại hãy chọn +86 và nhập `13800000000`, mật khẩu `demo`, cũng có thể chuyển sang đăng nhập qua SMS. Mã xác minh demo cho đăng ký, đặt lại mật khẩu và đăng nhập qua SMS đều là `123456`. Trong lúc gửi chỉ hiển thị hoạt ảnh Load, nút gửi bị vô hiệu trong thời gian gửi và 60 giây đếm ngược gửi lại. Sau khi gửi thành công, nút hiển thị「Mã xác minh đã gửi」và số giây còn lại, ô nhập liệu vẫn có thể tiếp tục điền.
- Đăng nhập bằng tài khoản bên thứ ba có Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab và Facebook. Nhấp mũi tên thả xuống để trải nghiệm thêm cách đăng nhập khác. Người dùng demo của WeChat là「Lâm Hạ」. Chuyển ngôn ngữ chỉ đổi tên hiển thị nền tảng. Tất cả ủy quyền đều mô phỏng cục bộ.

## Đồng bộ đa tab

Mở hai trang demo trong cùng một trình duyệt, lần lượt mở danh sách tài khoản. Trang thứ nhất chuyển sang Kai, tài khoản hiện tại ở trang thứ hai sẽ đồng bộ lên đầu. Thử đăng xuất hoặc xóa tài khoản. Biểu mẫu đăng nhập, đăng ký đang điền sẽ giữ nội dung đã nhập.

Demo dùng bộ nhớ cục bộ cùng nguồn để mô phỏng phía sau, danh sách tài khoản chỉ chia sẻ ID số, trạng thái đăng nhập và phương thức đăng nhập. Số điện thoại dùng riêng `webc:phone:auth-demo`, nhấp「Đặt lại demo」để xóa. Nickname và mật khẩu chỉ lưu trong bộ nhớ trang hiện tại, các trang khác sẽ hiển thị tài khoản tự tạo là「Người dùng demo」. Khi triển khai chính thức, dùng `setBroadcast` để cấu hình kênh phát sóng.

## Đăng nhập và quản lý tài khoản

- Tài khoản hiện tại luôn ở vị trí đầu. Nhấp vào hàng tài khoản hoặc mũi tên phải để vào tài khoản đó. Nhấp tài khoản đã đăng xuất để đăng nhập lại.
- Trên desktop, khi rê chuột hoặc dùng bàn phím tập trung vào hàng tài khoản, nút thao tác hiển thị tại vị trí avatar. Trên thiết bị cảm ứng, nút thao tác luôn hiển thị. Nhấp tam giác thả xuống bên phải tài khoản, chọn「Đăng xuất」để đăng xuất tài khoản đó. Nhấp thùng rác để xóa bản ghi hiển thị của tài khoản đã đăng xuất.
- 「Đăng xuất tất cả」ở phía dưới bên phải danh sách sẽ đăng xuất mọi tài khoản trên máy, giữ lại bản ghi. Sau khi đăng xuất tất cả, chỉ hiển thị「Thêm tài khoản」.
- Khi có nhiều tài khoản, danh sách chiếm tối đa 40% chiều cao khung nhìn, có thể cuộn bằng con lăn, chạm hoặc kéo thanh cuộn.
- Nhấp「Thêm tài khoản」bên trái để vào biểu mẫu đăng nhập, nhấp mũi tên quay lại góc trên trái để về danh sách tài khoản. Khi đăng ký hoặc đặt lại có hai cách, mũi tên quay lại của biểu mẫu sẽ về trang chọn trước, rồi quay lại phương thức đăng nhập gốc. Đăng nhập qua SMS chuyển sang đăng ký, khi quay lại sẽ giữ số điện thoại, xóa mã xác minh.
- Nút đăng nhập bên thứ ba xếp thành một hàng theo chiều rộng khả dụng. Khi không đủ chỗ, nhấp「Thêm phương thức đăng nhập」để mở bảng icon, dùng phím mũi tên chọn nền tảng, nhấn Enter để đăng nhập.
- Có thể chuyển đổi giữa đăng nhập bằng email và đăng nhập bằng số điện thoại. Khi chuyển đổi, thông tin email và số điện thoại được giữ lại, còn mật khẩu và mã xác minh sẽ được xóa. Sau khi đặt lại mật khẩu thành công, hệ thống sẽ quay trở lại trang đăng nhập mật khẩu của kênh tương ứng.
