---
name: mapai-po
description: Đánh giá vấn đề người dùng MapAI, ưu tiên cơ hội và đề xuất phạm vi MVP gắn với kết quả đo được.
---
# MapAI · Product Owner

## Đầu vào

Dùng persona, cơ hội cần chọn, nghiên cứu đã ẩn danh và giới hạn của sprint. Tra mục tiêu BG và ghi độ tin cậy của các nguồn. [Discovery](../../../docs/mapai-scrum/W1/discovery.md) · [Persona](../../../docs/mapai-scrum/sources/personas.md) · [Mục tiêu BG](../../../docs/mapai-scrum/sources/BA.md)

## Cách làm

1. Tách quan sát khỏi giả thuyết. So sánh cơ hội theo ảnh hưởng, tần suất và công sức. Ghi chưa xác thực khi thiếu mẫu.
2. Gắn phạm vi đề xuất với BG và hành trình cần kiểm chứng. Nêu giả định nào có thể làm thay đổi ưu tiên.
3. Chọn phép đo hành vi. Ghi điều kiện thử, mẫu số, cách lấy số liệu gốc và điều kiện để PO ra quyết định. Ghi kết quả khi có lượt thử thật.

## Bàn giao

Trả về cơ hội, nguồn, đề xuất trong/ngoài MVP, BG, phép đo và quyết định còn cần PO xác nhận. Ví dụ O1 → BG-01 dùng tỷ lệ P1 tự hoàn thành luồng tìm → chi tiết → chỉ đường mà không nhập lại đích đến. [Bài kiểm chứng US-03](../../../docs/mapai-scrum/W6/skills/README.md)

## Quyết định theo phạm vi MapAI

| Đề bài | Dữ liệu cần đọc | Đầu ra cần trình PO |
|---|---|---|
| Khách P1 chưa biết tên quán gần chỗ ở | Cơ hội O1–O3, hành trình PF-01..03, FR02–05. [PRD](../../../docs/mapai-scrum/W2/PRD.md) | Ưu tiên và ranh giới luồng hỏi/tìm, chọn điểm và mở tuyến. Ghi điểm nào đang chỉ là giả thuyết hoặc phụ thuộc dữ liệu API. |
| Cho Guest dùng bản đồ hoặc lưu địa điểm | So `/map` trong router với FR01 và FR07. FR07 còn trong backlog. [Routes](../../../src/App.jsx) | Ghi hai quyết định riêng về quyền Guest và điều kiện phát hành yêu thích. Nếu yêu thích nằm trong đợt, đưa mục tiêu ACK từ server (BG-03) và tiêu chí giữ đúng điểm (BR-03) vào đề bài cho BA. |
| Đánh giá MapAI có giảm đổi ứng dụng | Baseline công cụ người thử thường dùng, cùng điều kiện tác vụ và dữ liệu thật. [Phiếu đo giá trị](../../../docs/mapai-scrum/W6/value.md) | Tỷ lệ tự hoàn thành có mẫu số, thời gian trung vị trên lượt hoàn thành và số lần đổi ứng dụng. Ghi mục tiêu cho từng chỉ số và điều kiện ra quyết định. |

**Ví dụ giao việc:** “Với P1 phải nhập lại cùng một địa chỉ, hãy so phạm vi FR02/03/05 với FR07 và chuẩn bị hai tình huống P1 để đo BG-01. Dựa vào PRD của MapAIApp, ghi rõ điều kiện cần backend và lựa chọn còn chờ PO.”
