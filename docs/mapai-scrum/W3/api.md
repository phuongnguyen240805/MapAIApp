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
Backend implementation, DB schema, authentication enforcement and response contracts have not been executed or independently verified in this frontend repo.
