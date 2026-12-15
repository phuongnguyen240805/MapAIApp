# Nguồn và giới hạn của baseline
**Rà soát thực tế ngày 25/12/2026 (ICT).** Không phải lịch sử làm việc từ 20/10.
- Nguồn code được yêu cầu: [MapAI_FE, feature/map-api, f082019](https://github.com/MapAI-Your-AI-Map/MapAI_FE/tree/f082019eda36c9ba7a32800d5407e2b627060c8c), ngày 21/04/2026.
- Bản clone đầy đủ MapAI_FE thấy 28 SHA trên hai nhánh, từ 19/03 đến 21/04/2026. Git ghi 27 commit là `PhamCongPhu123` và một commit là `HungHQ`. Cây `src` của lần import MapAIApp tại [2e65300](https://github.com/phuongnguyen240805/MapAIApp/commit/2e65300) có cùng tree ID `48f3cddd1e4df773260cb5a189f8133de0c90cbd` với nguồn. Nhánh phục vụ đối chiếu nối ancestry nguồn qua merge provenance, giữ nguyên 19 commit có sẵn của MapAIApp và giữ nguyên nội dung cây tại thời điểm nối. Các bản lịch sử lưu trước khi đặt lại ngày dùng để đối chiếu với nguồn.
- Discovery cung cấp tham chiếu [MapAi_test/work-unified](https://github.com/PhamCongPhu123/MapAi_test/tree/work-unified) tại [88f4b63 ngày 14/11/2026](https://github.com/PhamCongPhu123/MapAi_test/commit/88f4b63). Bản clone cho thấy 41 SHA trong kỳ trên các nhánh của repo tham chiếu. Xem [bảng từng tuần](review-window.md). Trip Planner, offline, Capacitor và saved route của nguồn này chưa nằm trong cây FE của MapAIApp.
- [MapAIApp/main tại ab9dc8e](https://github.com/phuongnguyen240805/MapAIApp/commit/ab9dc8e) có 19 commit theo Git, cùng tên tác giả Nguyễn Xuân Phương. Số collaborator do GitHub quản lý độc lập với tác giả commit. Nhánh tài liệu Figma/ADR trong ảnh chưa quan sát được trong ref công khai của ba repo được đối chiếu.
- Nguồn README tham khảo cấu trúc: [Ví Khéo](https://github.com/Code-by-zynn205/vi-kheo-project); không lấy số liệu, nhóm, chức năng hoặc thành tích của dự án đó.
- [Figma MapAI](https://www.figma.com/design/A1yooIiCWTR1llum18UrvB/MapAI-%E2%80%93-Giao-di%E1%BB%87n-React-Web?node-id=18-1688) mở được canvas qua trình duyệt. [Handoff](../W2/check.md) ghi bốn cụm màn hình quan sát được và các bước kiểm tiếp.
- Các source documents từ bộ Discovery/kit là tài liệu đề xuất hoặc nguồn tham chiếu, không tự chứng minh nhóm đã phỏng vấn, nghiệm thu hay deploy.

## Sắp xếp lịch sử MapAIApp

Nhánh `main` trước lần này trỏ tới `de937c5`. Hai chuỗi độc lập của MapAIApp và MapAI_FE được hiển thị xen kẽ bằng ngày committer trong các bản sao commit nguồn. Ngày tác giả ở nguồn được giữ để đối chiếu tiến độ. Dãy commit sau lần nối hai lịch sử giữ thứ tự phụ thuộc.

Theo chỉ định của chủ repo, bản sao của commit [d0fef2f](https://github.com/MapAI-Your-AI-Map/MapAI_FE/commit/d0fef2f836bc82a76541355bef4dae99b99aaed8) mang tác giả Đặng Ý (`DangY-0109`). Repo MapAI_FE vẫn lưu bản gốc mang tên Git `HungHQ` và tài khoản `MeoSuytGay`. Mỗi commit trên main tương ứng một commit trước lần sắp xếp. Các cây mã nguồn ứng dụng đều giữ nguyên.

Trong lần đặt lại toàn bộ ngày trên main, SHA trước thao tác là `14fc556`. Ngày tác giả và ngày committer mới nằm trong khoảng 20/10–15/12/2026. [Lịch 58 commit](main-commit-schedule.md) ghi ngày đã đặt và SHA để đối chiếu với lịch sử trước lần sửa.

Chủ repo yêu cầu phân bổ lại tác giả Git sau mốc `c4ea485`. [Bảng 58 commit](main-commit-schedule.md) ghi tác giả trước và sau thao tác. [Nhánh lưu trước khi phân bổ](https://github.com/phuongnguyen240805/MapAIApp/tree/archive/main-before-author-allocation-c4ea485) chứa metadata của bản trước. Ngày báo cáo và kiểm thử thực tế được ghi trong hồ sơ QA.
