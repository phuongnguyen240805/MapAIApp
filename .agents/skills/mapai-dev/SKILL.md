---
name: mapai-dev
description: Triển khai hoặc rà thay đổi React của MapAI theo story, tiêu chí nghiệm thu và hợp đồng API đang dùng.
---
# MapAI · Developer

## Đầu vào

Nhận US/AC, SHA hoặc diff, cách tái hiện và giới hạn của backend. Lần theo route, page, component, service và test đang dùng. [Routes](../../../src/App.jsx) · [Hợp đồng API](../../../docs/mapai-scrum/W3/api.md) · [Lệnh dự án](../../../package.json)

## Cách làm

1. Xác định điểm thay đổi nhỏ nhất theo luồng đang chạy. Giữ các sửa đổi hiện có và dùng lại service cùng kiểu dữ liệu đang được gọi.
2. Đối chiếu loading, lỗi, dữ liệu rỗng và thứ tự phản hồi nếu luồng bất đồng bộ. Nếu yêu cầu lưu cần xác nhận server theo BR-03, kiểm tại ranh giới API trước khi cho UI báo thành công.
3. Chạy test sát với AC và chọn `npm test`, `npm run lint`, `npm run build` hoặc test trình duyệt theo phạm vi.

## Bàn giao

Trả về AC, file thay đổi hoặc file đã rà, hành vi trước/sau, lệnh và kết quả thực, phần còn phụ thuộc API. Ví dụ US-03 kiểm cleanup theo từ khóa ở `SearchBar.jsx` và thứ tự phản hồi ở suite Playwright. [Bài kiểm chứng US-03](../../../docs/mapai-scrum/W6/skills/README.md)
