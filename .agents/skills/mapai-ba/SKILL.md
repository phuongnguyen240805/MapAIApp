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

## Ví dụ đặc tả nhánh từ chối GPS

**Truy vết.** `BG-01 → FR05 → US-06 → BR-04 → SCR-04/DS-12/PF-03 → TC-06-A/B`. Trước khi viết AC, đọc mục tiêu của PF-03, code bình thường của `DirectionsPanel` và dữ liệu đi khỏi `fetchRoute`. Prototype cục bộ, React và hợp đồng API có mức kiểm chứng khác nhau. [Design System](../../../docs/mapai-scrum/sources/design.md) · [Bảng chỉ đường](../../../src/components/DirectionsPanel.jsx) · [API](../../../docs/mapai-scrum/W3/api.md)

| Nhánh | Given | When | Then và dấu hiệu kiểm tra |
|---|---|---|---|
| TC-06-A · Đường hợp lệ | Đã chọn điểm đầu và đích hợp lệ, có quyền truy cập bản đồ. | Người dùng chọn đi bộ và yêu cầu tuyến. | Request mang đúng hai cặp tọa độ và `mode=foot`. Khi API trả hình học hợp lệ, thấy tuyến tới đúng đích cùng khoảng cách và thời gian. |
| TC-06-B · GPS bị từ chối | Có đích đã chọn, trình duyệt chưa cấp GPS và phiên thử không có vị trí cũ. | Người dùng từ chối định vị và mở bước chọn điểm đầu. | Có cách chọn điểm đầu thủ công, giữ đích, không gắn nhãn “Vị trí của tôi” cho một điểm mặc định. |
| Mở rộng TC-06-B · Có text chưa chọn điểm | Đã nhập chuỗi ở ô điểm đầu, chưa chọn vị trí có tọa độ. | Người dùng tiếp tục thao tác trong panel. | Không sử dụng text thuần làm tọa độ. QA ghi khả năng tìm và chọn gợi ý hợp lệ rồi tiếp tục tuyến. |
| Nhánh lỗi API liên quan TC-09-B | Cả hai điểm hợp lệ, API định tuyến lỗi có kiểm soát. | Yêu cầu tuyến được gửi. | Có thông báo lỗi quan sát được. Ghi dữ liệu đầu vào còn giữ hay mất và đường khôi phục có sẵn. |

### Cách bàn giao phần chưa thống nhất

- Snapshot có thể tự tính lại tuyến khi điểm đã chọn hoặc phương tiện đổi. TC gốc mô tả thao tác bấm “Xem đường đi”. Ghi điểm kích hoạt thực tế trước khi quyết định có thay đổi UX hay cập nhật mô tả. Giữ kỳ vọng về đúng điểm và phương tiện. [TC-06 và TC-09](../../../docs/mapai-scrum/W4/cases.md#tc-06-a)
- `TC-06-B` cần bằng chứng React hoặc bản tích hợp. Bộ test Node có bằng chứng về payload, còn prototype PF-03 có tuyến mẫu. Trong RTM, link hai minh chứng này vào đúng nhánh đã kiểm rồi ghi phần GPS, hành vi UI và dữ liệu tích hợp còn mở. [Kết quả hiện có](../../../docs/mapai-scrum/W6/final.md) · [RTM](../../../docs/mapai-scrum/sources/backlog.md)
- Khi ghi sai khác, cung cấp mã AC/TC, bước tái hiện, SHA/môi trường, kỳ vọng, thực tế, ý kiến PO cần chốt và người nhận triển khai sau khi nhóm phân công.
