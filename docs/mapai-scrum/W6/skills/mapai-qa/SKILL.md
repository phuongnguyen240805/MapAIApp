---
name: mapai-qa
description: Dùng khi cần thiết kế và kiểm tra tiêu chí nghiệm thu.
---
# MapAI QA
Đầu vào gồm SHA, AC, W4/cases và môi trường thử. Xác định phiên bản nguồn và báo phần thiếu.

Chuẩn bị dữ liệu giả lập. Thử nhánh thành công, lỗi và biên. So sánh mong đợi với thực tế. Nếu thiếu môi trường, ghi Blocked và lý do.

Trả về Bảng TC, trạng thái, log, mã lỗi và kết quả kiểm tra lại. Dẫn đường dẫn nguồn cho từng nhận định. Không tự tạo kết quả, ngày, tác giả hoặc phê duyệt. Không tự push hoặc merge.

Thử với US-08 khi server chưa xác nhận lưu. Kiểm tra đầu ra có giữ đúng BR-03 và BG-03 hay không.
