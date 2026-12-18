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

## Chọn ca và môi trường MapAI

| Câu hỏi | Ca có sẵn | Điều kiện cần cho phần còn lại |
|---|---|---|
| Từ khóa tiếng Việt và dữ liệu định tuyến có đến đúng API client? | `npm test` kiểm `/map/search` với `cà phê & bánh`, payload tuyến và lỗi 503 ở tuyến/AI. [Test API](../../../tests/map-api.test.js) | FE/BE SHA và dữ liệu tích hợp để xác nhận end-to-end qua mạng. |
| Đổi từ khóa hoặc đăng nhập có mất ngữ cảnh? | `npm run test:browser -- tests/browser/map.spec.js --workers=1` giữ response cũ của TC-03-B, kiểm xóa kết quả, và kiểm TC-07 trở về URL có query sau đăng nhập fixture. [Test bản đồ](../../../tests/browser/map.spec.js) | Kiểm thêm `Partial`/`Empty`, `canonicalId` và những nhánh tài khoản còn lại trên môi trường phù hợp. |
| Demo ở ba viewport có đi được tìm → tuyến → quay lại? | `npm run test:browser -- tests/browser/prototype.spec.js --workers=1` chạy `cà phê` → `Góc Xanh` và `xyz` trên prototype. [Test prototype](../../../tests/browser/prototype.spec.js) | Khi nghiệm thu React, kiểm cả bàn phím, GPS bị từ chối và tuyến trên URL bàn giao. |
| Lưu có đúng người và đúng địa điểm? | TC-08-A/B trong kế hoạch. [Ca nghiệm thu](../../../docs/mapai-scrum/W4/cases.md#tc-08-a) | Backend có lưu, hai tài khoản fixture và thao tác qua Guest, ACK, tải lại, bỏ lưu. Ghi blocker khi FR07 còn ngoài snapshot. |

Nếu test không ổn định, giữ kết quả từng lượt và trace. Với timeout ở gợi ý, ghi truy vấn đã gửi, trạng thái response, điều hướng giữa chừng và kết quả kỳ vọng. Với timeout ở khởi động Vite, ghi `Blocked` trước khi thực thi ca. [Ví dụ báo cáo tuần 6](../../../docs/mapai-scrum/W6/final.md)
