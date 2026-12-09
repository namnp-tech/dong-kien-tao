# Hướng dẫn website bán sách

## Các file

| File | Dùng để |
|---|---|
| `index.html` | Trang bán sách (không cần sửa) |
| `books.js` | **Toàn bộ dữ liệu**: tên cửa hàng, tài khoản ngân hàng, tác giả, hỏi đáp, danh sách sách |
| `admin.html` | Trang quản lý: thêm/sửa sách bằng biểu mẫu, rồi xuất ra `books.js` mới |
| `qrcode.js` | Thư viện vẽ mã QR (giấy phép MIT, không cần sửa) |
| `images/` | (tự tạo) nơi để ảnh bìa, ảnh trang đọc thử, ảnh tác giả |

## Việc cần làm trước khi mở bán

1. Mở `admin.html` → tab **Cửa hàng & thanh toán**: điền tên cửa hàng, ngân hàng, **số tài khoản**, **tên chủ tài khoản**, Zalo, email, thông tin tác giả.
2. Tab **Sách**: xoá các sách mẫu, bấm **+ Thêm sách** để nhập sách thật (tên, giá, giá gốc, ảnh bìa, mục lục, trang đọc thử).
3. Tab **Xuất file** → **Tải về books.js** → thay file `books.js` cũ.
4. Thử mua 1 cuốn và quét mã QR bằng app ngân hàng để chắc thông tin tài khoản đúng (không cần chuyển thật).

Mẹo: ảnh tải lên trong admin được nhúng thẳng vào `books.js`. Nếu có nhiều sách, nên chép ảnh vào thư mục `images/` và ghi đường dẫn (vd `images/bia-luan-van.jpg`) để trang tải nhanh hơn. Ảnh bìa nên tỉ lệ 2:3 (vd 600 × 900 px).

## Đưa website lên mạng (miễn phí)

**Cách nhanh nhất: Netlify Drop**
1. Vào https://app.netlify.com/drop, đăng nhập.
2. Kéo cả thư mục `website-ban-sach` vào trang. Vài giây sau có link dạng `ten-gi-do.netlify.app`.
3. Muốn cập nhật sách: kéo thư mục mới vào mục **Deploys** của site đó.
4. Gắn tên miền riêng (vd `sach.tenban.vn`): Site settings → Domain management.

**Cách khác:** GitHub Pages hoặc Cloudflare Pages (tải thư mục lên một repository, bật Pages).

Lưu ý: nên đổi tên `admin.html` thành tên khó đoán (vd `quanly-7k2q.html`) hoặc không tải file này lên. Admin chỉ chỉnh dữ liệu trong trình duyệt của bạn, người khác không sửa được website, nhưng không cần thiết để công khai.

## Quy trình bán hàng

1. Khách chọn sách, điền tên + email (+ địa chỉ nếu là sách in) → nhận **mã đơn** (vd `TS7K2Q9P`) và **mã VietQR** đã có sẵn số tiền và nội dung.
2. Khách chuyển khoản, bấm "Tôi đã chuyển khoản", được mời nhắn Zalo kèm mã đơn.
3. Bạn thấy tiền về với nội dung = mã đơn → gửi link tải ebook (Google Drive) vào email khách, hoặc gửi sách in.

### Tự ghi đơn vào Google Sheet và báo email cho bạn (khuyên dùng)

1. Tạo một Google Sheet mới → **Tiện ích mở rộng → Apps Script**, dán đoạn sau:

```javascript
function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActive();
  var sh = ss.getSheetByName('Don hang') || ss.insertSheet('Don hang');
  if (sh.getLastRow() === 0) sh.appendRow(['Thời gian','Loại','Mã đơn','Tên','Email','SĐT','Địa chỉ','Sách','Tổng tiền','Đã gửi sách?']);
  var items = (d.items || []).map(function (i) { return i.title + ' x' + i.qty; }).join('; ');
  sh.appendRow([new Date(), d.type || 'order', d.code || '', d.name || '', d.email || '', d.phone || '', d.addr || '', items, d.total || '', '']);
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'Đơn mới ' + (d.code || d.email), 'Khách: ' + d.name + ' <' + d.email + '>\nSách: ' + items + '\nTổng: ' + d.total + '\nĐịa chỉ: ' + (d.addr || ''));
  return ContentService.createTextOutput('ok');
}
```

2. Bấm **Triển khai → Tùy chọn triển khai mới → Ứng dụng web**, "Ai có quyền truy cập": **Bất kỳ ai** → Triển khai, cho phép quyền.
3. Chép link `https://script.google.com/macros/s/.../exec`, dán vào ô **Link Google Apps Script ghi đơn** trong admin (hoặc `orderEndpoint` trong `books.js`).

Từ đó mỗi đơn hàng và mỗi email đăng ký quà tặng sẽ tự vào Google Sheet, và bạn nhận email báo đơn mới.

### Nâng cấp sau này: tự động xác nhận thanh toán và gửi sách
Có thể nối tài khoản ngân hàng với dịch vụ như SePay hoặc Casso (webhook báo tiền về) để tự gửi link tải ngay khi khách chuyển khoản, giống trang mẫu. Việc này cần tài khoản dịch vụ đó và một đoạn Apps Script nhận webhook; làm được khi bạn sẵn sàng.
