# Hướng dẫn Public Web & Lưu dữ liệu về Google Sheets

Thư mục này gồm:
- `index.html` — Trang khảo sát đã thêm nút **Gửi khảo sát** trực tiếp (vẫn giữ nút **Sao chép câu trả lời** dự phòng).
- `google-apps-script.gs` — Đoạn script nhận dữ liệu và ghi vào Google Sheets.

---

## Bước 1: Tạo Google Sheet nhận dữ liệu (khoảng 3 phút)

1. Mở [Google Sheets](https://sheets.new) để tạo một bảng tính mới (ví dụ đặt tên: `Kết quả khảo sát Marketing`).
2. Trên thanh menu chọn **Extensions (Tiện ích mở rộng)** → **Apps Script**.
3. Xóa hết code mặc định trong khung soạn thảo, copy toàn bộ nội dung file `google-apps-script.gs` dán vào và bấm **Save (Lưu)** (`Ctrl + S`).
4. Bấm nút **Deploy (Triển khai)** ở góc trên bên phải → **New deployment (Triển khai mới)**.
5. Ở mục **Select type (Chọn loại)** (biểu tượng bánh răng) → chọn **Web app (Ứng dụng web)**:
   - **Description (Mô tả):** `Webhook Khao sat Marketing`
   - **Execute as (Thực thi dưới tên):** **Me (Tôi)**
   - **Who has access (Ai có quyền truy cập):** **Anyone (Bất kỳ ai)** *(bắt buộc chọn mục này để khách mở link web gửi được mà không cần đăng nhập Google)*.
6. Bấm **Deploy** → **Authorize access (Ủy quyền truy cập)** → chọn tài khoản Google của bạn → nếu hiện cảnh báo *"Google hasn't verified this app"*, bấm **Advanced (Nâng cao)** → **Go to ... (unsafe)** → **Allow (Cho phép)**.
7. Copy đường dẫn **Web app URL** (có dạng `https://script.google.com/macros/s/.../exec`).

> **Mẹo kiểm tra nhanh:** Dán URL vừa copy vào trình duyệt. Nếu thấy dòng `{"ok":true,"message":"Marketing Survey webhook is active."}` là backend đã chạy thành công.

---

## Bước 2: Gắn link Apps Script vào file `index.html`

1. Mở file `index.html`, tìm dòng gần đầu thẻ `<script>`:
   ```js
   var WEBHOOK_URL = 'PASTE_GOOGLE_APPS_SCRIPT_URL_HERE';
   ```
2. Thay `'PASTE_GOOGLE_APPS_SCRIPT_URL_HERE'` bằng URL vừa copy ở Bước 1, ví dụ:
   ```js
   var WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycb.../exec';
   ```
3. Lưu lại file `index.html` (hoặc gửi URL đó cho trợ lý AI cập nhật giúp bạn).

*(Lưu ý: Khi upload lên web, bạn chỉ cần upload file `index.html` — không cần upload file `.gs` và `.md` cũng được, hoặc giữ nguyên cả thư mục cũng không sao.)*

---

## Bước 3: Public thành link web miễn phí lâu dài

Chọn **1 trong 2 cách** dưới đây:

### Cách A: Cloudflare Pages (Khuyên dùng — kéo thả 1 phút, không cần Git)
1. Đăng ký / đăng nhập miễn phí tại [dash.cloudflare.com](https://dash.cloudflare.com).
2. Vào menu **Compute (Workers) → Workers & Pages** (hoặc **Workers & Pages**) → **Create** → chọn tab **Pages** → **Upload assets** (Direct Upload).
3. Đặt tên dự án (ví dụ `khao-sat-marketing` → link sẽ là `https://khao-sat-marketing.pages.dev`).
4. Kéo thả thư mục chứa file `index.html` vào khung upload → bấm **Deploy site**.

### Cách B: GitHub Pages
1. Tạo 1 repository công khai (Public) trên [github.com](https://github.com) (ví dụ `khao-sat-marketing`).
2. Bấm **Add file → Upload files**, tải lên file `index.html` rồi bấm **Commit changes**.
3. Vào **Settings → Pages**: ở mục **Branch** chọn `main` (`/ (root)`) → **Save**.
4. Đợi ~1 phút, GitHub sẽ cấp link dạng `https://<tên-tài-khoản>.github.io/khao-sat-marketing/`.

---

## Bước 4: Kiểm tra hoàn tất

1. Mở link web công khai vừa deploy.
2. Điền thử 1–2 mục rồi tới bước cuối bấm **Gửi khảo sát**.
3. Quay lại Google Sheet ban đầu, kiểm tra tab **`KetQuaKhaoSat`** — dữ liệu sẽ tự động tạo cột tiêu đề và ghi thêm 1 dòng mới.
