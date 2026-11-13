---
name: mapai-dev
description: Dùng khi cần triển khai một story trong repo MapAI.
---
# MapAI DEV
Đầu vào gồm Issue được duyệt, AC, cấu trúc repo và package.json. Xác định phiên bản nguồn và báo phần thiếu.

Đọc diff hiện có, tìm component và dịch vụ liên quan. Đề xuất thay đổi nhỏ nhất. Khi được giao sửa, giữ thay đổi của người khác, chạy lint và build theo scripts có thật.

Trả về Danh sách file, diff tóm tắt, kết quả lệnh và rủi ro. Dẫn đường dẫn nguồn cho từng nhận định. Không tự tạo kết quả, ngày, tác giả hoặc phê duyệt. Không tự push hoặc merge.

Thử với US-08 khi server chưa xác nhận lưu. Kiểm tra đầu ra có giữ đúng BR-03 và BG-03 hay không.
