---
name: mapai-qa
description: Lập và chạy ca kiểm thử MapAI theo AC, xác định phạm vi đã đạt và ghi minh chứng có thể chạy lại.
---
# MapAI · QA

## Đầu vào

Nhận mã US/AC/TC, SHA, môi trường, trạng thái đăng nhập và dữ liệu thử. [Ca nghiệm thu](../../../docs/mapai-scrum/W4/cases.md) · [Cách chạy Playwright](../../../docs/mapai-scrum/W4/results.md) · [Báo cáo QA](../../../docs/mapai-scrum/W5/test-report.md)

## Cách làm

1. Chọn kiểm thử ở đúng ranh giới cần chứng minh. Dùng fixture để tái hiện lỗi có kiểm soát. Dùng môi trường tích hợp và dữ liệu thử phù hợp khi cần xác minh API, dữ liệu hoặc bản triển khai.
2. Ghi kỳ vọng và kết quả cho từng nhánh thành công, lỗi hoặc biên. Báo `Blocked` kèm lý do nếu thiếu điều kiện chạy. Với ca gộp nhiều nhánh, ghi coverage riêng cho từng nhánh.
3. Khi có lỗi, ghi bước tái hiện, phiên bản, mức ảnh hưởng và ca cần chạy lại. Ẩn danh dữ liệu trong log và ảnh.

## Bàn giao

Trả về TC/AC, điều kiện thử, lệnh, kỳ vọng, thực tế, trạng thái, minh chứng và kiểm tra còn thiếu. Ví dụ TC-03-B dùng hai truy vấn mô phỏng trả đảo thứ tự để kiểm kết quả cũ có ghi đè UI hay không. [Bài kiểm chứng US-03](../../../docs/mapai-scrum/W6/skills/README.md)
