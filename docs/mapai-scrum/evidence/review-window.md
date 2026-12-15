# Đối chiếu tiến độ 20/10–15/12/2026

Khoảng theo dõi gồm 57 ngày theo giờ Việt Nam, đi qua tháng 10, 11 và 12. Sáu tuần W1–W6 là nhóm tiêu chí VKU. Bảng này ghi nhận commit theo ngày committer GMT+7 và đếm mỗi SHA một lần trên các nhánh công khai đã clone. Ngày tác giả và tác giả Git gốc được giữ trong lịch sử nguồn.

| Khoảng | MapAI_FE | MapAi_test | Bằng chứng tiêu biểu trong MapAi_test |
|---|---:|---:|---|
| 20–26/10 | 0 | 0 | Chưa có SHA trong các ref đã kiểm tra |
| 27/10–02/11 | 0 | 0 | Chưa có SHA trong các ref đã kiểm tra |
| 03–09/11 | 0 | 6 | [59a27ac](https://github.com/PhamCongPhu123/MapAi_test/commit/59a27ac) và [183ca22](https://github.com/PhamCongPhu123/MapAi_test/commit/183ca22) nhập backend/frontend. [0ef31cf](https://github.com/PhamCongPhu123/MapAi_test/commit/0ef31cf) sửa bản đồ và định vị |
| 10–16/11 | 0 | 13 | [b75372d](https://github.com/PhamCongPhu123/MapAi_test/commit/b75372d) có luồng duyệt địa điểm. [88f4b63](https://github.com/PhamCongPhu123/MapAi_test/commit/88f4b63) tích hợp online/offline. [c6bba8c](https://github.com/PhamCongPhu123/MapAi_test/commit/c6bba8c) tích hợp tìm kiếm đa nguồn |
| 17–23/11 | 0 | 0 | Chưa có SHA trong các ref đã kiểm tra |
| 24–30/11 | 0 | 0 | Chưa có SHA trong các ref đã kiểm tra |
| 01–07/12 | 0 | 7 | [742f1ab](https://github.com/PhamCongPhu123/MapAi_test/commit/742f1ab) thêm Trip Planner. [bf4c9d8](https://github.com/PhamCongPhu123/MapAi_test/commit/bf4c9d8) tích hợp các tính năng du lịch vào work-unified |
| 08–14/12 | 0 | 15 | [b68496d](https://github.com/PhamCongPhu123/MapAi_test/commit/b68496d) sửa Docker build. [05b3e0a](https://github.com/PhamCongPhu123/MapAi_test/commit/05b3e0a) mở rộng tìm kiếm hội thoại. [e5b4f3f](https://github.com/PhamCongPhu123/MapAi_test/commit/e5b4f3f) thêm so sánh AI và sửa lịch trình |
| 15/12 | 0 | 0 | Chưa có SHA trong các ref đã kiểm tra |
| **Tổng** | **0** | **41** | **39 commit thường, 2 merge** |

Tên theo Git của 41 commit MapAi_test là `Cong phu` (3), `le quoc dat` (24) và `Đạt Lê` (14). Đây là ba chuỗi tác giả, chưa xác nhận tương ứng với ba tài khoản, người trong nhóm hay collaborator mới của MapAIApp. Các mốc ở trên thuộc repo tham chiếu. Xem [nguồn và đối chiếu tree](source-baseline.md).

[Lịch ngày Git được đặt lại trên MapAIApp](main-commit-schedule.md) ghi các mốc được gán cho main. Bảng phía trên đối chiếu commit theo các repo nguồn.

## Phân công và nối bằng chứng

Nhóm dùng bốn suất A (PO/BA), B (FE/UX), C (API/DevOps) và D (QA/Scrum Master). Mỗi vai trò nhận chín mục trong [bảng 36 tiêu chí](../interleaved-execution.md), ước lượng lại khi planning. Người làm ghi PR và reviewer ở đúng dòng tiêu chí. Khi nhóm xác nhận minh chứng ngoài Git cho khoảng trống, ghi nguồn và ngày gốc vào dòng tương ứng.

| Chặng để trình bày | Mục tiêu và ví dụ đầu ra | Bàn giao theo vai trò |
|---|---|---|
| 20–31/10 · Discovery | W1, W2-01/02 và giả thuyết về P1. [Discovery](../W1/discovery.md) là tài liệu hồi cứu, ngày nghiên cứu chưa xác nhận | A ưu tiên cơ hội, B kiểm tra hành trình, C rà soát phụ thuộc, D giao thức validation |
| 01–30/11 · Define, build | W2–W4. Đối chiếu PRD, kiến trúc và các nguồn code tháng 11 | A duyệt phạm vi, B prototype và bản đồ, C kiểm hợp đồng máy chủ, D test dữ liệu và ngoại lệ |
| 01–15/12 · Verify, showcase | W5–W6. Dùng commit thật tháng 12 để giải thích thay đổi, ghi riêng kết quả chạy và minh chứng người dùng khi có | A đo outcome, B soạn demo, C ghi bản phát hành, D tổng hợp test và retro |
