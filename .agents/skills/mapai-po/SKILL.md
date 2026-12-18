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

## Ví dụ lập quyết định phạm vi demo

**Câu hỏi cần chốt:** P1 đang ở gần chỗ ở, muốn tìm quán cà phê và xem tuyến đi bộ, nhưng không muốn cấp quyền vị trí. Nhóm nên chọn phạm vi nào để kiểm chứng giá trị trong buổi demo tuần 6?

1. Nối nhu cầu với `O1` và `BG-01`. Tách giả thuyết “P1 phải chép địa chỉ qua công cụ khác” khỏi phép đo dự kiến “P1 mở đúng tuyến mà không nhập lại tên hoặc địa chỉ điểm đã chọn”. Persona là đầu vào để chọn tác vụ và điều kiện thử. [Persona P1](../../../docs/mapai-scrum/sources/personas.md) · [Discovery](../../../docs/mapai-scrum/W1/discovery.md)
2. Đề xuất bản demo thấp nhất có thể trả lời câu hỏi. Luồng gồm FR02 tìm, FR03 chi tiết và FR05 chọn điểm đầu thủ công, với FR06 đăng nhập là điều kiện của snapshot. Ghi `US-06` nhánh `BR-04` là điều kiện kiểm trước khi demo với người dùng từ chối GPS. [Phạm vi PRD](../../../docs/mapai-scrum/W2/PRD.md) · [Ca chỉ đường](../../../docs/mapai-scrum/W4/cases.md#tc-06-a)
3. Đặt FR07 lưu và Trip Planner vào hai quyết định phạm vi riêng. Nếu PO đưa FR07 vào bản nộp, ước lượng cả API, persistence, đăng nhập tiếp tục đúng thao tác và ca hai tài khoản. Chỉ đổi trạng thái backlog sau quyết định được ghi nhận. [Backlog và ưu tiên](../../../docs/mapai-scrum/sources/backlog.md)
4. So lựa chọn chạy bản tích hợp với chạy walkthrough prototype. Bản tích hợp đủ điều kiện thì đo BG-01 theo hai công cụ với người thử. Prototype dùng để kiểm wording, trình tự và phiếu ghi trước khi thu dữ liệu tích hợp. [Bản demo và giới hạn](../../../docs/mapai-scrum/W6/final.md) · [Giao thức so sánh](../../../docs/mapai-scrum/W6/value.md)

### Bản ghi quyết định để bàn giao

| Trường | Ví dụ điền cho bản demo MapAI |
|---|---|
| Người dùng và tình huống | P1 dùng điện thoại, chưa biết tên quán, có điểm xuất phát từ đề bài, có thể từ chối GPS. |
| Kết quả người dùng | Tự chọn được nơi đáp ứng đề bài và mở tuyến đi bộ từ đúng điểm đầu. |
| Phạm vi đề xuất và lý do | FR02/03/05, với đăng nhập theo snapshot. Phạm vi đủ để thử hành trình BG-01. |
| Điều kiện cần xác nhận | URL/SHA FE/BE, dữ liệu tìm kiếm, tài khoản thử, cách xử lý từ chối GPS và lựa chọn phạm vi Guest/FR07. |
| Bằng chứng có thể thay đổi quyết định | Tỷ lệ tự hoàn thành theo công cụ, bước dừng của người thử, và lỗi mở `/map` hoặc tạo tuyến trên chính bản nộp. |
| Quyết định và người chốt | Ghi đề xuất cho đến khi có người chốt, thời điểm và lý do thực tế. |
