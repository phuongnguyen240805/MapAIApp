# W3-03 · Database and API foundation

Đối chiếu ERD với migration backend. Ghi endpoint tìm kiếm và lưu thật, ví dụ request/response đã ẩn thông tin, mã lỗi và bản ghi trước/sau.

|Ngày / người|SHA / môi trường|Thực tế và quyết định|Minh chứng|Việc tiếp theo|
|---|---|---|---|---|
|—|—|Chưa xác minh|—|—|

## Hợp đồng phía client đã thấy trong snapshot
Base URL: `VITE_API_BASE_URL` (mặc định https://localhost:7028/api/v1).
| Luồng | Method và path | Code |
|---|---|---|
| Search | GET /map/search?q=... | src/services/mapServices.js |
| Nearby | GET /map/nearby | src/services/mapServices.js |
| Route | POST /map/direction | src/services/mapServices.js |
| Details | GET /location; GET /location/search | src/services/locationService.js |
| AI | POST /ai/ask | src/services/aiService.js |
| Auth | POST /auth/login; /auth/register; /auth/refresh | src/services/authService.js, api.js |
| Profile | GET /user/infor; PUT /user/update-info | src/services/userService.js |
## Đối chiếu với mã backend tham chiếu

[MapController tại 88f4b63](https://github.com/PhamCongPhu123/MapAi_test/blob/88f4b63/MapAI_BE-main/src/MapAI.API/Controllers/MapController.cs) khai báo `api/v1/map`, `GET search`, `GET nearby`, `GET city-wide` và `POST direction` tương ứng các đường client. [Thiết kế dữ liệu](../W2/architecture.md) ghi rõ entity và migration đã đọc. Khi nối môi trường thật, kiểm payload, CORS, phiên và cấu hình nguồn bản đồ ở cùng hai SHA. Hiện có bằng chứng mã tĩnh của backend tham chiếu.
