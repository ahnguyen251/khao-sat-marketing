/**
 * Google Apps Script nhận dữ liệu từ trang "Khảo sát nhu cầu marketing"
 * và lưu vào Google Sheets.
 *
 * Cách cài đặt:
 * 1. Mở Google Sheets mới -> Extensions (Tiện ích mở rộng) -> Apps Script
 * 2. Xóa code mặc định, dán toàn bộ file này vào và bấm Save (Lưu)
 * 3. Bấm Deploy (Triển khai) -> New deployment (Triển khai mới)
 *    - Type: Web app
 *    - Execute as: Me (Tôi)
 *    - Who has access: Anyone (Bất kỳ ai)
 * 4. Cấp quyền (Authorize) -> Copy Web app URL (dạng https://script.google.com/macros/s/.../exec)
 * 5. Dán URL đó vào biến WEBHOOK_URL trong file index.html
 */

var SHEET_NAME = 'KetQuaKhaoSat';

var HEADERS = [
  'Thời gian gửi',
  'Doanh nghiệp / Thương hiệu',
  'Sản phẩm / Dịch vụ chính',
  'Người liên hệ & SĐT',
  'Website / Fanpage',
  'Khách hàng chính',
  'Mục tiêu 12 tháng',
  'Hiện trạng đã có',
  'Các mảng đã chọn',
  'Hạng mục CẦN LÀM',
  'Hạng mục ĐÃ CÓ',
  'Hạng mục KHÔNG CẦN',
  'Giá trị cốt lõi',
  '3 từ mô tả thương hiệu',
  'Kênh tiếp cận khách hàng',
  'Mục đích thương hiệu',
  'Câu chuyện tên thương hiệu',
  'Góc nhìn khách hàng',
  'Yếu tố mong muốn trong logo',
  'Thương hiệu tạo cảm hứng',
  'Thương hiệu thấy không ổn',
  'Ngân sách thiết lập ban đầu',
  'Ngân sách mỗi tháng',
  'Thời điểm bắt đầu',
  'Hình thức hợp tác',
  'Mốc thời gian bắt buộc',
  'Ghi chú thêm',
  'Bản tóm tắt đầy đủ',
  'Dữ liệu gốc (JSON)'
];

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#DCEEE9');
    headerRange.setWrap(true);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doGet() {
  return jsonResponse({
    ok: true,
    message: 'Marketing Survey webhook is active.'
  });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var raw = '';
    if (e && e.postData && e.postData.contents) {
      raw = e.postData.contents;
    } else if (e && e.parameter && e.parameter.payload) {
      raw = e.parameter.payload;
    }

    if (!raw) {
      return jsonResponse({ ok: false, error: 'Empty payload' });
    }

    var data = JSON.parse(raw);
    var sheet = getOrCreateSheet();
    var now = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd HH:mm:ss');

    var row = [
      now,
      data.businessName || '',
      data.product || '',
      data.contact || '',
      data.web || '',
      data.customerType || '',
      data.goals || '',
      data.have || '',
      data.selectedGroups || '',
      data.itemsNeed || '',
      data.itemsHave || '',
      data.itemsNoNeed || '',
      data.brandValues || '',
      data.brandTraits || '',
      data.brandChannels || '',
      data.brandPurpose || '',
      data.brandStory || '',
      data.brandView || '',
      data.brandLogo || '',
      data.brandLike || '',
      data.brandDislike || '',
      data.budgetSetup || '',
      data.budgetMonthly || '',
      data.budgetStart || '',
      data.budgetForm || '',
      data.budgetDeadline || '',
      data.budgetNote || '',
      data.summary || '',
      JSON.stringify(data.rawState || data)
    ];

    sheet.appendRow(row);
    var lastRow = sheet.getLastRow();
    sheet.getRange(lastRow, 1, 1, HEADERS.length).setWrap(true).setVerticalAlignment('top');

    return jsonResponse({
      ok: true,
      row: lastRow,
      timestamp: now
    });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: err && err.message ? err.message : String(err)
    });
  } finally {
    try {
      lock.releaseLock();
    } catch (ignore) {}
  }
}
