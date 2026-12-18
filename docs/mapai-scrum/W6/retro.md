# W6-06 · Team Retrospective

## Dữ liệu đầu vào ngày 26/12/2026

Đây là phần chuẩn bị từ đợt rà repo, build, test và HTTP. Cuộc họp nhóm và xác nhận người nhận việc đang chờ.

| Quan sát có minh chứng | Thử nghiệm cải tiến đề xuất | Vai trò mời nhận | Tiêu chí kiểm lại |
|---|---|---|---|
| Bản tham chiếu mở trang chủ, còn `/map` và `/login` trả 404. [HTTP](../W5/deploy.md) | Đưa kiểm tra direct URL và reload của SPA vào lần xác nhận bản bàn giao, ghi URL cùng SHA FE/BE. | DevOps và QA | Kiểm tra `/map` và `/login` trên bản tích hợp trước buổi demo. Lưu mã HTTP và kết quả đăng nhập quay lại đích. |
| TC-03-B từng timeout ở lượt chạy bộ test và đạt khi chạy riêng lúc 08:15. [Kết quả demo](final.md) | Tách smoke test ngắn khỏi build, lưu trace khi TC-03-B lỗi và chạy lặp lại trên cùng SHA để phân biệt rủi ro môi trường với lỗi frontend. | Dev và QA | Ghi kết quả từng lượt, số lần timeout, request gợi ý và tình trạng Vite. |
| Ba viewport prototype đã đạt, phần Figma mới kiểm bố cục. [Đối chiếu UX](../W2/check.md) | Dùng một frame của bản đồ để thống nhất kích thước, focus và trạng thái tìm kiếm trước khi mở rộng review. | UX và BA | Lưu node ID cùng kiểm tra layer, trạng thái và thiết bị tương ứng. |
| Có kịch bản UAT và cách đo nhưng thiếu lượt thử thật. [Kế hoạch giá trị](value.md) | Chạy phiên thử có ghi mẫu số cho luồng tìm → mở tuyến sau khi bản tích hợp sẵn sàng. | PO và QA | Có phiếu ẩn danh, số lượt hợp lệ và thời gian theo cả hai công cụ. |

## Khung họp và biên bản

1. Cả nhóm đọc bảng quan sát và chọn một việc nên giữ, một việc cần đổi trong sprint tới.
2. Chọn tối đa hai thử nghiệm có người sẵn sàng nhận. Chốt hạn kiểm lại, điều kiện đạt và nơi lưu minh chứng.
3. Ghi ngày, người tham gia và quyết định từ buổi họp vào biên bản. Mở action trong backlog để theo dõi lại ở sprint review.

| Ngày và người tham gia | Quyết định của nhóm | Người nhận việc | Hạn kiểm lại | Minh chứng và kết quả |
|---|---|---|---|---|
| Chờ cuộc họp | Chưa chốt | — | — | — |

## Kịch bản điều phối 40 phút

| Thời gian | Việc của người điều phối | Đầu ra cần ghi |
|---|---|---|
| 0–5 phút | Xác nhận sprint, bản FE đã dùng, phạm vi demo, người có mặt và mục tiêu họp. Cho nhóm mở bảng quan sát ở đầu trang. | Người tham gia, ngày họp, sprint hoặc giai đoạn, SHA và mục tiêu thống nhất. |
| 5–15 phút | Mỗi người chọn một tình huống có ảnh hưởng. Nhắc phân biệt sự kiện quan sát như `/map` trả 404 với giả thuyết nguyên nhân như cấu hình SPA. | Link bằng chứng, tác động lên QA/demo và câu hỏi cần kiểm thêm. |
| 15–25 phút | Thảo luận điều gì nên giữ, dừng hoặc thử. Đặt câu hỏi cụ thể dưới đây và chỉ ra phần nhóm có thể điều chỉnh trong vòng tiếp theo. | Danh sách đề xuất ngắn, tiêu chí ưu tiên, lý do giữ hoặc hoãn. |
| 25–35 phút | Chọn thử nghiệm, mời người nhận và người kiểm lại. Chốt mốc kiểm, đầu vào còn thiếu và dấu hiệu biết hành động có hiệu quả. | Action đã được nhận, link backlog, mốc kiểm và kết quả kỳ vọng. |
| 35–40 phút | Đọc lại biên bản, xác nhận điều chưa có dữ liệu, giao một người cập nhật checklist và lên lịch xem kết quả. | Quyết định đã đồng ý, người cập nhật, link biên bản và mốc tiếp theo. |

## Câu hỏi theo vấn đề của MapAI

- **Deploy.** Nhóm đã có URL/SHA để mở bằng tài khoản ngoài nhóm ở bước nào? Lần kiểm nào phải diễn ra trước khi dùng URL làm phương án demo chính? Điều gì sẽ khiến nhóm chuyển sang prototype?
- **QA.** Ca `TC-03-B` đạt khi chạy riêng sau timeout. Kiểm thử nào cần giữ ngắn trước PR? Ai sẽ lưu trace và cách so hai lượt cùng SHA để biết có lỗi mới hay môi trường chậm?
- **Figma.** Frame nào của `SCR-02` hoặc `SCR-04` nên chốt trước? Khi thiếu quyền layer, nhóm nhận handoff bằng node, ảnh hoặc bảng token nào để Dev và QA dùng cùng nguồn?
- **Giá trị.** Sau khi bản tích hợp truy cập được, nhóm có thể mời người thử P1 ở đâu, ai điều phối, và ghi kết quả theo công cụ nào? Phiếu nào đưa vào hồ sơ công khai sau khi ẩn danh?

## Thử nghiệm cải tiến để nhóm chọn

| Đề xuất | Điểm xuất phát đã thấy | Việc thực hiện trong vòng kế tiếp | Điều kiện đánh giá sau lần thử |
|---|---|---|---|
| R-A · Kiểm deploy trước demo | Trang chủ URL tham chiếu `200`, deep link map/login `404`. | Tạo bước check `/`, `/login`, `/map`, reload và đăng nhập quay về đích trên bản xác định SHA. Gắn mỗi lỗi với người xử lý hoặc blocker. | Có URL, SHA, HTTP và kết quả thao tác trên cùng bản trước khi duyệt demo. |
| R-B · Tách kiểm fixture khỏi kiểm tích hợp | Có test Node, prototype và Playwright fixture. TC-03-B đã có cả lượt đạt và timeout. | Chạy lại ca mục tiêu riêng trên cùng SHA và ghi kết quả từng lượt. Khi có bản tích hợp, thêm phiếu TC-03-A/B và TC-06-B theo ca. | Có log/trace dùng lại được, biết ca nào chạy trên fixture và ca nào kiểm với FE/BE thật. |
| R-C · Chốt một handoff mobile | Đã thấy nhóm màn Figma, chưa đo token/phương án mobile trên layer. | Mở frame chi tiết `SCR-04`, so với React ở `390×844` theo nhánh từ chối GPS, chốt sai khác cần sửa. | Có node ID, ảnh hoặc số đo theo quyền, AC và người review. |

Sau cuộc họp, tạo hoặc cập nhật thẻ theo mẫu `mã action | quan sát | thay đổi đã chốt | người nhận | người kiểm | hạn kiểm | tiêu chí | link kết quả`. Ở lần review kế tiếp, ghi `giữ`, `điều chỉnh` hoặc `dừng thử nghiệm` cùng lý do dựa trên dữ liệu mới. Các mã R-A/B/C ở trên là đề xuất làm việc, phần người nhận và hạn chỉ điền sau khi nhóm thống nhất.
