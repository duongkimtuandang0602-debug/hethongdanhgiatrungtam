# Hệ thống đánh giá Trung tâm — V6.0

Frontend Vercel và API gateway. Backend Google Apps Script và danh sách nhân sự được bàn giao riêng, không đưa lên repository công khai.

Cấu hình Vercel Production: `GAS_URL` (Web App /exec) và `GAS_API_SECRET` (khớp API_SECRET phía Apps Script). Không commit khóa bí mật. Triển khai lại sau khi cấu hình. Đăng nhập chỉ hoạt động khi backend đã khởi tạo và được cấp quyền Drive. Không lưu dữ liệu nghiệp vụ ở localStorage.

## V6.1 – Xét duyệt theo cấp
Chuyên viên gửi trưởng phòng phụ trách; trưởng phòng xét duyệt và chuyển Admin. Người quản lý tự chấm PL4/PL5 và gửi thẳng Admin. Chỉ Admin phê duyệt cuối. Cần thay mã Apps Script V6.1 trong deployment hiện có, giữ nguyên DB_FILE_ID, API_SECRET, PASSWORD_PEPPER và GAS_URL. Không chạy lại khởi tạo database. Gateway chặn ghi khi backend chưa cập nhật.

## V6.2 – Phân phòng và tự mở phụ lục
Admin chọn vai trò, phòng ban, nhân sự liên kết. Backend V6.1 hiện có xác định phòng theo hồ sơ nhân sự; không thay đổi DB hoặc ENV. Trưởng phòng mở PL4/PL5; chuyên viên mở PL6/PL7; Admin mở tổng quan. Chỉ triển khai giao diện, giữ nguyên quy trình xét duyệt V6.1.
