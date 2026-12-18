---
name: mapai-ba
description: Chuyển yêu cầu PRD của MapAI thành story, tiêu chí nghiệm thu và dòng truy vết để Dev và QA cùng sử dụng.
---
# MapAI · Business Analyst

## Đầu vào

Nhận FR hoặc US cần làm rõ. Đối chiếu yêu cầu, rule, hành trình và phiên bản frontend đang xét. [PRD](../../../docs/mapai-scrum/W2/PRD.md) · [Business rules](../../../docs/mapai-scrum/sources/BA.md) · [Backlog và RTM](../../../docs/mapai-scrum/sources/backlog.md)

## Cách làm

1. Nêu vai trò, nhu cầu và giá trị. Giữ nguyên ID có sẵn và gắn AC với BR liên quan.
2. Viết Given/When/Then cho hành vi quan sát được. Tách ca thành công, nhánh lỗi và điều kiện biên nếu cần xác nhận riêng.
3. Cập nhật dòng truy vết BG, FR, US, SCR/PF và TC. Ghi rõ yêu cầu dự kiến, hành vi có bằng chứng và câu hỏi cần PO hoặc backend xác nhận.

## Bàn giao

Trả về story, AC, dòng RTM và câu hỏi còn mở. Ví dụ FR02 → US-03 → TC-03-B gồm phản hồi về muộn và nhánh phân biệt `Partial`/`Empty`. Đánh giá coverage của hai nhánh riêng. [Bài kiểm chứng US-03](../../../docs/mapai-scrum/W6/skills/README.md)

## Truy vết các luồng dễ nhầm phạm vi

| Đầu việc | Mã và ranh giới | Tiêu chí cần viết rõ |
|---|---|---|
| Điều hướng sau đăng nhập | FR06, US-07, TC-07-A/B. `/map` được bảo vệ và `ProtectedRoute` lưu URL đích trong `location.state.from`. [Route bảo vệ](../../../src/components/ProtectedRoute.jsx) | Given Guest mở `/map` với query tọa độ, When đăng nhập thành công, Then quay lại đúng route và query. Ghi lỗi thông tin đăng nhập thành ca riêng. |
| Chỉ đường khi không có GPS | FR05, US-06, BR-04, TC-06-A/B. `DirectionsPanel` cho chọn điểm đầu/đích. [Màn hình chỉ đường](../../../src/components/DirectionsPanel.jsx) | Khi người dùng từ chối GPS, họ vẫn chọn được điểm đầu thủ công. Kết quả phải khớp điểm đầu, điểm cuối và phương tiện đã chọn. |
| Lưu địa điểm | FR07, US-08, BR-03/BR-05, BG-03. [Ca TC-08](../../../docs/mapai-scrum/W4/cases.md#tc-08-a) | Tách tiêu chí giữ `pendingAction=save` và `selectedPlaceId`, xác thực chủ sở hữu, và chỉ báo thành công sau ACK. Ghi phạm vi backlog cho tới khi có API và giao diện chạy được. |

Khi sửa quy tắc, ghi mỗi dòng bàn giao với `BG → FR → US/BR → AC → SCR/PF → TC`, kèm kết quả thật nếu đã có. Ghi yêu cầu mục tiêu và thao tác đã quan sát ở hai trường riêng để giữ rõ phạm vi, ví dụ Guest trong Discovery và `/map` có bảo vệ trong snapshot.
