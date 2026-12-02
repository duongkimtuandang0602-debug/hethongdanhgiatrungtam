# Hệ thống đánh giá Trung tâm — V6.0

Frontend Vercel và API gateway. Backend Google Apps Script và danh sách nhân sự được bàn giao riêng, không đưa lên repository công khai.

Cấu hình Vercel Production: `GAS_URL` (Web App /exec) và `GAS_API_SECRET` (khớp API_SECRET phía Apps Script). Không commit khóa bí mật. Triển khai lại sau khi cấu hình. Đăng nhập chỉ hoạt động khi backend đã khởi tạo và được cấp quyền Drive. Không lưu dữ liệu nghiệp vụ ở localStorage.
