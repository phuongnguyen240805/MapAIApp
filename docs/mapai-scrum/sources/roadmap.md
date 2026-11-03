# MapAI — Roadmap

Roadmap đi theo thứ tự các phần của môn học. Mỗi giai đoạn có đầu ra để nhóm xem xét trước khi chuyển tiếp. Thời gian cụ thể sẽ theo lịch giảng viên và tiến độ của nhóm.

## 1. Kế hoạch theo giai đoạn

| Giai đoạn | Mục tiêu | Công việc chính | Đầu ra để xem xét |
|---|---|---|---|
| 1. Research & Discovery | Xác định nhóm người dùng, vấn đề và phạm vi ban đầu. | Tổng hợp phần đối chiếu giải pháp, viết persona và hành trình dự kiến, xác định các giả định cần kiểm chứng. | Project Intake, Personas, User Journey, Backlog sơ bộ và kế hoạch phỏng vấn hoặc thử tác vụ. |
| 2. Design System & Prototype | Minh họa luồng sử dụng trên giao diện web ưu tiên điện thoại. | Thiết kế thành phần giao diện cho bản đồ, ô tìm kiếm, thẻ địa điểm, chi tiết và trợ lý AI. Nối luồng tìm → chọn → mở đường đi. | Design System cơ bản và prototype có thể bấm qua luồng chính cùng các trạng thái cần thử. |
| 3. Product Requirements | Làm rõ yêu cầu triển khai dựa trên prototype và phản hồi. | Viết PRD, chuyển các hạng mục thành User Stories, bổ sung tiêu chí chấp nhận và xếp thứ tự Product Backlog. | PRD, User Stories và backlog có tiêu chí chấp nhận. |
| 4. Vibe Code | Hiện thực hóa các hạng mục ưu tiên thành ứng dụng web thử được. | Tích hợp bản đồ, tìm kiếm, thông tin địa điểm và chỉ đường. Kết nối trợ lý AI, kiểm tra luồng chính và trường hợp dữ liệu thiếu. | Bản chạy thử và ghi nhận kết quả kiểm tra các hạng mục ưu tiên. |
| 5. Present full product | Trình bày sản phẩm và lý do nhóm chọn các chức năng chính. | Demo từ nhu cầu tìm địa điểm đến xem đường đi. Trình bày phản hồi người dùng và thay đổi sau thử nghiệm. | Bản demo, slide và danh sách các cải tiến còn mở. |

## 2. Thứ tự xây dựng đề xuất

1. Dựng và kiểm tra luồng **bản đồ → tìm kiếm → chi tiết → chỉ đường** qua F1–F4.
2. Đặt **trợ lý AI** cạnh tìm kiếm trong prototype để thử cách người dùng nhập nhu cầu và mở gợi ý (F5).
3. Dựa trên kết quả thử để ưu tiên trạng thái thiếu thông tin, không có kết quả và việc chọn điểm xuất phát trước khi hoàn thiện demo.

Các mã F1–F5 và tiêu chí chấp nhận tương ứng có trong [journey-features.md](journey-features.md).

## 3. Các việc cần xác nhận trước khi lập kế hoạch Sprint

| Việc cần xác nhận | Cách thực hiện | Quyết định sau kiểm tra |
|---|---|---|
| Du khách có gặp khó khi chọn điểm đến không? | Phỏng vấn và quan sát người dùng ưu tiên làm tác vụ tại [project-intake.md](project-intake.md). | Giữ hoặc điều chỉnh vấn đề ưu tiên và luồng prototype. |
| Dữ liệu bản đồ có đủ cho khu vực demo không? | Chạy thử với các tình huống ăn uống, tham quan và vui chơi trong phạm vi Đà Nẵng. | Chọn khu vực demo và cách hiển thị khi thiếu thông tin. |
| Gợi ý AI có mở được đúng vị trí không? | Thử câu hỏi rõ và câu hỏi thiếu khu vực. Đối chiếu gợi ý với kết quả hiển thị trên bản đồ. | Điều chỉnh cách hỏi lại hoặc cách hiển thị các gợi ý có thể xác định được vị trí. |

Cuối mỗi Sprint, nhóm có thể dùng Sprint Review để xem Increment và cập nhật Product Backlog theo phản hồi. Dùng Sprint Retrospective để thống nhất một cải tiến cho cách làm việc của nhóm trong Sprint tiếp theo.
